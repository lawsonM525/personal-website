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
const films = [
    {
      file: "nfl-predictive-model",
      url: "https://www.instagram.com/reel/DRc05k3Epk3/",
      title: "Build an NFL predictive model in 60 seconds",
      kind: "AWS partnership",
      stat: "415K views · 10.4K saves",
      src: "/begin/reels/nfl-predictive-model.mp4",
    },
    {
      file: "clerk-sign-in",
      url: "https://www.instagram.com/reel/DZbAJwuB5_I/",
      title: "Add sign-in to an app with Clerk",
      kind: "Partnership",
      stat: "36.8K views · 1.5K saves",
      src: "/begin/reels/clerk-sign-in.mp4",
    },
    {
      file: "three-web-apps-three-days-lovable",
      url: "https://www.instagram.com/reel/DIbRSBFAjwm/",
      title: "Three web apps in three days with Lovable",
      kind: "Challenge",
      stat: "100K views · 500 saves",
      src: "/begin/reels/three-web-apps-three-days-lovable.mp4",
    },
    {
      file: "nvidia",
      url: "https://www.instagram.com/reel/Da0_BB5yDCV/",
      title: "What makes a laptop good for AI?",
      kind: "NVIDIA partnership",
      stat: "62.3K views · 861 saves",
      src: "/brand-work/nvidia.mp4",
    },
    {
      file: "codex-huge-update",
      url: "https://www.instagram.com/reel/DXfaldaDbfc/",
      title: "What’s new in Codex 2.0",
      kind: "OpenAI partnership",
      stat: "4.81M views · 8,405 saves",
      src: "/begin/reels/codex-huge-update.mp4",
    },
    {
      file: "",
      url: "https://www.instagram.com/reel/DeQPftFg4ey/",
      title: "How I edit videos with Codex",
      kind: "Organic",
      stat: "115K impressions · 3.7K likes",
      src: "",
    },
    {
      file: "codex-for-students",
      url: "https://www.instagram.com/reel/DWgzpR3AKIC/",
      title: "Free Codex access for students",
      kind: "OpenAI partnership",
      stat: "459K views · 653 saves",
      src: "/begin/reels/codex-for-students.mp4",
    },
  ],
  v = document.querySelector("video");
function watch(i) {
  const film = films[i],
    link = document.createElement("a");
  link.href = film.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View on Instagram ↗";
  get("filmName").textContent = film.title;
  get("watchInfo").replaceChildren(
    film.stat + (film.file === "nvidia" ? " · Sep 5, 2026" : ""),
    document.createElement("br"),
    link,
  );
  v.poster = document.querySelectorAll(".feature .preview, .clip img")[i].src;
  v.src = film.src;
  get("player").showModal();
  v.play().catch(() => {});
}
get("player").onclose = () => {
  v.pause();
  v.removeAttribute("src");
  v.load();
};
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
