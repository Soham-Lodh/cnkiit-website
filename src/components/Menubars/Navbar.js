"use client";
import { useEffect, useRef, useState } from "react";
import Link from "@/components/ChapterLink";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Instagram, Linkedin, Menu, X } from "lucide-react";
import { Brand } from "../chapter/Brand";
import { brand, instagram, linkedin, navigation, pages } from "@/content/site";
import { BladeButton, MagneticTile } from "@/components/ui/Buttons";
import ShinyButton from "@/components/ui/ShinyButton";

export default function Navbar() {
  const path = usePathname();
  const primary = path === pages.join.path ? pages.contact : pages.join;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef(null);
  const drawer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const panel = drawer.current;
    const wide = matchMedia("(min-width:1121px)");
    const closeWide = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", closeWide);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.querySelector("button")?.focus({ preventScroll: true });
    const onKeyDown = (e) => {
      if (e.key === "Tab") {
        const list = panel.querySelectorAll("button,a[href]");
        const first = list[0],
          last = list[list.length - 1];
        if (
          (e.shiftKey && document.activeElement === first) ||
          (!e.shiftKey && document.activeElement === last)
        ) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      }
      if (e.key === "Escape") {
        setOpen(false);
        requestAnimationFrame(() => toggle.current?.focus());
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", closeWide);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <header className={scrolled || open ? "mast solid" : "mast"}>
        <div className="wrap bar">
          <Brand />

          <nav id="primary" aria-label="Main" className="desktopNav">
            {navigation.map(([href, label]) => {
              const active =
                href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className="navItem"
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-blade"
                      className="navActivePill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="navItemText">{label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="navActions">
            <BladeButton href={primary.path} className="joinBtn">
              {primary.title} <ArrowUpRight />
            </BladeButton>

            <button
              ref={toggle}
              type="button"
              className="menu tile-magnetic"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="sidebar-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {open ? (
                  <motion.span
                    key="x"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    style={{ display: "flex" }}
                  >
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    style={{ display: "flex" }}
                  >
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="sidebar-backdrop"
              className="sidebarBackdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => {
                setOpen(false);
                requestAnimationFrame(() => toggle.current?.focus());
              }}
              aria-hidden="true"
            />
            <motion.aside
              key="sidebar-drawer"
              ref={drawer}
              id="sidebar-nav"
              className="sidebarDrawer"
              role="dialog"
              aria-modal="true"
              aria-label="Chapter navigation"
              initial={{ x: "106%", opacity: 0.8 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "106%", opacity: 0.8 }}
              transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.9 }}
            >
              <motion.div
                aria-hidden="true"
                className="sidebarScene"
                style={{ backgroundImage: "url(" + brand.ninja + ")" }}
                initial={{ scale: 1.16, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              />

              <div className="sidebarTop">
                <Brand onClick={() => setOpen(false)} />
                <button
                  type="button"
                  className="tile-magnetic"
                  aria-label="Close menu"
                  onClick={() => {
                    setOpen(false);
                    requestAnimationFrame(() => toggle.current?.focus());
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <nav aria-label="Main" className="sidebarNav">
                {navigation.map(([href, label], idx) => {
                  const active =
                    href === "/" ? path === "/" : path === href || path.startsWith(href + "/");
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: 26 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 16 }}
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 28,
                        delay: 0.04 + idx * 0.045,
                      }}
                    >
                      <Link
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className="sidebarLink"
                        onClick={() => setOpen(false)}
                      >
                        {active && (
                          <motion.span
                            layoutId="sidebar-active-bar"
                            className="sidebarActiveBar"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            aria-hidden="true"
                          />
                        )}
                        <span className="sidebarLinkMain">
                          <span className="sidebarLinkNum">0{idx + 1}</span>
                          {label}
                        </span>
                        <ArrowUpRight size={18} style={{ color: "var(--orange-bright)" }} />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="sidebarMeta">
                <ShinyButton
                  href={primary.path}
                  label={primary.title}
                  icon={<ArrowUpRight />}
                  cornerRadius={14}
                  fillColor="#0b0807"
                  accentColor="#ff5f00"
                  accentSoftColor="#ffa266"
                  onClick={() => setOpen(false)}
                />
                <div className="sidebarQuick">
                  <span>{brand.campus}</span>
                  <div style={{ display: "flex", gap: 8 }}>
                    <MagneticTile href={instagram} external aria-label="Instagram">
                      <Instagram />
                    </MagneticTile>
                    <MagneticTile href={linkedin} external aria-label="LinkedIn">
                      <Linkedin />
                    </MagneticTile>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
