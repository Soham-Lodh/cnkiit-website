"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { guide, pages } from "@/content/site";
import Ninja from "./Ninja";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const smooth = (v) => v * v * (3 - 2 * v);

function locationTip(path) {
  let key = Object.keys(pages).find((k) => pages[k].path === path) || "album";
  if (key === "events") key = "archive";
  for (const [selector, id] of [
    ["#chapter", "chapter"],
    [".explorer", "domains"],
    [".posters", "archive"],
    [".domainShelf", "shelf"],
    [".rules", "faq"],
    [".banner", "join"],
  ]) {
    const rect = document.querySelector(selector)?.getBoundingClientRect();
    if (rect && rect.top < innerHeight * 0.65 && rect.bottom > innerHeight * 0.35) key = id;
  }
  return key;
}

// Mark actual places on the page. A short plateau either side of each
// landmark lets Kiko stay put while the reader makes small scroll adjustments.
function destination(path, size, reduced) {
  const w = innerWidth,
    h = innerHeight,
    phone = w <= 760;
  const rim = w - size / 2 - Math.max(10, w * 0.013);
  const base = h - size / 2 - Math.max(14, h * 0.034);
  const entry = path === "/" && scrollY < h * 0.28;
  const home = { x: w / 2, y: base - (phone ? 58 : 0), place: "center" };
  if (entry || reduced) return entry ? home : { x: rim, y: base, place: "right" };
  const marks = [
    {
      s: 0,
      x: path === "/" ? home.x : rim,
      y: path === "/" ? home.y : base,
      place: path === "/" ? "center" : "right",
    },
  ];
  const add = (selector, x, y, place = "rest") => {
    const el = document.querySelector(selector);
    if (!el) return;
    const box = el.getBoundingClientRect();
    if (!box.height) return;
    const s = scrollY + box.top + box.height / 2 - h / 2;
    if (s <= 0) return;
    marks.push({ s, x, y, place });
  };
  add(".stats", rim, base, "right");
  add(".gallery", phone ? w * 0.74 : w * 0.46, phone ? base : h * 0.735);
  add(".explorer", phone ? w * 0.5 : w * 0.48, phone ? base : h * 0.62);
  add(".leaders", rim, base, "right");
  add(".shelfTitle", w * 0.64, base);
  add(".pathBlock .sectionHead", w * 0.58, base);
  add(".rules", phone ? rim : w * 0.47, base);
  add(".banner", rim, base, "right");
  const end = document.documentElement.scrollHeight - h;
  marks.push({ s: Math.max(end, 1), x: rim, y: base, place: "right" });
  marks.sort((a, b) => a.s - b.s);
  const i = marks.findIndex((m) => m.s > scrollY);
  if (i <= 0) return { x: rim, y: base, place: "right" };
  const a = marks[i - 1],
    b = marks[i];
  const u = smooth(clamp(((scrollY - a.s) / (b.s - a.s) - 0.15) / 0.7, 0, 1));
  const target = {
    x: a.x + (b.x - a.x) * u,
    y: a.y + (b.y - a.y) * u,
    place: u === 0 ? a.place : u === 1 ? b.place : "moving",
  };
  if (phone) {
    // Land in the reserved space between the sculpture and team copy.
    const bar = document.querySelector(".instruments")?.getBoundingClientRect();
    if (bar && bar.bottom > h * 0.23 && bar.bottom < h * 0.88) {
      const weight = smooth(
        clamp(Math.min(bar.bottom / h - 0.23, 0.88 - bar.bottom / h) * 7, 0, 1),
      );
      target.x += (w * 0.5 - target.x) * weight;
      target.y += (bar.bottom + 43 - target.y) * weight;
      if (weight === 1) target.place = "rest";
    }
  }
  return target;
}

export default function Guide() {
  const path = usePathname(),
    host = useRef(null);
  const [message, say] = useState("");
  useEffect(() => {
    const node = host.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const ctrl = new AbortController();
    const watch = (target, type, fn) =>
      target.addEventListener(type, fn, { passive: true, signal: ctrl.signal });
    const previous = node.dataset.place ? node.getBoundingClientRect() : null;
    let frame = 0,
      settle,
      dirty = true,
      time = 0,
      target,
      x = previous ? previous.x + previous.width / 2 : undefined,
      y = previous ? previous.y + previous.height / 2 : undefined,
      size;
    // After scrolling settles keep the tap area off links, inputs and book spines.
    function clearControls() {
      const half = size / 2 + 4;
      const controls = Array.from(
        document.querySelectorAll("main :is(a,button,input,select,textarea,summary),footer a"),
      )
        .filter((el) => !el.closest("details:not([open])") || el.matches("summary"))
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width && r.height && r.bottom > 0 && r.top < innerHeight);
      const free = (cx, cy) =>
        !controls.some(
          (r) =>
            r.right > cx - half && r.left < cx + half && r.top < cy + half && r.bottom > cy - half,
        );
      if (free(target.x, target.y)) return;
      for (let n = 1; n < 9; n++) {
        for (const dir of [-1, 1]) {
          const cy = target.y + dir * n * size * 0.45;
          if (cy > 128 && cy < innerHeight - half && free(target.x, cy)) {
            target.y = cy;
            start();
            return;
          }
        }
      }
    }
    function draw(now) {
      frame = 0;
      if (dirty) {
        dirty = false;
        size = parseFloat(getComputedStyle(node).width);
        target = destination(path, size, motion.matches);
        clearTimeout(settle);
        settle = setTimeout(clearControls, 140);
      }
      const dt = clamp(now - time, 1, 34);
      time = now;
      const dx = target.x - (x ?? target.x),
        dy = target.y - (y ?? target.y);
      const distance = Math.hypot(dx, dy);
      const run = !motion.matches && distance > 0.55;
      // Exponential drag with a speed cap, independent of screen refresh rate.
      const factor = run ? Math.min(1 - Math.exp(-dt / 115), (dt * 1.05) / distance) : 1;
      x = run ? x + dx * factor : target.x;
      y = run ? y + dy * factor : target.y;
      if (Math.abs(dx) > 3) node.classList.toggle("back", dx < 0);
      node.classList.toggle("running", run && distance > 6);
      node.dataset.place = run ? "moving" : target.place;
      node.style.transform = "translate3d(" + (x - size / 2) + "px," + (y - size / 2) + "px,0)";
      node.style.setProperty(
        "--bubble-x",
        clamp(x, Math.min(166, innerWidth / 2), Math.max(innerWidth - 166, innerWidth / 2)) -
          x +
          "px",
      );
      node.style.setProperty("--available", Math.max(90, y - size / 2 - 24) + "px");
      if (run) start();
    }
    function start() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function request() {
      say("");
      dirty = true;
      start();
    }
    watch(window, "scroll", request);
    watch(window, "resize", request);
    watch(motion, "change", request);
    watch(window, "pointermove", (e) => {
      if (!motion.matches && e.pointerType === "mouse")
        node.style.setProperty("--look", clamp((e.clientX - x) / 35, -10, 10) + "deg");
    });
    watch(document, "pointerdown", (e) => {
      if (!node.contains(e.target)) say("");
    });
    watch(document, "keydown", (e) => {
      if (e.key === "Escape") say("");
    });
    const observer = new ResizeObserver(request);
    observer.observe(document.querySelector("main"));
    request();
    return () => {
      clearTimeout(settle);
      cancelAnimationFrame(frame);
      observer.disconnect();
      ctrl.abort();
    };
  }, [path]);
  return (
    <aside ref={host} className="guide" aria-label="Chapter guide">
      {message && (
        <div className="bubble" role="status">
          <strong>{guide.hello}</strong>
          {message}
        </div>
      )}
      <button
        aria-label="Kiko, chapter guide"
        aria-expanded={!!message}
        onClick={() => say(message ? "" : guide[locationTip(path)])}
      >
        <Ninja />
      </button>
    </aside>
  );
}
