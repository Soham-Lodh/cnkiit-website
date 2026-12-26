"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { autoplayMs } from "@/content/site";

// One timeout per visible sequence. Never accumulate missed steps while hidden.
export function useCycle(ref, advance, enabled = true) {
  const callback = useRef(advance);
  const [paused, pause] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    callback.current = advance;
  });
  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled) {
      setVisible(false);
      return;
    }
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let onscreen = false,
      timer,
      held = false;
    function refresh() {
      clearTimeout(timer);
      const modal = document.querySelector("dialog[open]");
      const show =
        onscreen &&
        !document.hidden &&
        (!modal || modal.contains(node)) &&
        !document.querySelector(".pendingRoute");
      setVisible(show);
      setReduced(motion.matches);
      if (show && !motion.matches && !paused && !held)
        timer = setTimeout(() => {
          callback.current();
          refresh();
        }, autoplayMs);
    }
    const visibility = new IntersectionObserver(
      ([entry]) => {
        onscreen = entry.isIntersecting && entry.intersectionRatio >= 0.1;
        refresh();
      },
      { threshold: [0, 0.1] },
    );
    visibility.observe(node);
    const dialogs = new MutationObserver(refresh);
    dialogs.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open", "data-routing"],
    });
    const controller = new AbortController();
    const listen = (el, type, fn) =>
      el.addEventListener(type, fn, { signal: controller.signal, passive: true });
    listen(document, "visibilitychange", refresh);
    listen(motion, "change", refresh);
    listen(node, "pointerdown", () => {
      held = true;
      refresh();
    });
    const release = () => {
      if (held) {
        held = false;
        refresh();
      }
    };
    listen(window, "pointerup", release);
    listen(window, "pointercancel", release);
    for (const event of ["click", "keydown", "input", "focusin", "touchend"])
      listen(node, event, refresh);
    return () => {
      clearTimeout(timer);
      controller.abort();
      dialogs.disconnect();
      visibility.disconnect();
    };
  }, [ref, enabled, paused]);
  return { visible, paused, reduced, pause };
}

export function Playback({ cycle, label }) {
  if (cycle.reduced) return null;
  const Icon = cycle.paused ? Play : Pause;
  return (
    <button
      type="button"
      className="playback"
      aria-label={(cycle.paused ? "Resume " : "Pause ") + label}
      onClick={() => cycle.pause(!cycle.paused)}
    >
      <Icon size={16} fill="currentColor" />
    </button>
  );
}
