"use client";

import { useRef } from "react";
import Link from "@/components/ChapterLink";
import { motion, useMotionValue, useSpring } from "motion/react";

/**
 * Corner-bracketed tactical button — crisp low-radius obsidian glass with
 * animated vermilion brackets that tighten and ignite on hover.
 */
export function TacticalButton({
  children,
  href,
  onClick,
  type = "button",
  className = "",
  variant = "dark",
  external = false,
  ...rest
}) {
  const classes = `btn-tactical btn-tactical--${variant} ${className}`;
  const inner = (
    <>
      <i className="tk-corner tk-tl" aria-hidden="true" />
      <i className="tk-corner tk-tr" aria-hidden="true" />
      <i className="tk-corner tk-bl" aria-hidden="true" />
      <i className="tk-corner tk-br" aria-hidden="true" />
      <span className="tk-content">{children}</span>
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {inner}
    </button>
  );
}

/**
 * Diagonal chamfered blade button — ninja precision cut corners with a
 * sweeping vermilion shutter curtain on hover.
 */
export function BladeButton({
  children,
  href,
  onClick,
  type = "button",
  className = "",
  tone = "accent",
  external = false,
  ...rest
}) {
  const classes = `btn-blade btn-blade--${tone} ${className}`;
  const inner = (
    <>
      <span className="blade-fill" aria-hidden="true" />
      <span className="blade-sheen" aria-hidden="true" />
      <span className="blade-label">{children}</span>
    </>
  );

  if (href) {
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {inner}
    </button>
  );
}

/**
 * Magnetic squircle icon tile — subtle Apple-HIG spring pull toward the cursor.
 */
export function MagneticTile({
  children,
  href,
  onClick,
  className = "",
  strength = 0.28,
  external = false,
  ...rest
}) {
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 320, damping: 22 });
  const y = useSpring(my, { stiffness: 320, damping: 22 });

  const handleMove = (e) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    my.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };
  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const classes = `tile-magnetic ${className}`;

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        style={{ x, y }}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        whileTap={{ scale: 0.92 }}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      whileTap={{ scale: 0.92 }}
      onClick={onClick}
      className={classes}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
