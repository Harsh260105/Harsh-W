import { useLayoutEffect, useRef, useState } from "react";
import { LETTERS, PENS, WIDTH, HEIGHT, START, END } from "./signaturePaths";

/*
  Opening: a line flies in, signs the name, and the bar of the "t" runs on to
  become the rule under the menu while the signature settles into the logo.

  The letters are real calligraphic outlines. Each sits behind a mask holding its
  pen strokes; drawing the strokes uncovers the letter as if it were being written.

  Plays once per visit, only when the visit starts on the home page. Any click,
  key or scroll ends it. The page is rendered underneath all along, so nothing
  waits for it. Add ?intro to the address to see it again.
*/
const KEY = "intro-seen";

const shouldPlay = () => {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    if (window.location.pathname !== "/") return false;
    if (new URLSearchParams(window.location.search).has("intro")) return true;
    return !sessionStorage.getItem(KEY);
  } catch {
    return false; // no storage: it would replay on every load, so leave it out
  }
};

// Seconds. The settle overlaps the end of the run-out.
const FLY = 0.42;
const WRITE = 1.45;
const RUN = 0.6;
const SETTLE_AT = FLY + WRITE + 0.3;
const SETTLE = 0.62;
const TOTAL = SETTLE_AT + SETTLE;

const NIB = 50; // wide enough to uncover the thickest part of a letter

const clamp = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;
const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const writeEase = (t) => lerp(t, t * t * (3 - 2 * t), 0.55);

/** Show only the stretch of a path between two distances along it. */
const show = (path, length, from, to) => {
  const a = Math.max(0, Math.min(length, from));
  const b = Math.max(0, Math.min(length, to));
  path.style.visibility = b - a > 0.01 ? "visible" : "hidden";
  path.style.strokeDasharray = `${b - a} ${length + 1}`;
  path.style.strokeDashoffset = -a;
};

const Intro = () => {
  const [playing, setPlaying] = useState(shouldPlay);
  const cover = useRef(null);
  const sign = useRef(null);
  const entry = useRef(null);
  const exit = useRef(null);

  // Before the first paint: hide the real logo, the signature lands on top of it.
  useLayoutEffect(() => {
    document.documentElement.toggleAttribute("data-intro", playing);
    return () => document.documentElement.removeAttribute("data-intro");
  }, [playing]);

  // Also before the first paint, so the letters are never seen unplaced.
  useLayoutEffect(() => {
    if (!playing) return undefined;

    const finish = () => {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* nothing to remember it with */
      }
      setPlaying(false);
    };

    const logo = document.querySelector("[data-logo] svg")?.getBoundingClientRect();
    const header = document.querySelector("header")?.getBoundingClientRect();
    if (!logo?.width || !header) {
      finish();
      return undefined;
    }

    const vw = document.documentElement.clientWidth;
    const vh = window.innerHeight;
    const k = Math.min(vw * 0.84, 680) / WIDTH;
    const x0 = (vw - WIDTH * k) / 2;
    const y0 = Math.max(header.bottom + 60, vh * 0.46 - (HEIGHT * k) / 2);
    const at = (p) => ({ x: x0 + p.x * k, y: y0 + p.y * k });

    // Way in: one sweep from the left edge, under the start of the H and round into it.
    const s = at(START);
    const r = 950 * k;
    entry.current.setAttribute(
      "d",
      `M-20 ${s.y + r * 0.75} C${s.x * 0.8} ${s.y + r * 0.95} ${s.x - START.dir[0] * r} ${s.y - START.dir[1] * r} ${s.x} ${s.y}`
    );

    // Way out: on from the bar of the t, round at the right, back along the menu rule.
    const e = at(END);
    const rule = header.bottom - 0.5;
    const turn = Math.max(e.x + 40, vw - (e.y - rule) * 0.5 - 40);
    const bulge = (e.y - rule) * 0.66;
    exit.current.setAttribute(
      "d",
      `M${e.x} ${e.y} C${e.x + END.dir[0] * (turn - e.x) * 0.4} ${e.y + END.dir[1] * (turn - e.x) * 0.4} ${lerp(e.x, turn, 0.6)} ${e.y} ${turn} ${e.y}` +
        `C${turn + bulge} ${e.y} ${turn + bulge} ${rule} ${turn} ${rule} L0 ${rule}`
    );

    const letters = [...sign.current.querySelectorAll("[data-letter]")];
    const pens = PENS.map((_, i) => sign.current.querySelector(`[data-pen="${i}"]`));
    const lengths = pens.map((p) => p.getTotalLength());
    const written = lengths.reduce((a, b) => a + b, 0);
    const entryLength = entry.current.getTotalLength();
    const exitLength = exit.current.getTotalLength();
    const tail = Math.min(entryLength, 420);

    const draw = (t) => {
      const fly = clamp(t / FLY);
      const w = writeEase(clamp((t - FLY) / WRITE)) * written;
      const run = inOut(clamp((t - FLY - WRITE) / RUN));
      const settle = inOut(clamp((t - SETTLE_AT) / SETTLE));

      // The tail follows the tip in, and is drawn into the first letter.
      const tip = fly * entryLength;
      show(entry.current, entryLength, tip - tail + w * k, tip);

      let done = 0;
      const started = new Set();
      const unfinished = new Set();
      pens.forEach((p, i) => {
        show(p, lengths[i], 0, w - done);
        if (w > done) started.add(PENS[i].letter);
        if (w < done + lengths[i]) unfinished.add(PENS[i].letter);
        done += lengths[i];
      });
      letters.forEach((l, i) => {
        l.style.visibility = started.has(i) ? "visible" : "hidden";
        if (unfinished.has(i)) l.setAttribute("mask", `url(#sig-${i})`);
        else l.removeAttribute("mask");
      });

      show(exit.current, exitLength, run ** 1.6 * (exitLength - turn), run * exitLength);

      const scale = lerp(k, logo.width / WIDTH, settle);
      const extra = lerp(vw < 640 ? 0.5 : 0.2, 0.39, settle); // px added to the hairlines
      sign.current.setAttribute(
        "transform",
        `translate(${lerp(x0, logo.left, settle)} ${lerp(y0, logo.top, settle)}) scale(${scale})`
      );
      sign.current.setAttribute("stroke-width", extra / scale);
      sign.current.style.color = settle > 0.35 ? "rgb(var(--ink))" : "rgb(var(--accent))";
      exit.current.style.opacity = 1 - clamp((settle - 0.55) / 0.45);
      // The page waits until the signature has cleared the headline.
      cover.current.style.opacity = 1 - clamp((settle - 0.6) / 0.4);
    };

    let raf = 0;
    let last = 0;
    let t = 0;
    const frame = (now) => {
      // A stalled or hidden tab picks up where it left off instead of jumping.
      t += last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      draw(t);
      if (t >= TOTAL) finish();
      else raf = requestAnimationFrame(frame);
    };
    draw(0);
    raf = requestAnimationFrame(frame);

    // Phones resize in height when the address bar moves; only a new width matters.
    const onResize = () => document.documentElement.clientWidth !== vw && finish();
    window.addEventListener("resize", onResize);
    const events = ["pointerdown", "keydown", "wheel", "touchmove"];
    events.forEach((n) => window.addEventListener(n, finish, { passive: true }));
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      events.forEach((n) => window.removeEventListener(n, finish));
    };
  }, [playing]);

  if (!playing) return null;
  return (
    <div className="fixed inset-0 z-[80] overflow-hidden" aria-hidden="true" data-intro-stage>
      <div ref={cover} className="absolute inset-0 bg-paper" />
      <svg className="absolute inset-0 h-full w-full" fill="none" stroke="rgb(var(--accent))" strokeLinecap="round" strokeLinejoin="round">
        <path ref={entry} strokeWidth="2" />
        <path ref={exit} strokeWidth="2" />
        <g ref={sign} fill="currentColor" stroke="currentColor" style={{ transition: "color 0.3s" }}>
          {LETTERS.map((d, i) => (
            <g key={i}>
              <mask id={`sig-${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={WIDTH} height={HEIGHT}>
                {PENS.map((p, n) =>
                  p.letter === i ? <path key={n} data-pen={n} d={p.d} fill="none" stroke="#fff" strokeWidth={NIB} /> : null
                )}
              </mask>
              <path data-letter d={d} visibility="hidden" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

export default Intro;
