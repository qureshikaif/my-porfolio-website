"use client";
import { motion } from "framer-motion";
import { Globe, MapPin, Mail, Server, Smartphone, Workflow } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { TiltCard } from "./ui/tilt-card";
import { Counter } from "./ui/counter";

const focusAreas = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Full-stack web applications and dashboards with Next.js, React, and Node.js.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description:
      "Cross-platform iOS and Android apps with React Native and Expo.",
  },
  {
    icon: Server,
    title: "APIs & Backend",
    description:
      "RESTful APIs, JWT authentication, rate limiting, and CI/CD pipelines.",
  },
  {
    icon: Workflow,
    title: "AI Automation",
    description:
      "Mastra workflows and Claude Code plugins that automate development work.",
  },
];

const personalStats = [
  { label: "Years of Experience", value: "3+" },
  { label: "Projects Built", value: "20+" },
  { label: "Companies Worked With", value: "4" },
];

const AboutMeHome = () => {
  return (
    <div className="relative overflow-hidden bg-[#0a1114] px-5 py-16 sm:px-8 lg:py-24 text-white lg:px-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <SectionHeading
        title="More About"
        accent="Me"
      />

      <Reveal>
        <p className="mx-auto mb-10 max-w-3xl text-center text-lg lg:mb-16 leading-relaxed lg:text-xl lg:leading-relaxed text-gray-300">
          I am a full stack developer based in{" "}
          <span className="font-semibold text-white">Karachi, Pakistan</span>,
          with a degree in Information Technology from Bahria University. I
          build web and mobile applications and take them from development to
          production.
        </p>
      </Reveal>

      {/* Focus areas */}
      <div className="mb-14 grid grid-cols-1 gap-4 sm:gap-6 lg:mb-20 md:grid-cols-2 lg:grid-cols-4">
        {focusAreas.map((fact, index) => (
          <Reveal key={index} delay={index * 0.1}>
            <TiltCard className="group h-full">
              <div className="relative h-full">
                <div className="relative h-full rounded-2xl border border-gray-800 bg-gray-900/50 p-6 text-center backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                  <div
                    className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-500/10"
                  >
                    <fact.icon className="size-7 text-blue-400" />
                  </div>

                  <h3 className="mb-3 font-display text-lg font-bold">
                    {fact.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-gray-400 transition-colors group-hover:text-gray-300">
                    {fact.description}
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* Personal Stats */}
      <Reveal className="mb-8 text-center lg:mb-12">
        <h2 className="font-display text-3xl font-bold text-white">
          At a Glance
        </h2>
      </Reveal>

      <div className="mx-auto grid max-w-3xl grid-cols-3 gap-3 sm:gap-6">
        {personalStats.map((stat, index) => (
          <Reveal key={index} delay={index * 0.06} className="h-full">
            <motion.div
              className="group h-full text-center"
              whileHover={{ scale: 1.08, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="h-full rounded-xl border border-gray-800 bg-gray-900/50 px-2 py-4 sm:p-6 backdrop-blur-sm transition-colors duration-300 group-hover:border-cyan-400/40">
                <Counter
                  value={stat.value}
                  className="font-display text-2xl font-bold text-white"
                />
                <div className="mt-1 text-xs font-medium text-gray-400">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      {/* Location & Contact Info */}
      <Reveal delay={0.1} className="mt-10 text-center lg:mt-16">
        <div className="flex flex-col items-center justify-center gap-4 text-gray-300 sm:gap-8 sm:flex-row">
          {[
            { icon: MapPin, label: "Karachi, Pakistan" },
            { icon: Mail, label: "Open to remote and hybrid roles" },
          ].map((item) => (
            <motion.div
              key={item.label}
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <item.icon className="size-5 text-blue-400" />
              <span>{item.label}</span>
            </motion.div>
          ))}
        </div>
      </Reveal>

    </div>
  );
};

export default AboutMeHome;
