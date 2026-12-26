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
    date: "2022 — 2026",
    image: BUKC,
    position: "BS Information Technology · CGPA 3.55 / 4.0",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Fazaia Degree College, Faisal",
    date: "2020 — 2022",
    image: Fazaia,
    position: "Intermediate in Computer Science · Grade A",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "The Educators School",
    date: "2009 — 2020",
    image: Educators,
    position: "Matriculation in Computer Science · Grade A",
    color: "from-blue-500 to-blue-600",
  },
];

const IndexNumber = ({ n }: { n: string }) => (
  <span
    className="text-stroke pointer-events-none absolute -top-3 right-3 select-none font-display text-6xl sm:-top-6 sm:right-4 sm:text-8xl font-extrabold lg:text-9xl"
    aria-hidden="true"
  >
    {n}
  </span>
);

const EducationHome = () => {
  const [featured, ...rest] = educations;

  return (
    <div className="relative overflow-hidden bg-[#0e191e] px-5 py-16 sm:px-8 lg:py-24 text-white lg:px-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <SectionHeading
        title="My"
        accent="Education"
      />

      <div className="mx-auto max-w-6xl">
        {/* Featured card — university */}
        <Reveal>
          <TiltCard className="group mb-8">
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600 sm:p-8 lg:p-12">
                <IndexNumber n="01" />


                <div className="relative flex flex-col items-center gap-6 lg:flex-row lg:gap-10">
                  {/* logo */}
                  <motion.div
                    className="relative h-32 w-32 sm:h-40 sm:w-40 flex-shrink-0 lg:h-52 lg:w-52"
                    whileHover={{ rotate: -4, scale: 1.06 }}
                    transition={{ duration: 0.3 }}
                  >                    <div className="relative flex h-full w-full items-center justify-center rounded-full border border-gray-700 bg-gray-800/50 p-8 backdrop-blur-sm">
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
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs tracking-wider text-cyan-300/90">
                        <GraduationCap className="size-3.5" />
                        {featured.date}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                      {featured.title}
                    </h2>
                    <h3
                      className={`mt-2 font-medium text-lg text-blue-400`}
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
              <TiltCard className="group h-full">
                <div className="relative h-full">
                  <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600 sm:p-8">
                    <IndexNumber n={`0${index + 2}`} />


                    <div className="relative mb-4 flex items-center gap-4 sm:mb-6 sm:gap-5">
                      <motion.div
                        className="relative h-16 w-16 sm:h-20 sm:w-20 flex-shrink-0"
                        whileHover={{ rotate: 6, scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                      >                        <div className="relative flex h-full w-full items-center justify-center rounded-full border border-gray-700 bg-gray-800/50 p-3 backdrop-blur-sm">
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
                        <span className="mb-2 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] tracking-wider text-cyan-300/90">
                          {education.date}
                        </span>
                        <h2 className="font-display text-xl font-bold leading-snug text-white">
                          {education.title}
                        </h2>
                      </div>
                    </div>

                    <h3
                      className={`font-medium text-blue-400`}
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

    </div>
  );
};

export default EducationHome;
