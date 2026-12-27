"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

const appleSpring = { type: "spring", stiffness: 260, damping: 28, mass: 0.9 };

/**
 * Smooth spring-physics scroll reveal modeled on Apple HIG continuity.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  scale = 0.985,
  once = true,
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount: 0.14 }}
      transition={{ ...appleSpring, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered children entrance with disciplined ninja cadence.
 */
export function StaggerGrid({ children, className = "", stagger = 0.07 }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24, scale: 0.98 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: appleSpring,
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Scroll-linked vertical depth parallax wrapper.
 */
export function ParallaxSection({ children, className = "", offset = 40 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 180, damping: 32, restDelta: 0.5 });

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Subtle hairline rule that draws across horizontally as the user scrolls past.
 */
export function KineticRule({ className = "" }) {
  return (
    <motion.div
      className={`kinetic-rule ${className}`}
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.2 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
