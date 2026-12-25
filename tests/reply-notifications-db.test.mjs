import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {randomUUID} from 'node:crypto'
// Optional local Postgres engine; never connects to production.
// PGLITE_TEST_MODULE=/absolute/path/to/@electric-sql/pglite/dist/index.js node --test tests/reply-notifications-db.test.mjs
const modulePath=process.env.PGLITE_TEST_MODULE
test('reply notification database integration', {skip:!modulePath}, async t=>{
 const {PGlite}=await import(modulePath)
 const db=new PGlite()
 const actor=randomUUID(),recipient=randomUUID(),third=randomUUID(),unverified=randomUUID()
 const scalar=async(sql,args=[])=>Object.values((await db.query(sql,args)).rows[0])[0]
 const clear=()=>db.exec('truncate public.reply_email_queue;')
 const comment=async(author,parent=null,status='published')=>scalar(`insert into public.learn_comments(author_id,article_id,article_title,article_slug,body,parent_id,status) values($1,'article','An article','an-article','A helpful reply',$2,$3) returning id`,[author,parent,status])
 const claim=()=>scalar('select public.reply_email_claim(10)')
 try {
  await db.exec(`create role anon; create role authenticated; create role service_role; create schema auth; create table auth.users(id uuid primary key,email text,email_confirmed_at timestamptz); create function auth.uid() returns uuid language sql as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;`)
  for(const file of ['202610270001_feedback_exchange.sql','202610280002_member_portraits.sql','202611110001_article_conversations.sql']) await db.exec(await readFile(new URL('../supabase/migrations/'+file,import.meta.url),'utf8'))
  for(const [id,email,confirmed] of [[actor,'actor@example.com',true],[recipient,'recipient@example.com',true],[third,'third@example.com',true],[unverified,'unverified@example.com',false]]) {
   await db.query('insert into auth.users values($1,$2,case when $3 then now() else null end)',[id,email,confirmed]); await db.query('insert into public.feedback_members(user_id,display_name) values($1,$2)',[id,id===actor?'Michelle':'Reader'])
  }
  const root=await comment(recipient)
  await comment(actor,root)
  await db.exec(await readFile(new URL('../supabase/migrations/202612240001_reply_notifications.sql',import.meta.url),'utf8'))
  await t.test('existing replies are not backfilled',async()=>assert.equal(await scalar('select count(*)::int from public.reply_email_queue'),0))
  await t.test('direct recipient only, no top-level, self-reply or reaction emails',async()=>{
   await comment(actor); await comment(recipient,root)
   const reply=await comment(actor,root)
   await db.query("insert into public.learn_comment_reactions(comment_id,user_id,kind) values($1,$2,'love')",[root,actor])
   const jobs=await claim(); assert.equal(jobs.length,1); assert.equal(jobs[0].payload.to,'recipient@example.com'); assert.ok(jobs[0].payload.path.endsWith(reply))
   await db.query('select public.reply_email_finish($1,$2,$3,false)',[jobs[0].id,jobs[0].lease_id,'provider-id'])
   assert.deepEqual(await claim(),[])
  })
  await t.test('nested replies target the immediate parent author',async()=>{
   await clear(); const child=await comment(actor,root); await clear(); await comment(third,child)
   const jobs=await claim(); assert.equal(jobs.length,1); assert.equal(jobs[0].payload.to,'actor@example.com')
  })
  await t.test('hidden ancestors, blocked members and unverified recipients are excluded',async()=>{
   await clear(); const hidden=await comment(recipient,null,'hidden'); await comment(actor,hidden)
   const unconfirmed=await comment(unverified); await comment(actor,unconfirmed)
   await db.query('update public.feedback_members set blocked=true where user_id=$1',[recipient]); await comment(actor,root)
   assert.deepEqual(await claim(),[])
   await db.query('update public.feedback_members set blocked=false where user_id=$1',[recipient])
   const reply=await comment(actor,root); await db.query("update public.learn_comments set status='hidden' where id=$1",[reply]); assert.deepEqual(await claim(),[])
  })
  await t.test('unsubscribe cancels queued jobs, stops new emails, and can be reversed from profile',async()=>{
   await clear(); await comment(actor,root)
   const token=await scalar('select unsubscribe_token from public.reply_email_preferences where user_id=$1',[recipient])
   await db.query('select public.reply_email_unsubscribe($1)',[token]); assert.deepEqual(await claim(),[])
   await comment(actor,root); assert.equal(await scalar("select count(*)::int from public.reply_email_queue where status='pending'"),0)
   await db.query("select set_config('request.jwt.claim.sub',$1,false)",[recipient]); assert.equal(await scalar('select public.reply_email_preference(true)'),true)
   await comment(actor,root); assert.equal((await claim()).length,1)
  })
  await t.test('leases prevent duplicate claims and retries keep a stable payload',async()=>{
   await clear(); await comment(actor,root); const [first]=await claim(); assert.deepEqual(await claim(),[])
   await db.query('select public.reply_email_finish($1,$2,null,true)',[first.id,first.lease_id])
   await db.exec("update public.reply_email_queue set available_at=now()-interval '1 second'")
   const [second]=await claim(); assert.equal(second.id,first.id); assert.deepEqual(second.payload,first.payload); assert.notEqual(second.lease_id,first.lease_id)
   await db.query('select public.reply_email_finish($1,$2,$3,false)',[first.id,first.lease_id,'stale-worker'])
   assert.equal(await scalar('select status from public.reply_email_queue'),'sending')
   await db.query('select public.reply_email_finish($1,$2,$3,false)',[second.id,second.lease_id,'new-worker'])
   assert.equal(await scalar('select status from public.reply_email_queue'),'sent')
  })
  await t.test('abandoned leases retry, but old jobs expire before provider deduplication ends',async()=>{
   await clear(); await comment(actor,root); const [first]=await claim()
   await db.exec("update public.reply_email_queue set available_at=now()-interval '1 second'")
   assert.equal((await claim())[0].id,first.id)
   await db.exec("update public.reply_email_queue set created_at=now()-interval '21 hours',available_at=now()-interval '1 second'")
   assert.deepEqual(await claim(),[])
  })
  await t.test('project comments and reviews notify only the owner, never the author',async()=>{
   await clear()
   const project=await scalar("insert into public.feedback_projects(owner_id,title,url,category,audience,task,focus,status) values($1,'A project','https://example.com','Website','People who build','Try a useful part of the project','What could improve','approved') returning id",[recipient])
   await db.query('insert into public.feedback_comments(project_id,author_id,body) values($1,$2,$3)',[project,actor,'A helpful project comment for the builder.'])
   await db.query('insert into public.feedback_comments(project_id,author_id,body) values($1,$2,$3)',[project,recipient,'An update from the project owner themselves.'])
   const body='A sufficiently detailed description of the project review.'
   await db.query("insert into public.feedback_reviews(project_id,reviewer_id,purpose,confusion,improvement,design_score,outcome) values($1,$2,$3,$3,$3,4,'Completed it')",[project,third,body])
   const jobs=await claim(); assert.equal(jobs.length,2); assert.ok(jobs.every(j=>j.payload.to==='recipient@example.com' && j.payload.path===`/feedback?project=${project}`))
  })
  await t.test('email addresses and delivery controls are not exposed to members or anonymous callers',async()=>{
   for(const role of ['anon','authenticated']) {
    assert.equal(await scalar('select has_table_privilege($1,$2,$3)',[role,'public.reply_email_queue','SELECT']),false)
    assert.equal(await scalar("select has_function_privilege($1,'public.reply_email_claim(integer)','EXECUTE')",[role]),false)
    assert.equal(await scalar("select has_function_privilege($1,'public.reply_email_unsubscribe(uuid)','EXECUTE')",[role]),false)
   }
   assert.equal(await scalar("select has_function_privilege('service_role','public.reply_email_claim(integer)','EXECUTE')"),true)
  })
 } finally { await db.close() }
})
