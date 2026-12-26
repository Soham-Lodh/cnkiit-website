"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/ChapterLink";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { Brand } from "../chapter/Brand";
import { navigation, pages } from "@/content/site";

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(false);
  }, [path]);

  return (
    <header
      className={scrolled || open ? "mast solid" : "mast"}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onClick={(e) => {
        if (e.target.closest("a")) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Brand />
        <button
          ref={toggle}
          className="menu circle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <MotionConfig reducedMotion="user">
          <nav id="primary" aria-label="Main" className={open ? "open" : ""}>
            {navigation.map(([href, label]) => {
              const active = path === href || path.startsWith(href + "/");
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined}>
                  {label}
                  {active && <motion.i layoutId="current-page" transition={{ duration: 0.26 }} />}
                </Link>
              );
            })}
          </nav>
        </MotionConfig>
        <Link href={pages.join.path} className="joinBtn btn">
          {pages.join.title} <ArrowUpRight />
        </Link>
      </div>
    </header>
  );
}
