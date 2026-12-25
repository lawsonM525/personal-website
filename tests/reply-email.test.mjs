import test from 'node:test'
import assert from 'node:assert/strict'
import { replyEmail, sendReplyEmail, validUnsubscribeToken } from '../lib/notifications/reply-email.ts'
const job = {id:'11111111-1111-4111-8111-111111111111',lease_id:'22222222-2222-4222-8222-222222222222',payload:{to:'reader@example.com',actor:'Michelle',title:'Symbolic Systems',kind:'article_reply',path:'/learn/symbolic-systems#comment-33333333-3333-4333-8333-333333333333',unsubscribeToken:'44444444-4444-4444-8444-444444444444'}}
test('reply message links directly to the comment and includes one-click unsubscribe',()=>{
 const email=replyEmail(job,'Website <replies@notify.example.com>')
 assert.deepEqual(email.to,['reader@example.com'])
 assert.match(email.subject,/Michelle replied to your comment/)
 assert.match(email.text,/https:\/\/michellescomputer.com\/learn\/symbolic-systems#comment-/)
 assert.match(email.headers['List-Unsubscribe'],/\/api\/notifications\/unsubscribe\?token=/)
 assert.equal(email.headers['List-Unsubscribe-Post'],'List-Unsubscribe=One-Click')
 assert.doesNotMatch(email.html,/reader@example.com/)
})
test('user names and titles are escaped and cannot inject email headers or external links',()=>{
 const email=replyEmail({...job,payload:{...job.payload,actor:'<img src=x>\r\nBcc: nope',title:'<script>alert(1)</script>'}},'Website <replies@notify.example.com>')
 assert.doesNotMatch(email.html,/<script>|<img/)
 assert.doesNotMatch(email.subject,/[\r\n]/)
 for(const path of ['https://attacker.example','//attacker.example','/learn/a#comment-" onclick="x']) assert.throws(()=>replyEmail({...job,payload:{...job.payload,path}},'sender'))
 assert.equal(validUnsubscribeToken('" onclick="x'),false)
})
test('retries retain the idempotency key and only retry temporary provider failures',async()=>{
 const calls=[]
 const send=async(_url,options)=>{calls.push(options);return new Response(JSON.stringify({id:'provider-id'}),{status:200})}
 assert.equal((await sendReplyEmail(job,{apiKey:'test',from:'sender'},send)).id,'provider-id')
 await sendReplyEmail(job,{apiKey:'test',from:'sender'},send)
 assert.equal(calls[0].headers['Idempotency-Key'],calls[1].headers['Idempotency-Key'])
 assert.equal(calls[0].body,calls[1].body)
 for(const [status,retry] of [[400,false],[401,false],[403,false],[429,true],[503,true]]) assert.equal((await sendReplyEmail(job,{apiKey:'test',from:'sender'},async()=>new Response('{}',{status}))).retry,retry)
})
test('project notifications link to the selected project',()=>{
 const email=replyEmail({...job,payload:{...job.payload,kind:'project_review',path:'/feedback?project=55555555-5555-4555-8555-555555555555'}},'sender')
 assert.match(email.subject,/left feedback on your project/)
 assert.match(email.text,/feedback\?project=55555555/)
})
