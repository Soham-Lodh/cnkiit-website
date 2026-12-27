"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { guide, pages } from "@/content/site";
import Ninja from "./Ninja";

export default function Guide() {
  const path = usePathname(),
    host = useRef(null);
  const [message, say] = useState("");
  useEffect(() => {
    const node = host.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame,
      rest,
      settle,
      previous = scrollY;
    const ctrl = new AbortController();
    const watch = (target, type, fn) =>
      target.addEventListener(type, fn, { passive: true, signal: ctrl.signal });
    function place() {
      frame = 0;
      const home = path === "/" && scrollY < innerHeight * 0.3;
      const progress = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const mobile = innerWidth <= 740;
      const left =
        !motion.matches && !mobile && Math.floor(progress * 5) % 2 === 1 && progress < 0.95;
      node.dataset.place = home ? "center" : left ? "left" : "right";
      node.style.setProperty(
        "--lift",
        home ? "0px" : Math.round((mobile ? 12 : 65) * (1 - Math.cos(progress * 12.56))) + "px",
      );
      // Read layout only once scrolling settles. Leave room for mobile controls.
      clearTimeout(settle);
      if (mobile && !home) {
        settle = setTimeout(() => {
          const bounds = node.getBoundingClientRect();
          if (!bounds.height) return;
          const controls = Array.from(
            document.querySelectorAll("a, button, input, select, textarea, [role=button]"),
          )
            .filter((el) => !node.contains(el))
            .map((el) => el.getBoundingClientRect())
            .filter((r) => r.right > bounds.left && r.left < bounds.right && r.height && r.width);
          let top = bounds.top;
          for (const r of controls.sort((a, b) => b.bottom - a.bottom)) {
            if (r.bottom > top - 4 && r.top < top + bounds.height + 4)
              top = r.top - bounds.height - 5;
          }
          if (top < bounds.top && top > Math.min(240, innerHeight / 2)) {
            const lift = parseFloat(node.style.getPropertyValue("--lift"));
            node.style.setProperty("--lift", lift + bounds.top - top + "px");
          }
        }, 290);
      }
      if (previous !== scrollY) {
        node.classList.toggle("back", previous > scrollY);
        node.classList.add("running");
        clearTimeout(rest);
        rest = setTimeout(() => node.classList.remove("running"), 540);
        previous = scrollY;
      }
    }
    function request() {
      say("");
      if (!frame) frame = requestAnimationFrame(place);
    }
    place();
    watch(window, "scroll", request);
    watch(window, "resize", request);
    watch(motion, "change", request);
    watch(window, "pointermove", (e) => {
      if (motion.matches || e.pointerType !== "mouse") return;
      node.style.setProperty("--look", (e.clientX / innerWidth - 0.5) * 16 + "deg");
    });
    watch(document, "pointerdown", (e) => {
      if (!node.contains(e.target)) say("");
    });
    watch(document, "keydown", (e) => {
      if (e.key === "Escape") say("");
    });
    say("");
    return () => {
      clearTimeout(rest);
      clearTimeout(settle);
      cancelAnimationFrame(frame);
      ctrl.abort();
    };
  }, [path]);
  function greet() {
    if (message) return say("");
    let key = Object.keys(pages).find((k) => pages[k].path === path) || "album";
    if (key === "events") key = "archive";
    for (const [sel, id] of [
      ["#chapter", "chapter"],
      [".explorer", "domains"],
      [".posters", "archive"],
      [".domainShelf", "shelf"],
    ]) {
      const box = document.querySelector(sel)?.getBoundingClientRect();
      if (box && box.top < innerHeight * 0.68 && box.bottom > innerHeight * 0.32) key = id;
    }
    say(guide[key]);
  }
  return (
    <aside ref={host} className="guide" aria-label="Chapter guide">
      {message && (
        <div className="bubble" role="status">
          <strong>{guide.hello}</strong>
          {message}
        </div>
      )}
      <button aria-label="Kiko, chapter guide" aria-expanded={!!message} onClick={greet}>
        <Ninja />
      </button>
    </aside>
  );
}
