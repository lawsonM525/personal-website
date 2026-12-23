import { buildPageMetadata } from "@/lib/seo"
import Intro from "@/components/intro/intro"

export const metadata = buildPageMetadata({
  title: "Working with Michelle",
  description: "The audience, creative process and partnership options behind Michelle’s Computer.",
  path: "/intro",
  robots: { index: false, follow: false },
})

export default function IntroPage() { return <Intro /> }
