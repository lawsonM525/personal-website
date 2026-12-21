import { buildPageMetadata } from "@/lib/seo"
import styles from "./page.module.css"

export const metadata = buildPageMetadata({
  title: "Begin",
  description: "Browse Michelle Lawson’s partnership proposals and campaign pages.",
  path: "/begin",
  imageEyebrow: "MICHELLE LAWSON · PARTNERSHIPS",
  robots: { index: false, follow: false },
})

const pages = [
  { name: "Base44", path: "/begin/base44", description: "The Principles of Web Aesthetics." },
  { name: "Cursor", path: "/begin/cursor", description: "Teaching the next generation how to build with Cursor." },
  { name: "Figma", path: "/begin/figma", description: "Figma tutorials for your biggest ideas." },
  { name: "LinkedIn Learning", path: "/begin/linkedin-learning", description: "Build an AI system for your career." },
  { name: "mbaMission", path: "/begin/mbamission", description: "Bring mbaMission to Gen Z learners." },
  { name: "OpenAI", path: "/begin/openai", description: "Teaching the next generation how to use AI." },
  { name: "OpenAI Beta", path: "/begin/OpenAIBeta", description: "The OpenAI Beta partnership proposal." },
  { name: "OpenAI · 2026 recap", path: "/begin/openai/2026", description: "The OpenAI campaign recap and results." },
  { name: "Replit", path: "/begin/replit", description: "Computer Science 101: ten projects with Replit." },
]

export default function BeginPage() {
  return (
    <main className={styles.directory}>
      <div className={styles.content}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Michelle Lawson · Partnerships</p>
          <h1>Choose a page to review.</h1>
          <p>All {pages.length} proposal and campaign pages, in one place.</p>
        </header>
        <nav aria-label="Proposal and campaign pages">
          <ul className={styles.grid}>
            {pages.map(page => (
              <li key={page.path}>
                <a className={styles.card} href={page.path}>
                  <div className={styles.cardHeading}>
                    <h2>{page.name}</h2>
                    <span aria-hidden="true">↗</span>
                  </div>
                  <p>{page.description}</p>
                  <span className={styles.path}>{page.path}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  )
}
