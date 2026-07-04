"use client";
import { motion } from "framer-motion";
import { Github, Users, Star } from "lucide-react";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { TiltCard } from "./ui/tilt-card";
import { Counter } from "./ui/counter";
import type { GitHubData } from "@/lib/github";

// Static fallback shown only if the GitHub API is unreachable at build time
const FALLBACK: GitHubData = {
  followers: 10,
  publicRepos: 26,
  repos: [
    {
      name: "SF Business Solutions",
      description: "A modern business solution platform with React and Node.js",
      language: "TypeScript",
      stars: 0,
      url: "https://github.com/qureshikaif",
    },
    {
      name: "Arbitrage Trading Bot",
      description:
        "Automated crypto arbitrage trading bot with real-time analysis",
      language: "Python",
      stars: 0,
      url: "https://github.com/qureshikaif",
    },
    {
      name: "ADHD Coach App",
      description: "React Native app for ADHD coaching and task management",
      language: "TypeScript",
      stars: 0,
      url: "https://github.com/qureshikaif",
    },
    {
      name: "Nosh NFT Marketplace",
      description: "Decentralized NFT marketplace built on Ethereum",
      language: "Solidity",
      stars: 0,
      url: "https://github.com/qureshikaif",
    },
    {
      name: "Sudoku Solver",
      description: "AI-powered Sudoku solver using backtracking algorithm",
      language: "JavaScript",
      stars: 0,
      url: "https://github.com/qureshikaif",
    },
  ],
  languages: [
    { name: "TypeScript", percentage: 43 },
    { name: "Python", percentage: 15 },
    { name: "HTML", percentage: 14 },
    { name: "C++", percentage: 14 },
    { name: "Java", percentage: 14 },
  ],
};

const LANG_COLORS: Record<string, string> = {
  TypeScript: "from-blue-500 to-blue-700",
  JavaScript: "from-yellow-400 to-yellow-600",
  Python: "from-green-500 to-green-700",
  Solidity: "from-purple-500 to-purple-700",
  CSS: "from-pink-500 to-pink-700",
  HTML: "from-orange-400 to-orange-600",
  "Jupyter Notebook": "from-orange-500 to-red-600",
  Java: "from-red-400 to-red-600",
  Kotlin: "from-violet-400 to-violet-600",
  PHP: "from-indigo-400 to-indigo-600",
  "C++": "from-blue-400 to-indigo-600",
  Dart: "from-teal-400 to-teal-600",
};

const CARD_COLORS = [
  "from-blue-500 to-purple-600",
  "from-green-500 to-blue-600",
  "from-pink-500 to-rose-600",
  "from-orange-500 to-red-600",
  "from-yellow-500 to-orange-600",
  "from-cyan-500 to-blue-600",
];

const langColor = (language: string) =>
  LANG_COLORS[language] ?? "from-gray-400 to-gray-600";

const GitHubStatsHome = ({ data }: { data: GitHubData | null }) => {
  const github = data ?? FALLBACK;

  const stats = [
    {
      icon: Github,
      iconColor: "text-green-400",
      glow: "from-green-500 to-blue-500",
      value: `${github.publicRepos}`,
      label: "Repositories",
    },
    {
      icon: Users,
      iconColor: "text-blue-400",
      glow: "from-blue-500 to-purple-500",
      value: `${github.followers}`,
      label: "Followers",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-[#0a1114] px-8 py-24 text-white lg:px-24">
      <div className="bg-grid pointer-events-none absolute inset-0" />

      {/* background glows */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-20 top-20 h-80 w-80 animate-pulse rounded-full bg-green-500/10 blur-3xl" />
        <div className="absolute bottom-20 left-20 h-72 w-72 animate-pulse rounded-full bg-blue-500/10 blur-3xl delay-1000" />
      </div>

      <SectionHeading
        index="05"
        kicker="Open source · live from the API"
        title="GitHub"
        accent="Portfolio"
      />

      <Reveal>
        <p className="mx-auto mb-16 max-w-3xl text-center text-xl leading-relaxed text-gray-300">
          Showcasing my open-source contributions and coding journey on{" "}
          <span className="font-semibold text-white">GitHub</span> — these
          stats update automatically as I{" "}
          <span className="font-semibold text-white">build</span> and{" "}
          <span className="font-semibold text-white">ship</span>.
        </p>
      </Reveal>

      {/* GitHub Stats */}
      <div className="mb-20 flex flex-col items-center justify-center gap-8 sm:flex-row">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 0.12}>
            <TiltCard className="group w-56 text-center">
              <div className="relative">
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${stat.glow} opacity-15 blur-xl transition-opacity group-hover:opacity-30`}
                />
                <div className="relative rounded-2xl border border-gray-800 bg-gray-900/50 p-8 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                  <stat.icon
                    className={`mx-auto mb-4 h-14 w-14 ${stat.iconColor}`}
                  />
                  <Counter
                    value={stat.value}
                    className="font-display text-4xl font-bold text-white"
                  />
                  <div className="mt-1 text-gray-400">{stat.label}</div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>

      {/* Featured Repositories */}
      <Reveal className="mb-12 text-center">
        <h2 className="font-display text-3xl font-bold text-white">
          Featured Repositories
        </h2>
        <p className="mt-2 font-mono text-sm text-gray-400">
          freshly pulled from github — updated hourly
        </p>
      </Reveal>

      <div className="mb-20 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {github.repos.map((repo, index) => {
          const color = CARD_COLORS[index % CARD_COLORS.length];
          return (
            <Reveal
              key={repo.url + repo.name}
              delay={(index % 3) * 0.1}
              className="h-full"
            >
              <motion.a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full cursor-pointer"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-full">
                  <div
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${color} opacity-5 blur-xl transition-opacity group-hover:opacity-15`}
                  />

                  <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm transition-colors duration-300 group-hover:border-gray-600">
                    {/* shine sweep */}
                    <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                    <div className="mb-4 flex items-center justify-between">
                      <Github className="h-8 w-8 text-green-400" />
                      {repo.stars > 0 && (
                        <span className="flex items-center gap-1 font-mono text-xs text-yellow-400">
                          <Star className="h-3.5 w-3.5 fill-yellow-400" />
                          {repo.stars}
                        </span>
                      )}
                    </div>

                    <h3 className="mb-3 font-display text-xl font-bold text-white">
                      {repo.name}
                    </h3>

                    <p className="mb-4 flex-grow text-sm text-gray-400 transition-colors group-hover:text-gray-300">
                      {repo.description || "No description — code speaks for itself."}
                    </p>

                    <span
                      className={`self-start rounded-full bg-gradient-to-r ${langColor(
                        repo.language
                      )} px-3 py-1 font-mono text-xs font-medium text-white`}
                    >
                      {repo.language}
                    </span>
                  </div>
                </div>
              </motion.a>
            </Reveal>
          );
        })}
      </div>

      {/* Language Statistics */}
      <Reveal className="mx-auto max-w-4xl text-center">
        <h2 className="mb-8 font-display text-3xl font-bold text-white">
          Language Distribution
        </h2>

        <div className="space-y-5">
          {github.languages.map((lang, index) => (
            <div key={lang.name} className="flex items-center gap-4">
              <div className="w-32 text-right font-mono text-sm text-gray-300">
                {lang.name}
              </div>
              <div className="relative flex-1">
                <div className="h-5 overflow-hidden rounded-full border border-gray-700/50 bg-gray-800/60 backdrop-blur-sm">
                  <motion.div
                    className={`relative h-full overflow-hidden rounded-full bg-gradient-to-r ${langColor(
                      lang.name
                    )}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percentage}%` }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 1.2,
                      delay: index * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3,
                        ease: "linear",
                      }}
                    />
                  </motion.div>
                </div>
              </div>
              <div className="w-12 text-left font-mono text-sm font-bold text-white">
                {lang.percentage}%
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Call to Action */}
      <Reveal delay={0.1} className="relative z-10 mt-16 text-center">
        <motion.a
          href="https://github.com/qureshikaif"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-green-500 to-blue-500 px-10 py-5 text-lg font-bold text-white shadow-2xl transition-all duration-300"
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <Github className="h-6 w-6" />
          <span>View Full GitHub Profile</span>
          <motion.span
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </motion.a>

        <p className="mt-4 font-mono text-sm text-gray-400">
          🚀 explore my repositories, contributions, and coding journey
        </p>
      </Reveal>
    </div>
  );
};

export default GitHubStatsHome;
