"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { Marquee } from "./ui/marquee";

const skillsData = [
  {
    category: "Frontend Development",
    accent: "from-violet-500 to-pink-500",
    skills: [
      { name: "React", level: 90, color: "from-blue-400 to-blue-600" },
      { name: "Next.js", level: 85, color: "from-gray-400 to-gray-600" },
      { name: "TypeScript", level: 80, color: "from-blue-500 to-blue-700" },
      { name: "JavaScript", level: 95, color: "from-yellow-400 to-yellow-600" },
      { name: "Tailwind CSS", level: 85, color: "from-teal-400 to-teal-600" },
      {
        name: "Framer Motion",
        level: 75,
        color: "from-purple-400 to-purple-600",
      },
    ],
  },
  {
    category: "Backend Development",
    accent: "from-emerald-500 to-cyan-500",
    skills: [
      { name: "Node.js", level: 80, color: "from-green-400 to-green-600" },
      { name: "Express.js", level: 75, color: "from-gray-400 to-gray-600" },
      { name: "MongoDB", level: 75, color: "from-green-500 to-green-700" },
      { name: "PostgreSQL", level: 70, color: "from-blue-400 to-blue-600" },
      { name: "REST APIs", level: 85, color: "from-purple-400 to-purple-600" },
      { name: "GraphQL", level: 65, color: "from-pink-400 to-pink-600" },
    ],
  },
  {
    category: "Mobile Development",
    accent: "from-blue-500 to-cyan-400",
    skills: [
      { name: "React Native", level: 85, color: "from-blue-400 to-cyan-400" },
      { name: "Expo", level: 80, color: "from-gray-400 to-gray-600" },
      { name: "Flutter", level: 70, color: "from-blue-500 to-blue-700" },
      {
        name: "Android Development",
        level: 65,
        color: "from-green-400 to-green-600",
      },
      {
        name: "iOS Development",
        level: 60,
        color: "from-gray-300 to-gray-500",
      },
    ],
  },
  {
    category: "Cloud & DevOps",
    accent: "from-orange-500 to-pink-500",
    skills: [
      { name: "Git", level: 90, color: "from-red-400 to-red-600" },
      { name: "Vercel", level: 85, color: "from-gray-400 to-gray-600" },
      { name: "Netlify", level: 80, color: "from-teal-400 to-teal-600" },
      { name: "GitHub Actions", level: 70, color: "from-gray-400 to-gray-600" },
      { name: "Docker", level: 65, color: "from-blue-400 to-blue-600" },
      { name: "AWS", level: 60, color: "from-orange-400 to-orange-600" },
    ],
  },
  {
    category: "Development Tools",
    accent: "from-yellow-500 to-red-500",
    skills: [
      { name: "VS Code", level: 95, color: "from-blue-400 to-blue-600" },
      { name: "Chrome DevTools", level: 90, color: "from-red-400 to-red-600" },
      { name: "Postman", level: 85, color: "from-orange-400 to-orange-600" },
      { name: "Vite", level: 75, color: "from-purple-400 to-purple-600" },
      { name: "Webpack", level: 60, color: "from-blue-500 to-blue-700" },
    ],
  },
];

const marqueeRowOne = [
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "Framer Motion",
  "GSAP",
  "Sass",
  "Material UI",
  "HTML5",
  "CSS3",
];

const marqueeRowTwo = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Firebase",
  "Supabase",
  "GraphQL",
  "React Native",
  "Expo",
  "Docker",
  "AWS",
  "Vercel",
];

const Chip = ({ label }: { label: string }) => (
  <span className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-5 py-2 font-mono text-sm text-gray-300 backdrop-blur-sm transition-colors hover:border-cyan-400/50 hover:text-white">
    {label}
  </span>
);

const SkillsHome = () => {
  return (
    <div className="relative overflow-hidden bg-[#0e191e] px-6 py-24 text-white lg:px-20">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      {/* background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-20 top-20 h-72 w-72 animate-pulse rounded-full bg-purple-500/15 blur-3xl" />
        <div className="absolute bottom-20 left-20 h-64 w-64 animate-pulse rounded-full bg-cyan-500/15 blur-3xl delay-1000" />
      </div>

      <SectionHeading
        index="04"
        kicker="What I work with"
        title="Technical"
        accent="Skills"
      />

      <Reveal>
        <p className="mx-auto mb-14 max-w-3xl text-center text-lg leading-relaxed text-gray-300">
          A comprehensive overview of my expertise across{" "}
          <span className="font-semibold text-white">frontend</span>,{" "}
          <span className="font-semibold text-white">backend</span>, and{" "}
          <span className="font-semibold text-white">mobile</span> development.
        </p>
      </Reveal>

      {/* Category cards with animated bars */}
      <div className="mx-auto mb-20 grid max-w-6xl grid-cols-1 items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillsData.map((category, categoryIndex) => (
          <Reveal key={category.category} delay={categoryIndex * 0.08}>
            <div className="group relative">
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${category.accent} opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-10`}
              />

              <div className="relative rounded-2xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${category.accent}`}
                  />
                  <h3 className="font-display text-lg font-bold text-white">
                    {category.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-200">
                          {skill.name}
                        </span>
                        <span className="font-mono text-xs text-gray-400">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-gray-800">
                        <motion.div
                          className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true, margin: "-40px" }}
                          transition={{
                            duration: 1.1,
                            delay: skillIndex * 0.07,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Infinite tech marquees */}
      <Reveal className="relative space-y-4">
        <Marquee duration={36}>
          {marqueeRowOne.map((label) => (
            <Chip key={label} label={label} />
          ))}
        </Marquee>
        <Marquee duration={42} reverse>
          {marqueeRowTwo.map((label) => (
            <Chip key={label} label={label} />
          ))}
        </Marquee>
      </Reveal>

      {/* footer stats */}
      <Reveal delay={0.15}>
        <div className="mt-16 flex flex-col items-center justify-center gap-8 text-gray-300 sm:flex-row">
          {[
            { icon: "🎯", label: "50+ Technologies" },
            { icon: "⚡", label: "3+ Years Experience" },
            { icon: "🚀", label: "Always Learning" },
          ].map((item) => (
            <motion.div
              key={item.label}
              className="flex items-center gap-3"
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-2xl">{item.icon}</span>
              <span>{item.label}</span>
            </motion.div>
          ))}
        </div>
      </Reveal>
    </div>
  );
};

export default SkillsHome;
