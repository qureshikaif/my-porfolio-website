"use client";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";

const skillsData = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "Java", "Kotlin", "PHP"],
  },
  {
    category: "Web Development",
    skills: ["Next.js", "React.js", "Node.js", "Express.js", "REST APIs", "Tailwind CSS", "Shadcn UI", "Framer Motion"],
  },
  {
    category: "Mobile Development",
    skills: ["React Native", "Expo", "Expo Router", "EAS", "TanStack Query", "React Hook Form", "Unistyles", "Android Studio"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase", "Convex"],
  },
  {
    category: "Testing, Cloud & DevOps",
    skills: ["Jest", "SonarQube", "Docker", "AWS (EC2, RDS, S3)", "CI/CD", "Git", "Vercel"],
  },
  {
    category: "AI & Data",
    skills: ["Claude", "Mastra", "v0", "Scikit-Learn", "EasyOCR"],
  },
];

const Chip = ({ label }: { label: string }) => (
  <span className="whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-gray-300 backdrop-blur-sm transition-colors hover:border-cyan-400/50 hover:text-white">
    {label}
  </span>
);

const SkillsHome = () => {
  return (
    <div className="relative overflow-hidden bg-[#0e191e] px-5 py-16 sm:px-8 lg:py-24 text-white lg:px-20">
      <div className="bg-grid pointer-events-none absolute inset-0" />


      <SectionHeading
        title="Technical"
        accent="Skills"
      />

      <Reveal>
        <p className="mx-auto mb-10 max-w-3xl lg:mb-14 text-center text-lg leading-relaxed text-gray-300">
          The languages, frameworks, and tools I use for{" "}
          <span className="font-semibold text-white">frontend</span>,{" "}
          <span className="font-semibold text-white">backend</span>, and{" "}
          <span className="font-semibold text-white">mobile</span> development.
        </p>
      </Reveal>

      {/* Category cards with animated bars */}
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:gap-6 lg:mb-20 md:grid-cols-2 xl:grid-cols-3">
        {skillsData.map((category, categoryIndex) => (
          <Reveal key={category.category} delay={categoryIndex * 0.08} className="h-full">
            <div className="group relative h-full">
              <div className="relative h-full rounded-2xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                <div className="mb-5 flex items-center gap-3">
                  <h3 className="font-display text-lg font-bold text-white">
                    {category.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Chip key={skill} label={skill} />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

    </div>
  );
};

export default SkillsHome;
