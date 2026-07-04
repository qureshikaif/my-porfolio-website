"use client";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

export const SectionHeading = ({
  index,
  kicker,
  title,
  accent,
  className,
}: {
  index?: string;
  kicker: string;
  title: string;
  accent?: string;
  className?: string;
}) => {
  return (
    <div className={cn("relative mb-16 text-center", className)}>
      <motion.div
        className="mb-4 flex items-center justify-center gap-4"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-400/70 sm:w-12" />
        <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-cyan-300/80 sm:text-xs">
          {index ? `${index} · ${kicker}` : kicker}
        </span>
        <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-400/70 sm:w-12" />
      </motion.div>

      <motion.h2
        className="font-display text-4xl font-extrabold leading-[1.05] text-white lg:text-6xl"
        initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {title}
        {accent && (
          <>
            {" "}
            <span className="text-gradient">{accent}</span>
          </>
        )}
      </motion.h2>

      <motion.span
        className="mx-auto mt-5 block h-[3px] rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-400"
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 72, opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, delay: 0.35 }}
      />
    </div>
  );
};
