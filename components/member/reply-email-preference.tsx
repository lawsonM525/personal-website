"use client"
import { useEffect, useState } from "react"
import styles from "./member.module.css"
export function ReplyEmailPreference() {
  const [enabled, setEnabled] = useState<boolean | null>(null)
  const [busy, setBusy] = useState(false)
  const [note, setNote] = useState("")
  useEffect(() => {
    const controller = new AbortController()
    fetch("/api/member/notifications", { signal: controller.signal, cache: "no-store" })
      .then(async response => { if (!response.ok) return; const data = await response.json(); if (data.available) setEnabled(data.enabled) })
      .catch(() => {})
    return () => controller.abort()
  }, [])
  if (enabled === null) return null
  return <div className={styles.emailPreference}>
    <label><input type="checkbox" checked={enabled} disabled={busy} onChange={async event => {
      const next = event.target.checked
      setBusy(true); setNote("")
      try {
        const response = await fetch("/api/member/notifications", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ enabled: next }) })
        const data = await response.json()
        if (!response.ok) throw new Error()
        setEnabled(data.enabled); setNote(data.enabled ? "Reply emails are on." : "Reply emails are off.")
      } catch { setNote("That preference couldn’t save. Try again.") }
      finally { setBusy(false) }
    }} /> Email me about direct replies and feedback on my projects</label>
    <small>You can turn this off anytime. No emails for reactions.</small>
    {note && <p role="status">{note}</p>}
  </div>
}
