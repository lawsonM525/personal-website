import { createHash } from 'node:crypto'
import view from './view.json'

// The original team edition contains both private content and UI. Retain the
// encrypted data sections and replace only the presentation for this version.
export function withPostControls(page: string) {
  const script = page.match(/<script>([\s\S]*?)<\/script>/)?.[1]
  if (!script || script.includes('function controlRow()')) return page
  const seed = page.match(/<script id="seed" type="application\/json">([^<]+)<\/script>/)?.[1]
  if (!seed || createHash('sha256').update(seed).digest('hex') !== view.seedHash) return page
  const boundaries = ['const weights=', 'function lightingCheck(', 'const tracking=',
    'function render()', 'function library()', ' if(p.stats.verified?.Follows===null)', ' let notes=review[p.id];',
    'const during=', "document.addEventListener('change'", "if(page==='original')post("]
  let pos = -1
  const indices = boundaries.map(s => {
    const index = script.indexOf(s, pos + 1)
    if (index < 0) throw new Error('Unexpected team template')
    pos = index
    return pos
  })
  const [weights, light, tracking, render, library, comparison, notes, review, events, original] = indices
  const next = [
    script.slice(0, weights),
    ...view.reference, script.slice(light, tracking),
    ...view.controls, ...view.tracking, script.slice(render, library),
    ...view.posts, script.slice(comparison, notes), ...view.detail,
    script.slice(review, events), ...view.events, script.slice(original)
  ].join('\n')
  return page.replace(script, () => next).replace('</style>', () => view.styles.join('\n') + '</style>')
}
