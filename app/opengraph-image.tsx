import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "Michelle’s Computer: hand-lettered welcome, illustrated desktop shortcuts, and a paper envelope on blue denim"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
export const dynamic = "force-static"

export default async function OpenGraphImage() {
  // Keep the legacy image endpoint in sync with the approved, versioned artwork.
  const image = await readFile(join(process.cwd(), "public/social/michelles-computer-home-v2.png"))
  return new Response(new Uint8Array(image), {
    headers: { "Content-Type": contentType },
  })
}
