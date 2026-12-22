const get = (id) => document.getElementById(id),
  form = get("fit");
const motion = get("motion"),
  reduced = matchMedia("(prefers-reduced-motion: reduce)"),
  roll = document.querySelector(".roll");
function pause(state) {
  roll.classList.toggle("stopped", state);
  motion.setAttribute(
    "aria-label",
    state ? "Play scrolling logos" : "Pause scrolling logos",
  );
  if (!state) roll.parentNode.scrollLeft = 0;
}
pause(reduced.matches);
motion.onclick = () => pause(!roll.classList.contains("stopped"));
reduced.addEventListener("change", (e) => pause(e.matches));
const gallery = get("showcase"),
  slides = [...gallery.querySelectorAll(".slide")];
const filters = [...document.querySelectorAll(".by-brand button")];
const steps = get("steps"),
  statusText = get("gallery-status");
const player = get("player"),
  video = player.querySelector("video");
const arrows = document.querySelector(".arrows");
let positions = [],
  activeIndex = -1;
function updatePosition() {
  const current = positions.reduce(
    (best, x, i) =>
      Math.abs(x - gallery.scrollLeft) <
      Math.abs(positions[best] - gallery.scrollLeft)
        ? i
        : best,
    0,
  );
  if (current === activeIndex) return;
  activeIndex = current;
  [...steps.children].forEach((b, i) =>
    b.setAttribute("aria-current", String(i === activeIndex)),
  );
}
function positionTo(i) {
  const idx = (i + positions.length) % positions.length;
  gallery.scrollTo({
    left: positions[idx],
    behavior: reduced.matches ? "instant" : "smooth",
  });
}
function measure() {
  const shown = slides.filter((s) => !s.hidden),
    max = Math.max(0, gallery.scrollWidth - gallery.clientWidth);
  positions = [
    ...new Set(
      shown.map((s) => Math.min(max, s.offsetLeft - shown[0].offsetLeft)),
    ),
  ];
  const canScroll = positions.length > 1;
  arrows.hidden = !canScroll;
  steps.hidden = !canScroll;
  steps.replaceChildren(
    ...positions.map((x, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute(
        "aria-label",
        "Show reel " + (i + 1) + " of " + shown.length,
      );
      dot.onclick = () => positionTo(i);
      return dot;
    }),
  );
  activeIndex = -1;
  updatePosition();
}
get("back").onclick = () => positionTo(activeIndex - 1);
get("forward").onclick = () => positionTo(activeIndex + 1);
gallery.addEventListener("scroll", updatePosition, { passive: true });
new ResizeObserver(measure).observe(gallery);
// Touch and trackpads scroll natively. Only capture a mouse after a real drag.
let drag;
gallery.addEventListener("pointerdown", (e) => {
  if (e.pointerType !== "mouse" || e.button !== 0 || positions.length < 2)
    return;
  e.stopPropagation();
  drag = { x: e.clientX, left: gallery.scrollLeft, index: activeIndex };
});
gallery.addEventListener("pointermove", (e) => {
  if (!drag || e.pointerType !== "mouse") return;
  const dx = drag.x - e.clientX;
  if (!gallery.hasPointerCapture(e.pointerId)) {
    if (Math.abs(dx) < 7) return;
    gallery.setPointerCapture(e.pointerId);
    gallery.classList.add("dragging");
    clearPreview();
  }
  gallery.scrollLeft = drag.left + dx;
});
function finishDrag(e) {
  if (!drag || e.pointerType !== "mouse") return;
  const start = drag;
  drag = null;
  if (!gallery.classList.contains("dragging")) return;
  updatePosition();
  const dx = start.x - e.clientX;
  const target =
    start.index === activeIndex && Math.abs(dx) > 50
      ? start.index + Math.sign(dx)
      : activeIndex;
  gallery.classList.remove("dragging");
  positionTo(Math.max(0, Math.min(positions.length - 1, target)));
}
gallery.addEventListener("pointerleave", (e) => {
  if (!gallery.hasPointerCapture(e.pointerId)) finishDrag(e);
});
gallery.addEventListener("pointerup", finishDrag);
gallery.addEventListener("pointercancel", finishDrag);
gallery.addEventListener("keydown", (event) => {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  event.preventDefault();
  const buttons = slides
    .filter((s) => !s.hidden)
    .map((s) => s.querySelector(".film"));
  const jump = event.key === "ArrowLeft" ? -1 : 1;
  const idx =
    (buttons.indexOf(document.activeElement) + jump + buttons.length) %
    buttons.length;
  buttons[idx].focus({ preventScroll: true });
  buttons[idx].scrollIntoView({
    inline: "nearest",
    block: "nearest",
    behavior: reduced.matches ? "instant" : "smooth",
  });
});
filters.forEach(
  (button) =>
    (button.onclick = () => {
      clearPreview();
      const choice = button.textContent.trim();
      filters.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === button)),
      );
      for (const slide of slides)
        slide.hidden = choice !== "All" && slide.dataset.brand !== choice;
      const total = slides.filter((s) => !s.hidden).length;
      gallery.classList.toggle("solo", total === 1);
      gallery.scrollLeft = 0;
      measure();
      statusText.textContent =
        total +
        (total === 1 ? " reel" : " reels") +
        (choice === "All" ? "" : " featuring " + choice);
      if (!reduced.matches)
        gallery.animate(
          [
            { opacity: 0.55, transform: "translateY(7px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 240, easing: "ease-out" },
        );
    }),
);
const hover = matchMedia("(hover:hover) and (pointer:fine)");
function clearPreview() {
  const prev = gallery.querySelector(".teaser");
  if (prev) {
    prev.pause();
    prev.removeAttribute("src");
    prev.load();
    prev.remove();
  }
}
function watch(film) {
  clearPreview();
  const link = document.createElement("a");
  link.href = film.dataset.instagram;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View on Instagram ↗";
  get("filmName").textContent = film.querySelector("strong").textContent;
  get("watchInfo").replaceChildren(
    film.querySelector(".numbers").textContent,
    document.createElement("br"),
    link,
  );
  video.poster = film.querySelector(".cover").src;
  video.src = film.dataset.src;
  player.showModal();
  video.play().catch(() => {});
}
for (const film of gallery.querySelectorAll("[data-src]")) {
  film.onclick = () => watch(film);
  film.addEventListener("pointerenter", () => {
    if (!hover.matches || reduced.matches || player.open) return;
    clearPreview();
    const teaser = document.createElement("video");
    teaser.className = "teaser";
    teaser.muted = true;
    teaser.playsInline = true;
    teaser.setAttribute("aria-hidden", "true");
    teaser.src = film.dataset.src + "#t=0,4";
    film.querySelector(".art").append(teaser);
    teaser.onplaying = () => teaser.classList.add("ready");
    teaser.play().catch(() => teaser.remove());
  });
  film.addEventListener("pointerleave", clearPreview);
}
get("close-video").onclick = () => player.close();
player.addEventListener("click", (event) => {
  if (event.target === player) player.close();
});
player.onclose = () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
};
measure();

const done = get("confirmation"),
  submit = form.querySelector("[type=submit]"),
  problem = get("problem");
let requestId;
submit.disabled = false;
form.addEventListener("input", () => {
  requestId = null;
  problem.hidden = true;
});
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (submit.disabled) return;
  for (const field of form.querySelectorAll(
    "input[required],textarea[required]",
  )) {
    if (!field.value.trim()) {
      field.value = "";
      field.reportValidity();
      return;
    }
  }
  submit.disabled = true;
  submit.textContent = "Sending…";
  problem.hidden = true;
  const fields = form.querySelector(".fields");
  try {
    requestId ||= crypto.randomUUID();
    const data = { ...Object.fromEntries(new FormData(form)), id: requestId };
    fields.inert = true;
    const result = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(18000),
    });
    if (!result.ok || (await result.json()).ok !== true) {
      throw new Error(String(result.status));
    }
    form.reset();
    requestId = null;
    form.hidden = true;
    done.hidden = false;
    done.focus({ preventScroll: true });
    done.scrollIntoView({ block: "center" });
  } catch (err) {
    problem.querySelector("span").textContent =
      err.message === "400"
        ? "Please check your email and other details."
        : err.message === "429"
          ? "Please try again in an hour."
          : "We couldn’t confirm delivery. Please try again.";
    problem.hidden = false;
  } finally {
    fields.inert = false;
    submit.disabled = false;
    submit.textContent = "Send inquiry →";
  }
});
get("again").onclick = () => {
  done.hidden = true;
  form.hidden = false;
  form.elements.person.focus({ preventScroll: true });
  form.scrollIntoView({ block: "center" });
};
