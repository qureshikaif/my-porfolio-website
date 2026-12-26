"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { cn } from "@/utils/cn";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";

const experiences = [
  {
    title: "Zenithflow Tech",
    date: "February 2026 — Present",
    position: "Full Stack Developer",
    color: "from-blue-500 to-blue-600",
    dot: "bg-blue-400",
    points: [
      "Develop and maintain 5+ scalable, performant full-stack web applications with Next.js.",
      "Build RESTful APIs and integrate third-party services, cutting manual effort by ~30%.",
    ],
  },
  {
    title: "10Pearls Pakistan",
    date: "July 2026 — September 2026",
    position: "MERN Stack Intern",
    color: "from-blue-500 to-blue-600",
    dot: "bg-blue-400",
    points: [
      "Completed the 10Pearls Shine internship program in MERN, working with React.js, Node.js, Jest, and SonarQube.",
    ],
  },
  {
    title: "Bonded",
    date: "September 2025 — February 2026",
    position: "Next.js Developer",
    color: "from-blue-500 to-blue-600",
    dot: "bg-blue-400",
    points: [
      "Reduced website-building time by ~60% by automating site generation with AI-driven Mastra workflows.",
      "Built 5+ Claude Code plugins and 15+ dashboard components, cutting plugin configuration time by ~40%.",
    ],
  },
  {
    title: "Zenithflow Tech",
    date: "July 2024 — May 2025",
    position: "React Native Developer",
    color: "from-blue-500 to-blue-600",
    dot: "bg-blue-400",
    points: [
      "Built and maintained 3+ cross-platform mobile apps for iOS and Android with React Native and Expo.",
      "Engineered EAS Build/Submit CI/CD pipelines, cutting App Store and Google Play release turnaround by ~50%.",
    ],
  },
  {
    title: "Cubicus.io",
    date: "July 2023 — July 2024",
    position: "Full Stack Developer",
    color: "from-blue-500 to-blue-600",
    dot: "bg-blue-400",
    points: [
      "Built a real-time financial data dashboard with Next.js and SSR, cutting load times by ~40%.",
      "Configured API rate limiting, JWT authentication, and CI/CD pipelines, reducing deployment time by 70%.",
    ],
  },
];

const ExperienceHome = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  const beamHeight = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div className="relative overflow-hidden bg-[#0a1114] px-5 py-16 sm:px-8 lg:py-24 text-white lg:px-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <SectionHeading
        title="My"
        accent="Experience"
      />

      <div ref={timelineRef} className="relative mx-auto max-w-5xl">
        {/* spine, with a beam that follows the scroll position */}
        <div className="absolute bottom-0 left-2 top-0 w-px bg-white/10 sm:left-4 lg:left-1/2">
          <motion.div
            className="absolute -left-px top-0 w-[3px] rounded-full bg-gradient-to-b from-transparent via-blue-500 to-cyan-300"
            style={{ height: beamHeight }}
          >
            <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-200 shadow-[0_0_12px_4px_rgba(56,189,248,0.6)]" />
          </motion.div>
        </div>

        {experiences.map((experience, index) => {
          const isLeft = index % 2 === 0;
          return (
            <Reveal
              key={index}
              x={isLeft ? -40 : 40}
              y={0}
              delay={0.1}
              className={cn(
                "relative pb-8 pl-8 sm:pl-12 lg:pb-14 lg:w-1/2 lg:pl-0",
                isLeft ? "lg:pr-14" : "lg:ml-auto lg:pl-14"
              )}
            >
              {/* timeline node */}
              <span
                className={cn(
                  "absolute left-2 top-2 h-3 sm:left-4 w-3 -translate-x-1/2 rounded-full ring-4 ring-white/10",
                  experience.dot,
                  isLeft
                    ? "lg:left-auto lg:right-0 lg:translate-x-1/2"
                    : "lg:left-0"
                )}
              >
              </span>

              <motion.div
                className="group relative"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative rounded-2xl border border-gray-800 bg-gray-900/50 p-5 sm:p-7 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                  <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-wider text-cyan-300/90">
                    {experience.date}
                  </p>

                  <h2 className="font-display text-2xl font-bold text-white lg:text-3xl">
                    {experience.title}
                  </h2>
                  <h3
                    className={`mt-1 font-medium text-blue-400`}
                  >
                    {experience.position}
                  </h3>

                  <ul className="mt-5 space-y-3 text-left">
                    {experience.points.map((point, pointIndex) => (
                      <li
                        key={pointIndex}
                        className="group/item flex items-start gap-3"
                      >
                        <span
                          className={`mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-r ${experience.color} transition-transform duration-200 group-hover/item:scale-150`}
                        />
                        <span className="text-sm leading-relaxed text-gray-300 transition-colors duration-200 group-hover/item:text-white">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>

    </div>
  );
};

export default ExperienceHome;
