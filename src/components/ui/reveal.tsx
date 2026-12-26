"use client";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

/**
 * Fades, slides and unblurs its children into view. Animates `transform` as a
 * whole (not x/y) so the browser can run it off the main thread. Avoid
 * backdrop-blur inside: it is re-rendered on every frame of the animation.
 */
export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 36,
  x = 0,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  once?: boolean;
}) => {
  return (
    <motion.div
      className={cn(className)}
      initial={{ opacity: 0, transform: `translate(${x}px, ${y}px)`, filter: "blur(8px)" }}
      whileInView={{
        opacity: 1,
        transform: "translate(0px, 0px)",
        filter: "blur(0px)",
        // drop the finished layer so it costs nothing while scrolling
        transitionEnd: { filter: "none", transform: "none" },
      }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {children}
    </motion.div>
  );
};
