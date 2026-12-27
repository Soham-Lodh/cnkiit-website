"use client";

import { MotionConfig } from "motion/react";

export default function MotionProvider({ children }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ type: "spring", stiffness: 280, damping: 28 }}>
      {children}
    </MotionConfig>
  );
}
