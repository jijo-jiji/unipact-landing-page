import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

let lenis: Lenis | null = null;
let tick: ((time: number) => void) | null = null;

// One Lenis for the whole session, driven by GSAP's ticker so smooth scroll and
// ScrollTrigger always read the same scroll position. It honours prefers-reduced-motion
// itself (smoothing off, jumps instant), and anchor jumps stop below the sticky nav because
// Lenis reads each section's own scroll-margin-top (see ui.module.css).
function startSmoothScroll() {
  if (lenis) return;
  lenis = new Lenis({ anchors: true, stopInertiaOnNavigate: true });
  lenis.on("scroll", ScrollTrigger.update);
  tick = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
}

// Anything already on screen when the page loads is left alone. Hiding it to play an
// entrance would flash it, and the first screen has its own CSS opening instead.
const alreadyVisible = (el: Element, share = 0.9) => el.getBoundingClientRect().top < window.innerHeight * share;

// A thin line across the top that fills as you read down the page.
function progressLine() {
  const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
  if (!bar) return;
  gsap.to(bar, {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
  });
}

// Every section headline rises out of a mask, line by line, as you reach it. The split is
// undone when it finishes, so the heading goes back to being ordinary text (no clipped
// descenders, nothing left over for resizes to break).
function headlines() {
  document.querySelectorAll<HTMLElement>("main h2").forEach((heading) => {
    if (heading.closest("[data-reading]") || alreadyVisible(heading)) return;

    const split = SplitText.create(heading, { type: "lines", mask: "lines" });
    gsap.from(split.lines, {
      yPercent: 115,
      duration: 0.95,
      ease: "power4.out",
      stagger: 0.1,
      scrollTrigger: { trigger: heading, start: "top 88%", once: true },
      onComplete: () => split.revert(),
    });
  });
}

// The proof statement lights up word by word, tied to your scroll position, so you read
// the claim at the pace you scroll rather than all at once.
function readingProgress() {
  document.querySelectorAll<HTMLElement>("[data-reading]").forEach((box) => {
    const split = SplitText.create(box.querySelectorAll("h2, p"), { type: "words" });
    gsap.fromTo(
      split.words,
      { opacity: 0.22 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.12,
        scrollTrigger: { trigger: box, start: "top 80%", end: "bottom 52%", scrub: true },
      },
    );
  });
}

// Real work is unmasked: the picture is revealed from the top down while it settles in.
function unmask() {
  document.querySelectorAll<HTMLElement>("[data-unmask]").forEach((el) => {
    if (alreadyVisible(el, 0.85)) return;

    const timeline = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: el, start: "top 86%", once: true },
    });
    timeline.fromTo(
      el,
      { clipPath: "inset(0% 0% 100% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.15, clearProps: "clipPath" },
      0,
    );
    if (el.tagName === "IMG") {
      timeline.fromTo(el, { scale: 1.14 }, { scale: 1, duration: 1.5, clearProps: "transform" }, 0);
    }
  });
}

// A sequence you read in order (fund it, it waits, you accept) lights up one step at a
// time as you scroll through it.
function sequences() {
  document.querySelectorAll<HTMLElement>("[data-sequence]").forEach((list) => {
    const steps = Array.from(list.children);
    gsap.set(steps, { opacity: 0.28 });
    const timeline = gsap.timeline({
      scrollTrigger: { trigger: list, start: "top 74%", end: "bottom 52%", scrub: true },
    });
    steps.forEach((step, i) => timeline.to(step, { opacity: 1, duration: 1, ease: "none" }, i));
    timeline.to({}, { duration: 0.4 });
  });
}

// The proof numbers count up once as they come into view. The real text stays in the
// HTML (search engines and no-JS visitors see it), and is put back exactly when done.
function countUps() {
  const restore: (() => void)[] = [];

  document.querySelectorAll<HTMLElement>("[data-countup]").forEach((el) => {
    const original = el.textContent ?? "";
    const match = original.match(/\d[\d,]*(?:\.\d+)?/);
    if (!match || match.index === undefined) return;

    const raw = match[0];
    const target = parseFloat(raw.replace(/,/g, ""));
    if (!Number.isFinite(target)) return;

    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const grouped = raw.includes(",");
    const before = original.slice(0, match.index);
    const after = original.slice(match.index + raw.length);
    const format = (value: number) =>
      before +
      (grouped
        ? value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
        : value.toFixed(decimals)) +
      after;

    const state = { value: 0 };
    el.textContent = format(0);
    restore.push(() => {
      el.textContent = original;
    });

    gsap.to(state, {
      value: target,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => {
        el.textContent = format(state.value);
      },
      onComplete: () => {
        el.textContent = original;
      },
    });
  });

  return () => restore.forEach((undo) => undo());
}

// A sequence that really is one: each step's connecting line fills as the next step
// comes into view. Steps that arrive together (the desktop row) fill one after another.
function stepLines() {
  document.querySelectorAll<HTMLElement>("[data-steps]").forEach((list) => {
    const steps = Array.from(list.children) as HTMLElement[];
    gsap.set(steps, { "--fill": 0 });
    ScrollTrigger.batch(steps, {
      start: "top 82%",
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, { "--fill": 1, duration: 0.8, ease: "power2.inOut", stagger: 0.3 });
      },
    });
  });
}

// Pictures of real work drift a little against the scroll, so the two phones read as
// separate layers. The offset goes through a CSS variable (see globals.css) so it does
// not fight any transform the element already has.
function parallax() {
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    if (!el.offsetParent) return;
    const distance = parseFloat(el.dataset.parallax ?? "") || 0;
    gsap.fromTo(
      el,
      { "--py": `${distance}px` },
      {
        "--py": `${-distance}px`,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });
}

// Mouse and trackpad only. The hero phones lean toward the cursor, each by its own
// amount so they read as separate layers, and the main button is drawn a little toward it.
function pointerEffects() {
  const undo: (() => void)[] = [];

  document.querySelectorAll<HTMLElement>("[data-tilt-zone]").forEach((zone) => {
    const layers = Array.from(zone.querySelectorAll<HTMLElement>("[data-tilt]")).filter((el) => el.offsetParent);
    if (!layers.length) return;

    gsap.set(layers, { transformPerspective: 900 });
    const lean = layers.map((el) => ({
      depth: parseFloat(el.dataset.tilt ?? "1") || 1,
      x: gsap.quickTo(el, "rotationX", { duration: 0.7, ease: "power3.out" }),
      y: gsap.quickTo(el, "rotationY", { duration: 0.7, ease: "power3.out" }),
    }));

    const move = (event: PointerEvent) => {
      const box = zone.getBoundingClientRect();
      const px = (event.clientX - box.left) / box.width - 0.5;
      const py = (event.clientY - box.top) / box.height - 0.5;
      lean.forEach(({ depth, x, y }) => {
        y(px * 14 * depth);
        x(-py * 14 * depth);
      });
    };
    const rest = () => lean.forEach(({ x, y }) => (x(0), y(0)));

    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerleave", rest);
    undo.push(() => {
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerleave", rest);
    });
  });

  document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });

    const move = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width / 2);
      const dy = event.clientY - (box.top + box.height / 2);
      const near = Math.hypot(dx, dy) < Math.max(box.width, box.height) * 0.9;
      x(near ? dx * 0.22 : 0);
      y(near ? dy * 0.3 : 0);
    };

    window.addEventListener("pointermove", move);
    undo.push(() => {
      window.removeEventListener("pointermove", move);
      x(0);
      y(0);
    });
  });

  return () => undo.forEach((fn) => fn());
}

// Called once per page by MotionRoot; the returned function undoes everything it set up.
export function mountPage(): () => void {
  startSmoothScroll();

  let alive = true;
  const mm = gsap.matchMedia();

  mm.add(
    {
      calm: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 1200px)",
      mouse: "(hover: hover) and (pointer: fine)",
    },
    (context) => {
      const { calm, wide, mouse } = context.conditions as { calm: boolean; wide: boolean; mouse: boolean };
      if (!calm) return;

      const undo: (() => void)[] = [];
      const undoCounts = countUps();
      if (undoCounts) undo.push(undoCounts);

      progressLine();
      readingProgress();
      unmask();
      sequences();
      stepLines();
      if (wide) parallax();
      if (wide && mouse) undo.push(pointerEffects());

      // Line splitting has to wait for the fonts, or it measures the fallback face.
      document.fonts?.ready.then(() => alive && context.add(headlines));

      return () => undo.forEach((fn) => fn());
    },
  );

  // Fonts and images settle after first paint and move things; measure again once they have.
  document.fonts?.ready.then(() => alive && ScrollTrigger.refresh());

  return () => {
    alive = false;
    mm.revert();
  };
}
