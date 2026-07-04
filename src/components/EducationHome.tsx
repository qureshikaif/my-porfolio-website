"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { TiltCard } from "./ui/tilt-card";
import BUKC from "@/../public/bukc.png";
import Educators from "@/../public/educators.png";
import Fazaia from "@/../public/fazaia.png";

const educations = [
  {
    title: "Bahria University, Karachi Campus",
    date: "2022 — Present",
    image: BUKC,
    position: "BS Information Technology",
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Fazaia Degree College, Faisal",
    date: "2020 — 2022",
    image: Fazaia,
    position: "Intermediate in Computer Science",
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "The Educators School",
    date: "2009 — 2020",
    image: Educators,
    position: "Matriculation in Computer Science",
    color: "from-purple-500 to-pink-600",
  },
];

const IndexNumber = ({ n }: { n: string }) => (
  <span
    className="text-stroke pointer-events-none absolute -top-6 right-4 select-none font-display text-8xl font-extrabold lg:text-9xl"
    aria-hidden="true"
  >
    {n}
  </span>
);

const EducationHome = () => {
  const [featured, ...rest] = educations;

  return (
    <div className="relative overflow-hidden bg-[#0e191e] px-8 py-24 text-white lg:px-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <SectionHeading
        index="06"
        kicker="Where I learned"
        title="My"
        accent="Education"
      />

      <div className="mx-auto max-w-6xl">
        {/* Featured card — university */}
        <Reveal>
          <TiltCard intensity={4} className="group mb-8">
            <div className="relative">
              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${featured.color} opacity-10 blur-2xl transition-opacity duration-500 group-hover:opacity-25`}
              />

              <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/50 p-8 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600 lg:p-12">
                <IndexNumber n="01" />

                {/* shine sweep */}
                <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

                <div className="relative flex flex-col items-center gap-10 lg:flex-row">
                  {/* logo */}
                  <motion.div
                    className="relative h-40 w-40 flex-shrink-0 lg:h-52 lg:w-52"
                    whileHover={{ rotate: -4, scale: 1.06 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${featured.color} opacity-25 blur-2xl`}
                    />
                    <div className="relative flex h-full w-full items-center justify-center rounded-full border border-gray-700 bg-gray-800/50 p-8 backdrop-blur-sm">
                      <Image
                        src={featured.image}
                        alt={`${featured.title} Logo`}
                        className="h-full w-full object-contain"
                        width={200}
                        height={200}
                      />
                    </div>
                  </motion.div>

                  {/* content */}
                  <div className="flex-1 text-center lg:text-left">
                    <div className="mb-4 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs tracking-wider text-cyan-300/90">
                        <GraduationCap className="size-3.5" />
                        {featured.date}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl font-bold text-white lg:text-4xl">
                      {featured.title}
                    </h2>
                    <h3
                      className={`mt-2 bg-gradient-to-r ${featured.color} bg-clip-text text-lg font-medium text-transparent`}
                    >
                      {featured.position}
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>

        {/* Companion cards */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {rest.map((education, index) => (
            <Reveal key={education.title} delay={index * 0.12}>
              <TiltCard intensity={7} className="group h-full">
                <div className="relative h-full">
                  <div
                    className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${education.color} opacity-5 blur-xl transition-opacity duration-500 group-hover:opacity-20`}
                  />

                  <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/50 p-8 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                    <IndexNumber n={`0${index + 2}`} />

                    <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

                    <div className="relative mb-6 flex items-center gap-5">
                      <motion.div
                        className="relative h-20 w-20 flex-shrink-0"
                        whileHover={{ rotate: 6, scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div
                          className={`absolute inset-0 rounded-full bg-gradient-to-r ${education.color} opacity-25 blur-xl`}
                        />
                        <div className="relative flex h-full w-full items-center justify-center rounded-full border border-gray-700 bg-gray-800/50 p-3 backdrop-blur-sm">
                          <Image
                            src={education.image}
                            alt={`${education.title} Logo`}
                            className="h-full w-full object-contain"
                            width={80}
                            height={80}
                          />
                        </div>
                      </motion.div>

                      <div>
                        <span className="mb-2 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-wider text-cyan-300/90">
                          {education.date}
                        </span>
                        <h2 className="font-display text-xl font-bold leading-snug text-white">
                          {education.title}
                        </h2>
                      </div>
                    </div>

                    <h3
                      className={`bg-gradient-to-r ${education.color} bg-clip-text font-medium text-transparent`}
                    >
                      {education.position}
                    </h3>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* decorative glows */}
      <div className="pointer-events-none absolute left-20 top-20 h-64 w-64 animate-pulse rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 right-20 h-48 w-48 animate-pulse rounded-full bg-blue-500/10 blur-3xl delay-1000" />
    </div>
  );
};

export default EducationHome;
