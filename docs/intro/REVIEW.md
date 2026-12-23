# /intro — partnership review page

## Source and approved direction

Source: `Michelles Brand Partnership VSL.pptx`, 34 slides, in their original order.
`components/intro/source-copy.json` is the proofread transcription of the visible
source copy. Original speaker notes and the earlier adaptation remain archived in
`source-notes.json` and `components/intro/slides.json`; the latter is no longer rendered.

Michelle approved 34 clean-type image studies for web recreation. They are reference
compositions, not flattened page content. The page uses editable HTML, clean Inter
headings, open comparisons and timelines, the actual Windows93 icons and denim
wallpaper. All visible source copy is retained. The yellow Press play button remains visible
in the hero, as Michelle clarified. It is unlinked and marked aria-disabled until
the VSL is recorded; it does not navigate, play a click sound or open a placeholder.

Verified portrait: `/begin/michelle-portrait.jpeg`, the same original used in the
OpenAI and LinkedIn Learning pitch pages. No generated likeness. Desktop aligns the
photo to its top; mobile displays the entire original photo without cropping, blended into the ivory
page only at its background edges. The top blend ends above the hair.

## Navigation and behavior

One stationary desktop and one content window. The 34 sections scroll inside it.
Desktop chapter shortcuts, the titlebar section selector, and Page Up/Down or
left/right keys move within the document. Native scrolling works.
The welcome line is slightly enlarged and types once on arrival. Its full text
reserves space to prevent layout shifts; screen readers receive one complete line,
and reduced-motion visitors receive the complete text immediately. Quiet existing
bootType key sounds accompany visible non-space characters, respecting the site mute
setting and browser autoplay policy. Audio is attempted once, never blocks the text
and never queues missed ticks; a gesture during typing can unlock the remaining
sounds. The yellow button uses the existing pixel font and a stepped play icon.
The redundant gray name/Continue strip and blue taskbar are removed. The bottom
now shows 34 slim orange progress segments matching OT’s original deck. The three
window controls minimize (preserving position), maximize/restore and close (resetting
to the start). A desktop Open introduction button reopens a hidden window; chapter
shortcuts also reopen it at the selected chapter.
The page uses the exact shared `HomeHeader` component, with the existing navigation,
search dialog, mobile menu, email, restart and sound icons. Read, Present and the
separate top Fullscreen controls were removed following Michelle’s review.

Process stages link to their explanatory sections. Package-folder links open the
comparison. Final reply actions open a mail client addressed to the existing team
email. No email was sent during checks. There is no invented booking URL or form.

## Release boundaries

Michelle authorized live publication for review and then approved web recreation
of the studies. `/intro` remains a tentative path with noindex/nofollow, outside the
sitemap and primary navigation. Only the intro page and its documentation changed;
no proposal pages, broader redesign or game work are included.

Prices, package scopes, licensing windows, campaign credit, turnaround, revision
terms and brand/performance claims reproduce the supplied deck. They are not new
independently verified claims. The eventual VSL recording remains pending.

## Verification

All 34 sections match their source text, including the visible Press play button. Actual portrait URL checked. Stationary titlebar, inner-only scrolling,
chapter/process links, keyboard jumps, deep links and the contact destination tested.
Responsive checks at 320, 390, 768, 1280 and 1440px find no horizontal overflow or
clipped text. Desktop and mobile screenshots reviewed against the visual studies.

Local test browser logs live outside the source worktree to avoid a Tailwind watch
loop. Existing Sanity live-preview CORS warning for localhost:4183 is unrelated to
this static page; no credentials or service settings were changed.

## Origin story social proof

Section 3 replaces the repeated portrait with Michelle’s supplied July 17, 2023
Codédex video and three source-backed figures: 1.2M organic TikTok views, 100K saves,
and 7.4K new followers. Metrics are labeled as the December 21, 2026 snapshot.
All figures and other available metrics are recorded in `codedex-evidence.json`.
Organic distribution is Michelle’s explicit confirmation, not an inferred ad claim.
The original biography and journey text remain. The supplied video is transcoded
for browser interoperability, with a real frame as poster, native controls and
click-to-play. It preloads no video data, does not autoplay, and pauses when scrolled
out of view or the tab is hidden. Original TikTok link is preserved as a fallback.

The video overlay follows the OpenAI/Cursor pitch-deck treatment: existing
`/begin/generated/chalk-play-button.png`, a transparent full-poster click target,
icon revealed on hover/focus (visible on touch), and native controls after playback
starts. The boxed Watch the video label has been removed.

The three biography lines retain OT’s vertical milestone treatment: a thin navy
rule, two orange dots and a cobalt final dot, with the final line emphasized.

Hierarchy correction: performance numbers belong to the video. They appear in a
compact bottom gradient overlay on its poster, and disappear during playback.
The biography has no metrics row; it remains the main story. The analytics date
stays with the video caption.

Caption and repetition cleanup: Michelle requested a single-line video caption,
`Codédex · July 17, 2023`, with no visible analytics-update date or original-TikTok
link. The original URL, date and metrics evidence remain in codedex-evidence.json.
The repeated HOW IT STARTED / CS student → TikTok → Creator business callout is
removed from section 3; the three-point vertical timeline conveys that journey.
