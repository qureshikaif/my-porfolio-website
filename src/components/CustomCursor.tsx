"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

const CLICKABLE = "a, button, [role='button'], [data-cursor='pointer']";

/**
 * Developer-themed cursor: a white </> glyph that follows the mouse and
 * turns bold and larger over clickable elements. Mouse-only.
 */
const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    // eslint-disable-next-line react-hooks/set-state-in-effect -- must gate after hydration; matchMedia is unavailable during SSR
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      setHovering(!!target?.closest?.(CLICKABLE));
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[10002] flex h-0 w-0 items-center justify-center"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      aria-hidden="true"
    >
      <motion.span
        className={`whitespace-nowrap font-mono text-white ${
          hovering ? "font-bold" : "font-normal"
        }`}
        style={{
          WebkitTextStroke: hovering ? "1px #fff" : "0px transparent",
          textShadow:
            "0 0 6px rgba(255,255,255,0.9), 0 0 16px rgba(255,255,255,0.55)",
        }}
        animate={{
          fontSize: hovering ? "22px" : "15px",
          scale: pressed ? 0.8 : 1,
        }}
        transition={{ duration: 0.18 }}
      >
        {"</>"}
      </motion.span>
    </motion.div>
  );
};

export default CustomCursor;
