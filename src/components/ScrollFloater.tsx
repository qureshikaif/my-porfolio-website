"use client";
import { motion, useScroll } from "framer-motion";

/** Gradient scroll-progress bar pinned to the top of the viewport. */
const ScrollFloater = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[10000] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400"
      style={{ scaleX: scrollYProgress }}
      aria-hidden="true"
    />
  );
};

export default ScrollFloater;
