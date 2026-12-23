# /intro — review release

Source: `/Users/michelle/Downloads/Michelles Brand Partnership VSL.pptx`.
34 full-slide images and 34 speaker notes inspected. Originals are unchanged.
Every slide has a corresponding numbered section in `components/intro/slides.json`.
Original notes are retained there and in `source-notes.json`; `reading` is the
web adaptation. The page is intentionally not in the sitemap or site navigation.
It has noindex/nofollow metadata. The route name remains tentative. Michelle
authorized publishing this revision for live review in the conversation.
The page remains outside the sitemap and primary navigation.

## Use

- `/intro`: Read includes supporting prose; Present shows the slide-level points.
- Chapter shortcuts, Continue, previous/next and Page Up/Down or left/right arrows
  in Present mode move between sections. Ordinary scrolling remains available.
- Fullscreen is visitor initiated. Escape returns to the browser.
- Contact actions open a mail client, addressed to the existing team address.
  Copy email does not submit an inquiry. No email or form was sent in checks.

## Genuine website assets

Existing denim wallpaper, Windows93 icons/font, computer-desk illustration and
Michelle’s actual photos are referenced directly. Soup du Jour Solid uses the
existing licensed local webfont package, with its original notice copied alongside.
No new artwork, fake portraits, invented performance charts or stock icons.
`/intro` owns its presentation shell, avoiding a second surrounding OS window.
The original deck’s decorative title-bar controls remain decoration, not buttons.

## Copy adaptations

- “Press play” becomes a working entry link; no unrecorded video player is implied.
- Spoken filler/transitions are streamlined in Read. Full original speaker notes
  remain in the source mapping for review.
- “If you reply, I’ll know you watched” becomes the useful reason to supply package
  and quantity: arrive at the call with a draft plan and ballpark quote.
- No verified calendar URL was found in the current partnership source. “Book a
  call” is currently an email request to arrange one, not an invented booking URL.

## Review before promoting the page

- `/intro` or another final route.
- Public prices: C $43,200; B $21,600; A $8,000, copied from slide 22.
- Package scope and 90/30/no paid-usage windows.
- First-campaign credit and longer-term pricing policy.
- 2–3 week turnaround, rush fee, revision/reshoot terms.
- Date/context for “every deal I signed this year” and “most common choice”.
- Claimed brand relationships and ad-performance statements are from the supplied
  deck, not newly independently audited claims.
- A real scheduling URL if direct booking should replace the team email action.

The local source checkout is isolated from the unfinished general redesign and
world.exe work. Original proposal pages and the live partnership inquiry backend
are not changed by this page.

## Local verification

Preview: http://127.0.0.1:4183/intro

- TypeScript and whitespace checks passed.
- 34 sections; Read/Present switching, chapter links, next section, Page Down,
  fullscreen entry/exit, email clipboard copy and final-section deep link checked.
- No horizontal overflow at 320, 390, 768, 1280 and 1440px.
- Desktop, package and phone screenshots reviewed.
- Package mail links retain the source prices and include the package in the draft.
- No uncaught page errors in the completed browser walkthrough.
- The dev server initially entered a repeated rebuild loop; restarting settled it.
  Fresh desktop/mobile loads then hydrated successfully. Root cause is unconfirmed.
- Existing Sanity live-preview subscription warns about this local port not being
  in its CORS allowlist. This static source-backed page does not depend on it; no
  credentials or remote project settings were changed.

## Review revision: one window

The desktop, title bar and taskbar now remain stationary. All 34 sections share
one window with an internal scroll area. Chapter shortcuts, Continue and previous/
next jump within that area; presentation keyboard navigation uses the same area.
Original deck callouts and stronger original problem/outcome copy restored; package
prices precede names and scope, and the next step emphasizes package plus quantity.
Verified one title bar, stationary geometry during wheel scrolling, outer scroll
position zero, exact in-window chapter and keyboard jumps, and no content overflow
at 320, 390, 768, 1280 and 1440px. TypeScript passed; no uncaught page errors.

Preview refresh diagnosis: the browser test tool wrote console logs into the
worktree. The broad root-level Tailwind watch picked up those directory changes;
each rebuild generated another console log and triggered another rebuild. Moved
the browser test session output outside the source worktree. Debug hooks removed.
