"use client";
import { motion } from "framer-motion";
import { Music, Terminal, Heart, MapPin, Zap, Brain, Rocket } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { TiltCard } from "./ui/tilt-card";
import { Counter } from "./ui/counter";

const funFacts = [
  {
    icon: Music,
    title: "Music Addict 🎵",
    description:
      "Can't go a day without music! My code flows better with beats.",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-500/20",
  },
  {
    icon: Terminal,
    title: "Clean Code Advocate 💻",
    description: "Powered by passion for elegant, maintainable, clean code.",
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-500/20",
  },
  {
    icon: Brain,
    title: "Problem Solver 🧠",
    description: "Love turning complex problems into elegant solutions.",
    color: "from-purple-500 to-indigo-500",
    bgColor: "bg-purple-500/20",
  },
  {
    icon: Rocket,
    title: "Innovation Hunter 🚀",
    description: "Always exploring new technologies and pushing boundaries.",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-500/20",
  },
];

const personalStats = [
  { label: "Years Coding", value: "3+", icon: "💻" },
  { label: "Projects Built", value: "20+", icon: "🚀" },
  { label: "Technologies Mastered", value: "15+", icon: "⚡" },
  { label: "Late-Night Commits", value: "∞", icon: "🌙" },
  { label: "Music Hours/Day", value: "8+", icon: "🎵" },
  { label: "GitHub Commits", value: "200+", icon: "📊" },
];

const AboutMeHome = () => {
  return (
    <div className="relative overflow-hidden bg-[#0a1114] px-8 py-24 text-white lg:px-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      <SectionHeading
        index="01"
        kicker="Behind the code"
        title="More About"
        accent="Me"
      />

      <Reveal>
        <p className="mx-auto mb-16 max-w-3xl text-center text-xl leading-relaxed text-gray-300">
          Beyond the code, {`I'm`} a{" "}
          <span className="font-semibold text-white">music enthusiast</span>{" "}
          from{" "}
          <span className="font-semibold text-white">Karachi, Pakistan</span>{" "}
          who believes that the best solutions come from{" "}
          <span className="text-gradient font-semibold">creativity</span> and{" "}
          <span className="text-gradient font-semibold">passion</span>! 🌟
        </p>
      </Reveal>

      {/* Fun Facts Grid */}
      <div className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {funFacts.map((fact, index) => (
          <Reveal key={index} delay={index * 0.1}>
            <TiltCard className="group h-full">
              <div className="relative h-full">
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${fact.color} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-15`}
                />

                <div className="relative h-full rounded-2xl border border-gray-800 bg-gray-900/50 p-6 text-center backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                  <div
                    className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${fact.bgColor} animate-float`}
                    style={{ animationDelay: `${index * 0.4}s` }}
                  >
                    <fact.icon className="size-8 text-white" />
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
      <Reveal className="mb-12 text-center">
        <h2 className="font-display text-3xl font-bold text-white">
          Quick Stats About Me
        </h2>
        <p className="mt-2 font-mono text-sm text-gray-400">
          numbers that define my journey
        </p>
      </Reveal>

      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
        {personalStats.map((stat, index) => (
          <Reveal key={index} delay={index * 0.06}>
            <motion.div
              className="group text-center"
              whileHover={{ scale: 1.08, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm transition-colors duration-300 group-hover:border-cyan-400/40">
                <div className="mb-2 text-3xl">{stat.icon}</div>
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
      <Reveal delay={0.1} className="mt-16 text-center">
        <div className="flex flex-col items-center justify-center gap-8 text-gray-300 sm:flex-row">
          {[
            { icon: MapPin, color: "text-green-400", label: "Karachi, Pakistan" },
            { icon: Heart, color: "text-red-400", label: "Open to collaborations" },
            { icon: Zap, color: "text-yellow-400", label: "Always learning" },
          ].map((item) => (
            <motion.div
              key={item.label}
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <item.icon className={`size-5 ${item.color}`} />
              <span>{item.label}</span>
            </motion.div>
          ))}
        </div>
      </Reveal>

      {/* Decorative elements */}
      <div className="pointer-events-none absolute right-20 top-20 h-64 w-64 animate-pulse rounded-full bg-pink-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-20 left-20 h-48 w-48 animate-pulse rounded-full bg-purple-500/10 blur-3xl delay-1000" />
    </div>
  );
};

export default AboutMeHome;
