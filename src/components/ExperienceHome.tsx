"use client";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";

const experiences = [
  {
    title: "Zenithflow Tech",
    date: "February 2026 — Present",
    position: "Full Stack Developer",
    color: "from-purple-500 to-pink-500",
    dot: "bg-purple-400",
    points: [
      "Developing and maintaining full-stack web applications using Next.js ensuring scalable and performant solutions.",
      "Building RESTful APIs and integrating third-party services to support business logic and streamline internal workflows.",
    ],
  },
  {
    title: "Bonded",
    date: "September 2025 — February 2026",
    position: "Next.js Developer",
    color: "from-blue-500 to-cyan-500",
    dot: "bg-cyan-400",
    points: [
      "Created Claude code plugins and integrated them with a Next.js dashboard.",
      "Worked on Mastra AI workflows to develop a website-building automation platform using Next.js and Mastra AI.",
    ],
  },
  {
    title: "Zenithflow Tech",
    date: "July 2024 — May 2025",
    position: "React Native Developer",
    color: "from-emerald-500 to-teal-500",
    dot: "bg-emerald-400",
    points: [
      "Developed and maintained cross-platform mobile applications using React Native / Expo, delivering seamless user experiences on iOS and Android.",
      "Leveraged EAS Build/Submit for streamlined CI/CD, deploying apps to Google Play Store and Apple App Store.",
    ],
  },
  {
    title: "Cubicus.io",
    date: "July 2023 — July 2024",
    position: "Full Stack Developer",
    color: "from-indigo-500 to-purple-500",
    dot: "bg-indigo-400",
    points: [
      "Built a Next.js dashboard with secure backend API integration, implementing SSR for real-time financial data visualization.",
      "Implemented API rate limiting, JWT authentication, and automated CI/CD pipelines, reducing deployment time by 70%.",
    ],
  },
];

const ExperienceHome = () => {
  return (
    <div className="relative overflow-hidden bg-[#0a1114] px-8 py-24 text-white lg:px-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <SectionHeading
        index="03"
        kicker="Where I've worked"
        title="My"
        accent="Experience"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* glowing spine */}
        <motion.div
          className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-transparent via-violet-500/50 to-transparent lg:left-1/2"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          style={{ transformOrigin: "top" }}
        />

        {experiences.map((experience, index) => {
          const isLeft = index % 2 === 0;
          return (
            <Reveal
              key={index}
              x={isLeft ? -40 : 40}
              y={0}
              delay={0.1}
              className={cn(
                "relative pb-14 pl-12 lg:w-1/2 lg:pl-0",
                isLeft ? "lg:pr-14" : "lg:ml-auto lg:pl-14"
              )}
            >
              {/* timeline node */}
              <span
                className={cn(
                  "absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full ring-4 ring-white/10",
                  experience.dot,
                  isLeft
                    ? "lg:left-auto lg:right-0 lg:translate-x-1/2"
                    : "lg:left-0"
                )}
              >
                <span
                  className={cn(
                    "absolute inset-0 animate-ping rounded-full opacity-40",
                    experience.dot
                  )}
                />
              </span>

              <motion.div
                className="group relative"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${experience.color} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-15`}
                />

                <div className="relative rounded-2xl border border-gray-800 bg-gray-900/50 p-7 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                  <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs tracking-wider text-cyan-300/90">
                    {experience.date}
                  </p>

                  <h2 className="font-display text-2xl font-bold text-white lg:text-3xl">
                    {experience.title}
                  </h2>
                  <h3
                    className={`mt-1 bg-gradient-to-r ${experience.color} bg-clip-text font-medium text-transparent`}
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

      {/* decorative glows */}
      <div className="pointer-events-none absolute right-20 top-20 h-64 w-64 animate-pulse rounded-full bg-purple-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-20 h-48 w-48 animate-pulse rounded-full bg-cyan-500/10 blur-3xl delay-1000" />
    </div>
  );
};

export default ExperienceHome;
