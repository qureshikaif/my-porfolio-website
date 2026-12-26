"use client";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";

export const SectionHeading = ({
  title,
  accent,
  className,
}: {
  title: string;
  accent?: string;
  className?: string;
}) => {
  return (
    <div className={cn("relative mb-10 text-center lg:mb-16", className)}>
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
        className="mx-auto mt-5 block h-[3px] rounded-full bg-gradient-to-r from-blue-500 via-sky-500 to-cyan-400"
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 72, opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, delay: 0.35 }}
      />
    </div>
  );
};
