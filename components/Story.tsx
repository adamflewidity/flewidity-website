"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const EMAIL = "hello@flewidity.com";

/** The words on the screen, and the heading they turn into. */
const LINES = ["It’s time to", "move on."];

/* The screen glass in the photo, as fractions of its width and height. */
const GLASS = { cx: 0.4105, cy: 0.3405, w: 0.221, h: 0.319 };

/* The site's one easing, cubic-bezier(0.22, 1, 0.36, 1), for scroll. */
const bez = (a: number, b: number, t: number) =>
  3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
function ease(x: number) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  let lo = 0;
  let hi = 1;
  let t = x;
  for (let i = 0; i < 24; i++) {
    const v = bez(0.22, 0.36, t);
    if (Math.abs(v - x) < 1e-5) break;
    if (v < x) lo = t;
    else hi = t;
    t = (lo + hi) / 2;
  }
  return bez(1, 1, t);
}
/* For moves you scrub with the scroll: starts and lands gently. */
const smooth = (t: number) => t * t * (3 - 2 * t);
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const span = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * The opening. One scroll progress value, 0 to 1, drives every move:
 *   0.00–0.16  the headline and button lift away
 *   0.04–0.72  the camera moves into the screen
 *   0.10–0.32  the line types onto the screen, one letter per step of scroll
 *   0.56–0.74  the glass becomes the page
 *   0.74–0.82  the old screen switches off: the line collapses to a thin rule
 *   0.80–0.87  the rule stretches or shrinks to the width of the new heading
 *   0.86–0.96  the heading opens out of the rule in the page's own type
 * Without JavaScript, or with reduced motion, none of this runs and the
 * same markup reads as a photo, a headline, then the next heading.
 */
export default function Story() {
  const storyRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const deepRef = useRef<HTMLDivElement>(null);
  const travelRef = useRef<HTMLParagraphElement>(null);
  const cutRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const story = storyRef.current;
    const frame = frameRef.current;
    const scene = sceneRef.current;
    const shade = shadeRef.current;
    const copy = copyRef.current;
    const deep = deepRef.current;
    const travel = travelRef.current;
    const cut = cutRef.current;
    const heading = headingRef.current;
    const inner = innerRef.current;
    const rule = ruleRef.current;
    if (
      !story || !frame || !scene || !shade || !copy ||
      !deep || !travel || !cut || !heading || !inner || !rule
    )
      return;

    const chars = Array.from(travel.querySelectorAll<HTMLElement>(".tc"));
    const styled = [scene, shade, copy, deep, travel, cut, heading, rule];
    const mq = matchMedia("(prefers-reduced-motion: reduce)");

    let g = {
      fw: 0, fh: 0, X0: 0, Y0: 0, gx: 0, gy: 0, sEnd: 1, lx: 0, ly: 0,
      th: 0, monoW: 0, sansW: 0,
    };
    let typed = -1;
    let raf = 0;

    const measure = () => {
      const fw = frame.clientWidth;
      const fh = frame.clientHeight;
      const W = scene.offsetWidth;
      const H = scene.offsetHeight;
      const gx = W * GLASS.cx;
      const gy = H * GLASS.cy;
      // The camera ends with the glass covering the frame.
      const sEnd = Math.max(fw / (W * GLASS.w), fh / (H * GLASS.h)) * 1.04;
      // Where the heading sits on the finished page.
      const fx = cut.offsetLeft + heading.offsetLeft;
      const fy = cut.offsetTop + heading.offsetTop;
      // Put the line on the glass exactly where the camera will deliver it
      // to the heading's place, at the heading's size. It never has to leave
      // the screen: the camera move is the whole journey, on any viewport.
      g = {
        fw,
        fh,
        X0: scene.offsetLeft,
        Y0: scene.offsetTop,
        gx,
        gy,
        sEnd,
        lx: gx + (fx - fw / 2) / sEnd,
        ly: gy + (fy - fh / 2) / sEnd,
        // Sizes before any transform: the line's height, and the width of
        // the words in each face, so the rule can morph from one to the other.
        th: travel.offsetHeight,
        monoW: travel.offsetWidth,
        sansW: inner.offsetWidth,
      };
    };

    const update = () => {
      raf = 0;
      if (root.dataset.motion !== "on") return;
      const { fw, fh, X0, Y0, gx, gy, sEnd, lx, ly, th, monoW, sansW } = g;
      const travelled = -story.getBoundingClientRect().top;
      const p = clamp01(travelled / Math.max(1, story.offsetHeight - fh));

      // The headline and button lift away; the shade goes with them.
      const out = ease(span(p, 0, 0.16));
      copy.style.opacity = String(1 - out);
      copy.style.transform = `translate3d(0, ${-48 * out}px, 0)`;
      copy.style.visibility = out >= 1 ? "hidden" : "";
      shade.style.opacity = String(1 - out);

      // The camera moves into the glass. Progress is linear (your scroll is
      // the easing) and scale is interpolated in log space, so every step of
      // scroll moves you the same distance in.
      const z = span(p, 0.04, 0.72);
      const s = Math.pow(sEnd, z);
      const cx = lerp(X0 + gx, fw / 2, z);
      const cy = lerp(Y0 + gy, fh / 2, z);
      const tx = cx - X0 - gx * s;
      const ty = cy - Y0 - gy * s;
      scene.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;

      // The line types on as you scroll. Nothing moves unless you do.
      const n = Math.round(span(p, 0.1, 0.32) * chars.length);
      if (n !== typed) {
        typed = n;
        chars.forEach((c, i) => {
          c.style.visibility = i < n ? "visible" : "hidden";
        });
      }

      // The line rides the camera, landing at full size as the zoom ends.
      const k = s / sEnd;
      const x = X0 + tx + lx * s;
      const y = Y0 + ty + ly * s;
      const mid = y + (th * k) / 2; // the line's vertical centre

      // The glass becomes the page.
      deep.style.opacity = String(ease(span(p, 0.56, 0.74)));

      // The old screen switches off: the line collapses about its centre
      // into a thin rule, the way a tube's picture did.
      const off = smooth(span(p, 0.74, 0.82));
      const sy = 1 - off * 0.985;
      travel.style.transform = `translate(${x}px, ${mid - (th * k * sy) / 2}px) scale(${k}, ${k * sy})`;
      travel.style.opacity = String(1 - span(p, 0.81, 0.83));

      // The rule: it appears as the line flattens, takes the width of the
      // new heading, then gives way as the heading opens out of it.
      const ruleW = lerp(monoW * k, sansW, smooth(span(p, 0.8, 0.87)));
      rule.style.opacity = String(span(p, 0.78, 0.82) * (1 - span(p, 0.865, 0.885)));
      rule.style.transform = `translate(${x}px, ${mid - 1}px) scaleX(${ruleW})`;

      // The heading opens out of the rule, in the page's own type.
      const open = smooth(span(p, 0.86, 0.96));
      cut.style.opacity = p >= 0.86 ? "1" : "0";
      heading.style.transform = `scaleY(${0.015 + 0.985 * open})`;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const refresh = () => {
      measure();
      schedule();
    };
    const onMotionPref = () => {
      if (mq.matches) {
        delete root.dataset.motion;
        styled.forEach((el) => el.removeAttribute("style"));
        chars.forEach((c) => c.removeAttribute("style"));
        typed = -1;
      } else {
        root.dataset.motion = "on";
        refresh();
      }
    };

    refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", refresh);
    mq.addEventListener("change", onMotionPref);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", refresh);
      mq.removeEventListener("change", onMotionPref);
    };
  }, []);

  return (
    <section ref={storyRef} className="story" aria-labelledby="hero-title">
      <div ref={frameRef} className="frame">
        <div className="stage">
          <div ref={sceneRef} className="scene">
            <Image
              src="/desk/desk.jpg"
              alt="A beige office computer from the 1980s on a wooden desk, with a desk calculator, floppy disks and a pot of pencils."
              fill
              preload
              sizes="(max-width: 1100px) 1100px, 100vw"
              className="scene-img"
            />
          </div>
          <div ref={shadeRef} className="shade" aria-hidden="true" />
          <div ref={copyRef} className="hero-copy">
            <h1 id="hero-title" className="display hero-title">
              A lot of businesses still run like this.
            </h1>
            <p className="hero-sub">
              Adam and Caroline sort out how a business runs and sells, and
              build the software when the right tool doesn’t exist.
            </p>
            <a className="btn btn-primary" href={`mailto:${EMAIL}`}>
              Talk to us
            </a>
          </div>
        </div>

        <div ref={deepRef} className="deep" aria-hidden="true" />
        <div ref={ruleRef} className="rule" aria-hidden="true" />

        <p ref={travelRef} className="travel" aria-hidden="true">
          {LINES.map((line) => (
            <span key={line} className="tl">
              {Array.from(line).map((ch, i) => (
                <span key={i} className="tc">
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </p>

        <div ref={cutRef} className="cut">
          <h2 ref={headingRef} className="display cut-title" id="move-on">
            <span ref={innerRef} className="cut-inner">
              {LINES[0]}
              <br />
              {LINES[1]}
            </span>
          </h2>
        </div>
      </div>
      <div id="story-end" aria-hidden="true" />
    </section>
  );
}
