"use client";
import { motion } from "framer-motion";
import { SectionHeading } from "./ui/section-heading";
import { Reveal } from "./ui/reveal";
import { ExternalLink } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import SF_Business from "@/../public/thumbnails/sf-business-solutions.png";
import Nosh_NFT from "@/../public/thumbnails/nosh-nft.png";
import ScriptMatix from "@/../public/thumbnails/script-matix.png";
import TechNTech from "@/../public/thumbnails/tech-n-tech.png";
import PixpelApp from "@/../public/thumbnails/pxipel-app.jpeg";
import ADHD_Coach_App from "@/../public/thumbnails/adhd-coach-app.jpeg";
import CarvaanSmartMatching from "@/../public/screenshots/carvaan/smart-matching.jpg";
import CarvaanLandingHome from "@/../public/screenshots/carvaan-landing/home.jpg";
import BeamPlanYourWeek from "@/../public/screenshots/beam-fitness/plan-your-week.jpg";
import MuzzGenFeed from "@/../public/screenshots/muzzgen/feed.jpg";
import CarvaanAdminDashboard from "@/../public/screenshots/carvaan-admin/dashboard.jpg";
import Launchieve from "@/../public/thumbnails/launchieve.jpg";
import KarachiDarbaar from "@/../public/thumbnails/karachi-darbaar.jpg";
import PakBritish from "@/../public/thumbnails/pakbritish.jpg";
import MHRM_Traders from "@/../public/thumbnails/mhrm-traders.jpg";
import Link from "next/link";

type CardProject = {
  id: string;
  title: string;
  techStack: string[];
  description: string;
  link?: string;
  color: string;
  banner?: StaticImageData;
  // Only projects with a full case study get a detail page.
  hasDetails?: boolean;
  images?: StaticImageData[];
  startDate?: string;
  endDate?: string;
  organization?: string;
};

const webprojects: CardProject[] = [
  {
    id: "pak-british",
    banner: PakBritish,
    title: "Pak British",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Turborepo"],
    description:
      "The website of an education and consultancy group founded in 1997. A Turborepo monorepo holds the main site and its division sites, with shared UI and brand packages and enquiry forms validated with Zod and sent through Resend.",
    link: "https://www.pakbritish.org",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "carvaan-landing",
    hasDetails: true,
    banner: CarvaanLandingHome,
    title: "Carvaan",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    description:
      "The landing page for Carvaan, a student carpooling app. Presents the app's features and screenshots, answers common questions, and collects waitlist sign-ups.",
    link: "https://carvaan-three.vercel.app",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "carvaan-admin",
    hasDetails: true,
    banner: CarvaanAdminDashboard,
    title: "Carvaan Admin",
    techStack: ["Next.js", "TypeScript", "TanStack Table", "Recharts"],
    description:
      "The admin panel for Carvaan, a student carpooling app. Admins review driver and student verifications, manage users, vehicles, and rides, and track platform activity.",
    link: "https://carvaan-admin.vercel.app",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "karachi-darbaar",
    banner: KarachiDarbaar,
    title: "Karachi Darbaar",
    techStack: ["Next.js", "React", "Tailwind CSS"],
    description:
      "A website for a halal restaurant in Spring, Texas, with a menu, top sellers, deals, customer reviews, and pick-up and Uber Eats ordering options.",
    link: "https://karachi-darbaar-ui.vercel.app",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "sf-business",
    hasDetails: true,
    banner: SF_Business,
    title: "SF Business Solutions",
    techStack: ["Next.js", "App Router", "Shadcn UI"],
    description:
      "A website for a consultancy offering taxation, finance, and accounting services, built with Next.js 14 (App Router) and Shadcn UI.",
    link: "https://sfbusinesssolutions.com",
    images: [SF_Business, SF_Business, SF_Business, SF_Business, SF_Business],
    startDate: "February 2024",
    endDate: "June 2024",
    organization: "SF Business Solutions",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "nosh-nft",
    hasDetails: true,
    banner: Nosh_NFT,
    title: "Nosh NFT",
    techStack: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Solidity", "AWS"],
    description:
      "An NFT marketplace for buying and selling NFTs, with a Next.js front end, a Node.js and Express back end, a PostgreSQL database, and a Solidity smart contract. Hosted on AWS EC2 and RDS.",
    link: "https://noshnft.vercel.app",
    startDate: "August 2023",
    endDate: "October 2023",
    organization: "Cubicus.io",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "script-matix",
    hasDetails: true,
    banner: ScriptMatix,
    title: "ScriptMatix",
    techStack: ["React", "Next.js", "Blockchain", "NFT"],
    description:
      "ScriptMatix is an advanced NFT marketplace, specifically designed for the trading of film and movie clip NFTs The platform leverages a state-of-the-art tech stack to ensure a smooth and secure trading experience, with a strong emphasis on performance, scalability, and security.",
    link: "https://nft-marketplace-exl5.vercel.app",
    images: [ScriptMatix, ScriptMatix, ScriptMatix, ScriptMatix, ScriptMatix],
    startDate: "July 2021",
    endDate: "February 2022",
    organization: "ScriptMatix Inc.",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "tech-n-tech",
    hasDetails: true,
    banner: TechNTech,
    title: "TechNTech",
    techStack: ["HTML5", "CSS3"],
    description:
      "The front end of an online store for laptops and computer accessories, built with HTML5 and CSS3, using Flexbox layouts and hover animations.",
    link: "https://techntech.netlify.app",
    startDate: "December 2022",
    endDate: "September 2023",
    organization: "Personal Project",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "launchieve",
    banner: Launchieve,
    title: "Launchieve",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion", "Calendly"],
    description:
      "A platform that helps founders turn AI-generated prototypes into production-ready products. Built with Next.js, Tailwind CSS, and Framer Motion animations, with Calendly appointment scheduling.",
    link: "https://launchieve.com",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "mhrm-traders",
    banner: MHRM_Traders,
    title: "MHRM Traders",
    techStack: ["Next.js", "Supabase", "Vercel"],
    description:
      "A business website built with Next.js and deployed on Vercel, backed by Supabase for data storage, with a custom admin dashboard to manage products and site content.",
    link: "https://mhrm-traders.vercel.app",
    color: "from-blue-500 to-blue-600",
  },
];

const mobileprojects: CardProject[] = [
  {
    id: "carvaan",
    hasDetails: true,
    banner: CarvaanSmartMatching,
    link: "https://carvaan-three.vercel.app",
    title: "Carvaan",
    techStack: ["Express.js", "Scikit-Learn", "EasyOCR", "Mapbox", "Docker"],
    description:
      "A smart carpooling platform for university students, built as a final year project. Matches riders with DBSCAN clustering, with student verification, live GPS tracking, group chat, and automatic fare splitting.",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "pixpel-app",
    hasDetails: true,
    banner: PixpelApp,
    title: "Pixpel.io - App",
    techStack: ["React Native", "Blockchain", "Web3"],
    description:
      "The Pixpel mobile app brings the full Web3 gaming experience to your fingertips. Built with React Native, it provides seamless access to blockchain-based games, cryptocurrency rewards, and decentralized gaming features. The app maintains the same security and functionality as the web platform while offering a native mobile experience.",
    link: "https://pixpel.io",
    images: [PixpelApp, PixpelApp, PixpelApp, PixpelApp, PixpelApp],
    startDate: "January 2024",
    endDate: "June 2024",
    organization: "Pixpel Inc.",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "adhd-coach-app",
    hasDetails: true,
    banner: ADHD_Coach_App,
    title: "ADHD Coach",
    techStack: ["React Native", "Node.js"],
    description:
      "ADHD Coach is a comprehensive mobile application designed to help individuals with ADHD manage their daily tasks, routines, and goals. The app features personalized coaching, habit tracking, medication reminders, and productivity tools. Built with React Native for cross-platform compatibility and a Node.js backend for robust data management.",
    link: "https://github.com/qureshikaif/adhd-coach-native",
    images: [
      ADHD_Coach_App,
      ADHD_Coach_App,
      ADHD_Coach_App,
      ADHD_Coach_App,
      ADHD_Coach_App,
    ],
    startDate: "February 2023",
    endDate: "August 2023",
    organization: "ADHD Coach Inc.",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "beam-fitness",
    hasDetails: true,
    banner: BeamPlanYourWeek,
    title: "Beam Fitness",
    techStack: ["React Native", "Expo", "TanStack Query"],
    description:
      "A fitness platform where instructors build personalized workout classes from an exercise library, with premium content through subscriptions. Published on both Google Play and the Apple App Store.",
    link: "https://play.google.com/store/apps/details?id=com.beamfitness.app",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "muzzgen",
    hasDetails: true,
    banner: MuzzGenFeed,
    title: "MuzzGen",
    techStack: ["React Native", "Expo", "Unistyles", "TanStack Query"],
    description:
      "A faith-centered social networking app for Muslim youth, with an AI-powered Islamic assistant, location-based prayer reminders, a Hijri calendar, and real-time notifications.",
    link: "https://play.google.com/store/apps/details?id=com.MuzzGen&hl=en",
    color: "from-blue-500 to-blue-600",
  },
];

const linkLabel = (link: string) => {
  if (link.includes("github.com")) return "View Code";
  if (link.includes("play.google.com")) return "View App";
  return "Visit Site";
};

// Branded placeholder for projects that have no screenshot yet.
const BannerFallback = ({
  title,
  className,
}: {
  title: string;
  className?: string;
}) => (
  <div
    className={`relative flex w-full items-center justify-center overflow-hidden bg-gray-800 ${className}`}
  >
    <span className="relative px-4 text-center font-display text-3xl font-bold tracking-tight text-white drop-shadow-lg">
      {title}
    </span>
  </div>
);

const SubHeading = ({ label }: { label: string }) => (
  <Reveal className="mb-8">
    <div className="flex items-center gap-4">
      <h2 className="font-display text-2xl font-bold text-white lg:text-3xl">
        {label}
      </h2>
      <span className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
    </div>
  </Reveal>
);

const ProjectsHome = () => {
  return (
    <div
      data-section="projects"
      className="bg-[#0e191e] px-5 py-16 sm:px-8 lg:py-24 lg:px-24 text-white overflow-hidden relative"
    >
      <SectionHeading
        title="Featured"
        accent="Projects"
      />

      {/* Web Apps Section */}
      <SubHeading label="Web Applications" />

      <div className="projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14 lg:gap-8 lg:mb-20">
        {webprojects.map((project, index) => (
          <Reveal key={project.id} delay={(index % 3) * 0.1} className="h-full">
          <motion.div
            className="project-card group h-full"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              {/* Project Card */}
              <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/50 text-white transition-colors duration-300 group-hover:border-gray-600">
                <div className="relative overflow-hidden">
                  {project.banner ? (
                    <Image
                      src={project.banner}
                      alt={project.title}
                      height="300"
                      width="400"
                      className="object-cover w-full h-48 group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <BannerFallback
                      title={project.title}
                      className="h-48 transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-5 lg:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-lg font-bold group-hover:text-white transition-all duration-300">
                      {project.title}
                    </h3>
                    <ExternalLink className="size-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <p className="text-sm text-gray-300 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.slice(0, 3).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-800 text-xs rounded-full text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-1 bg-gray-800 text-xs rounded-full text-gray-300">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {project.hasDetails && (
                      <Link
                        href={`/project/${project.id}`}
                        className="flex-1 bg-blue-600 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-blue-500 transition-all duration-300 text-center"
                      >
                        Learn More
                      </Link>
                    )}
                    {project.link && (
                      <Link
                        href={project.link}
                        target="_blank"
                        className="flex-1 bg-gray-800 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-gray-700 transition-all duration-300 text-center"
                      >
                        Visit Site
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          </Reveal>
        ))}
      </div>

      {/* Mobile Apps Section */}
      <SubHeading label="Mobile Applications" />

      <div className="mobile-projects-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {mobileprojects.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.1} className="h-full">
          <motion.div
            className="mobile-project-card group h-full"
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative">
              {/* Mobile Project Card */}
              <div className="overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/50 text-white transition-colors duration-300 group-hover:border-gray-600">
                <div className="relative overflow-hidden rounded-t-2xl">
                  {project.banner ? (
                    <Image
                      src={project.banner}
                      alt={project.title}
                      height="400"
                      width="300"
                      className="object-cover object-top w-full h-64 group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <BannerFallback
                      title={project.title}
                      className="h-64 transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-5 lg:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-lg font-bold group-hover:text-white transition-all duration-300">
                      {project.title}
                    </h3>
                    <ExternalLink className="size-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  <p className="text-sm text-gray-300 mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.slice(0, 2).map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-gray-800 text-xs rounded-full text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 2 && (
                      <span className="px-2 py-1 bg-gray-800 text-xs rounded-full text-gray-300">
                        +{project.techStack.length - 2}
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    {project.hasDetails && (
                      <Link
                        href={`/project/${project.id}`}
                        className="flex-1 bg-blue-600 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-blue-500 transition-all duration-300 text-center"
                      >
                        Learn More
                      </Link>
                    )}
                    {project.link && (
                      <Link
                        href={project.link}
                        target="_blank"
                        className="flex-1 bg-gray-800 text-white text-sm font-medium py-2 px-4 rounded-lg hover:bg-gray-700 transition-all duration-300 text-center"
                      >
                        {linkLabel(project.link)}
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          </Reveal>
        ))}
      </div>

    </div>
  );
};

export default ProjectsHome;
