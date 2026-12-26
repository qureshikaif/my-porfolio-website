"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ExternalLink,
  Calendar,
  Building,
  Code,
  Lightbulb,
} from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import SF_Business from "@/../public/thumbnails/sf-business-solutions.png";
import Nosh_NFT from "@/../public/thumbnails/nosh-nft.png";
import CarvaanSmartMatching from "@/../public/screenshots/carvaan/smart-matching.jpg";
import CarvaanLiveTracking from "@/../public/screenshots/carvaan/live-tracking.jpg";
import CarvaanSchedule from "@/../public/screenshots/carvaan/schedule.jpg";
import CarvaanDriveAndEarn from "@/../public/screenshots/carvaan/drive-and-earn.jpg";
import CarvaanGroupChat from "@/../public/screenshots/carvaan/group-chat.jpg";
import CarvaanTrustedCommunity from "@/../public/screenshots/carvaan/trusted-community.jpg";
import CarvaanLandingHome from "@/../public/screenshots/carvaan-landing/home.jpg";
import CarvaanLandingFeatures from "@/../public/screenshots/carvaan-landing/features.jpg";
import CarvaanLandingGroupChat from "@/../public/screenshots/carvaan-landing/group-chat.jpg";
import CarvaanLandingHowItWorks from "@/../public/screenshots/carvaan-landing/how-it-works.jpg";
import BeamPlanYourWeek from "@/../public/screenshots/beam-fitness/plan-your-week.jpg";
import BeamStartClass from "@/../public/screenshots/beam-fitness/start-class.jpg";
import BeamClassLibrary from "@/../public/screenshots/beam-fitness/class-library.jpg";
import BeamExerciseLibrary from "@/../public/screenshots/beam-fitness/exercise-library.jpg";
import BeamOnboarding from "@/../public/screenshots/beam-fitness/onboarding.jpg";
import MuzzGenFeed from "@/../public/screenshots/muzzgen/feed.jpg";
import MuzzGenDashboard from "@/../public/screenshots/muzzgen/dashboard.jpg";
import MuzzGenHijriCalendar from "@/../public/screenshots/muzzgen/hijri-calendar.jpg";
import MuzzGenMyPosts from "@/../public/screenshots/muzzgen/my-posts.jpg";
import MuzzGenLogin from "@/../public/screenshots/muzzgen/login.jpg";
import CarvaanAdminDashboard from "@/../public/screenshots/carvaan-admin/dashboard.jpg";
import CarvaanAdminAnalytics from "@/../public/screenshots/carvaan-admin/analytics.jpg";
import CarvaanAdminUsers from "@/../public/screenshots/carvaan-admin/users.jpg";
import CarvaanAdminRides from "@/../public/screenshots/carvaan-admin/rides.jpg";
import CarvaanAdminDriverApprovals from "@/../public/screenshots/carvaan-admin/driver-approvals.jpg";
import ScriptMatix from "@/../public/thumbnails/script-matix.png";
import TechNTech from "@/../public/thumbnails/tech-n-tech.png";
import PixpelApp from "@/../public/thumbnails/pxipel-app.jpeg";
import ADHD_Coach_App from "@/../public/thumbnails/adhd-coach-app.jpeg";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "sf-business",
    banner: SF_Business,
    title: "SF Business Solutions",
    type: "web",
    techStack: [
      "Next.js",
      "App Router",
      "Shadcn UI",
      "TypeScript",
      "Tailwind CSS",
    ],
    description:
      "A website for a consultancy offering taxation, finance, and accounting services, built with Next.js 14 (App Router) and Shadcn UI.",
    fullDescription:
      "SF Business Solutions represents a modern approach to business website development, utilizing the latest Next.js App Router architecture for optimal performance and user experience. The project showcases advanced component design using Shadcn UI library, creating a professional and engaging online presence for business services.",
    link: "https://sfbusinesssolutions.com",
    images: [SF_Business, SF_Business, SF_Business, SF_Business, SF_Business],
    startDate: "February 2024",
    endDate: "June 2024",
    organization: "SF Business Solutions",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Implementing Next.js App Router architecture",
      "Creating responsive business-focused design",
      "Integrating modern UI component library",
      "Optimizing for business conversion metrics",
    ],
    features: [
      "Modern Next.js App Router implementation",
      "Responsive business-focused design",
      "Shadcn UI component integration",
      "SEO optimization",
      "Performance-optimized architecture",
    ],
  },
  {
    id: "nosh-nft",
    banner: Nosh_NFT,
    title: "Nosh NFT Marketplace",
    type: "web",
    techStack: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Solidity", "AWS EC2", "AWS RDS"],
    description:
      "An NFT marketplace for buying and selling NFTs, with a Next.js front end, a Node.js and Express back end, a PostgreSQL database, and a Solidity smart contract. Hosted on AWS EC2 and RDS.",
    fullDescription:
      "An NFT marketplace for buying and selling NFTs, with a Next.js front end, a Node.js and Express back end, a PostgreSQL database, and a Solidity smart contract. Hosted on AWS EC2 and RDS.",
    link: "https://noshnft.vercel.app",
    images: [Nosh_NFT],
    startDate: "August 2023",
    endDate: "October 2023",
    organization: "Cubicus.io",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Writing the smart contract for buying and selling NFTs in Solidity",
      "Deploying the back end on AWS EC2 with a managed RDS database",
    ],
    features: [
      "NFT buying and selling",
      "Next.js App Router front end",
      "Node.js and Express back end",
      "PostgreSQL database on AWS RDS",
    ],
  },
  {
    id: "script-matix",
    banner: ScriptMatix,
    title: "ScriptMatix - Film NFT Platform",
    type: "web",
    techStack: ["React", "Next.js", "Blockchain", "NFT", "Solidity", "IPFS"],
    description:
      "ScriptMatix is an advanced NFT marketplace, specifically designed for the trading of film and movie clip NFTs. The platform leverages a state-of-the-art tech stack to ensure a smooth and secure trading experience.",
    fullDescription:
      "ScriptMatix represents a specialized approach to NFT trading, focusing exclusively on film and movie clip NFTs. The platform bridges the gap between traditional entertainment industry and blockchain technology, providing creators and collectors with a dedicated space for cinematic digital assets.",
    link: "https://nft-marketplace-exl5.vercel.app",
    images: [ScriptMatix, ScriptMatix, ScriptMatix, ScriptMatix, ScriptMatix],
    startDate: "July 2021",
    endDate: "February 2022",
    organization: "ScriptMatix Inc.",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Handling large video file NFTs",
      "Implementing IPFS for decentralized storage",
      "Creating film-specific metadata standards",
      "Ensuring copyright compliance",
    ],
    features: [
      "Film-specific NFT marketplace",
      "IPFS integration for media storage",
      "Advanced video preview system",
      "Creator verification system",
      "Royalty distribution mechanism",
    ],
  },
  {
    id: "tech-n-tech",
    banner: TechNTech,
    title: "TechNTech - Laptop Store",
    type: "web",
    techStack: ["HTML5", "CSS3", "Flexbox", "Netlify"],
    description:
      "The front end of an online store for laptops and computer accessories, built with HTML5 and CSS3, using Flexbox layouts and hover animations.",
    fullDescription:
      "The front end of an online store for laptops and computer accessories, built with HTML5 and CSS3, using Flexbox layouts and hover animations. This is a front-end project only, with no back end.",
    link: "https://techntech.netlify.app",
    images: [TechNTech],
    startDate: "December 2022",
    endDate: "September 2023",
    organization: "Personal Project",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Building page layouts with CSS Flexbox",
      "Making the interface interactive with CSS alone",
    ],
    features: [
      "Home, About, Contact, and Products pages",
      "Top-selling brands section",
      "CSS hover animations",
    ],
  },
  {
    id: "pixpel-app",
    banner: PixpelApp,
    title: "Pixpel Mobile App",
    type: "mobile",
    techStack: ["React Native", "Blockchain", "Web3", "Redux", "Firebase"],
    description:
      "The Pixpel mobile app brings the full Web3 gaming experience to your fingertips. Built with React Native, it provides seamless access to blockchain-based games, cryptocurrency rewards, and decentralized gaming features.",
    fullDescription:
      "The Pixpel mobile app extends the Web3 gaming platform to mobile devices, ensuring players can access their favorite blockchain games anywhere, anytime. The app maintains all the security and functionality of the web platform while providing a native mobile experience optimized for touch interactions and mobile gaming.",
    link: "https://pixpel.io",
    images: [PixpelApp, PixpelApp, PixpelApp, PixpelApp, PixpelApp],
    startDate: "January 2024",
    endDate: "June 2024",
    organization: "Pixpel Inc.",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Implementing blockchain functionality on mobile",
      "Ensuring cross-platform compatibility",
      "Optimizing for mobile gaming performance",
      "Maintaining security across mobile platforms",
    ],
    features: [
      "Native mobile gaming experience",
      "Blockchain wallet integration",
      "Push notifications for game events",
      "Offline game caching",
      "Cross-platform synchronization",
    ],
  },
  {
    id: "adhd-coach-app",
    banner: ADHD_Coach_App,
    title: "ADHD Coach Mobile App",
    type: "mobile",
    techStack: ["React Native", "Node.js", "MongoDB", "Redux", "Firebase"],
    description:
      "ADHD Coach is a comprehensive mobile application designed to help individuals with ADHD manage their daily tasks, routines, and goals. The app features personalized coaching, habit tracking, and productivity tools.",
    fullDescription:
      "ADHD Coach represents a compassionate approach to ADHD management, providing individuals with the tools and support they need to thrive. The app combines evidence-based therapeutic techniques with modern technology to create a personalized coaching experience that adapts to each user's unique needs and challenges.",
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
    challenges: [
      "Creating accessible and inclusive UX design",
      "Implementing evidence-based therapeutic features",
      "Ensuring data privacy and security",
      "Developing adaptive coaching algorithms",
    ],
    features: [
      "Personalized coaching system",
      "Habit tracking and analytics",
      "Medication reminder system",
      "Goal setting and progress tracking",
      "Therapeutic exercise integration",
    ],
  },
  {
    id: "carvaan-landing",
    banner: CarvaanLandingHome,
    title: "Carvaan",
    type: "web",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Resend",
      "Vercel",
    ],
    description:
      "The landing page for Carvaan, a student carpooling app. Presents the app's features and screenshots, answers common questions, and collects waitlist sign-ups.",
    fullDescription:
      "The landing page for Carvaan, a student carpooling app. Presents the app's features and screenshots, answers common questions, and collects waitlist sign-ups.",
    link: "https://carvaan-three.vercel.app",
    images: [
      CarvaanLandingHome,
      CarvaanLandingFeatures,
      CarvaanLandingGroupChat,
      CarvaanLandingHowItWorks,
    ],
    startDate: "April 2026",
    endDate: "May 2026",
    organization: "Bahria University",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Explaining a multi-part app on a single page",
      "Keeping the page readable alongside scroll animations",
    ],
    features: [
      "Feature sections with real app screenshots",
      "Four-step guide to how the app works",
      "Waitlist sign-up",
      "FAQ section",
    ],
  },
  {
    id: "carvaan-admin",
    banner: CarvaanAdminDashboard,
    title: "Carvaan Admin",
    type: "web",
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Table",
      "Recharts",
      "Supabase",
    ],
    description:
      "The admin panel for Carvaan, a student carpooling app. Admins review driver and student verifications, manage users, vehicles, and rides, and track platform activity.",
    fullDescription:
      "The admin panel for Carvaan, a student carpooling app. Admins review driver and student verifications, manage users, vehicles, and rides, and track platform activity. The screenshots below use sample data.",
    link: "https://carvaan-admin.vercel.app",
    images: [
      CarvaanAdminDashboard,
      CarvaanAdminAnalytics,
      CarvaanAdminUsers,
      CarvaanAdminRides,
      CarvaanAdminDriverApprovals,
    ],
    startDate: "September 2025",
    endDate: "May 2026",
    organization: "Bahria University (Final Year Project)",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Bringing driver, vehicle, and student reviews into clear approval queues",
      "Showing live platform activity alongside historical charts",
    ],
    features: [
      "Dashboard with ride and user analytics",
      "Driver, vehicle, and student verification queues",
      "User management",
      "Ride and schedule monitoring",
      "Announcements",
      "Support requests and app reviews",
    ],
  },
  {
    id: "carvaan",
    banner: CarvaanSmartMatching,
    title: "Carvaan",
    type: "mobile",
    techStack: [
      "React Native",
      "Expo",
      "Express.js",
      "Supabase",
      "FastAPI",
      "Scikit-Learn",
      "EasyOCR",
      "Docker",
    ],
    description:
      "A smart carpooling platform for university students, built as a final year project. Matches riders with DBSCAN clustering, with student verification, live GPS tracking, group chat, and automatic fare splitting.",
    fullDescription:
      "A smart carpooling platform for university students, built as a final year project. Matches riders with DBSCAN clustering, with student verification, live GPS tracking, group chat, and automatic fare splitting. Built with Junaid Arif Farooqui at Bahria University.",
    link: "https://carvaan-three.vercel.app",
    images: [
      CarvaanSmartMatching,
      CarvaanLiveTracking,
      CarvaanSchedule,
      CarvaanDriveAndEarn,
      CarvaanGroupChat,
      CarvaanTrustedCommunity,
    ],
    startDate: "September 2025",
    endDate: "May 2026",
    organization: "Bahria University (Final Year Project)",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Grouping riders by route, timing, and preferences with DBSCAN clustering",
      "Verifying students from their university ID cards with OCR",
      "Keeping live ride locations in sync between drivers and passengers",
    ],
    features: [
      "Ride matching by route, schedule, and preferences",
      "Student verification",
      "Live GPS tracking",
      "Group chat for every ride",
      "Recurring ride schedules",
      "Automatic fare splitting",
    ],
  },
  {
    id: "beam-fitness",
    banner: BeamPlanYourWeek,
    title: "Beam Fitness",
    type: "mobile",
    techStack: [
      "React Native",
      "Expo",
      "Expo Router",
      "TanStack Query",
      "React Hook Form",
      "Zod",
    ],
    description:
      "A fitness platform where instructors build personalized workout classes from an exercise library, with premium content through subscriptions. Published on both Google Play and the Apple App Store.",
    fullDescription:
      "A fitness platform where instructors build personalized workout classes from an exercise library, with premium content through subscriptions. Published on both Google Play and the Apple App Store.",
    link: "https://play.google.com/store/apps/details?id=com.beamfitness.app",
    images: [
      BeamPlanYourWeek,
      BeamStartClass,
      BeamClassLibrary,
      BeamExerciseLibrary,
      BeamOnboarding,
    ],
    startDate: "November 2024",
    endDate: "Present",
    organization: "Zenithflow Tech",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Building one codebase that works well on both iOS and Android",
      "Caching and syncing server data with TanStack Query",
    ],
    features: [
      "Class creation and customization",
      "Searchable exercise library",
      "Ready-made class templates",
      "Class scheduling",
      "Subscriptions with a free trial",
      "Profile management",
    ],
  },
  {
    id: "muzzgen",
    banner: MuzzGenFeed,
    title: "MuzzGen",
    type: "mobile",
    techStack: [
      "React Native",
      "Expo",
      "Expo Router",
      "EAS",
      "Unistyles",
      "TanStack Query",
      "React Hook Form",
      "Zod",
    ],
    description:
      "A faith-centered social networking app for Muslim youth, with an AI-powered Islamic assistant, location-based prayer reminders, a Hijri calendar, and real-time notifications.",
    fullDescription:
      "A faith-centered social networking app for Muslim youth, with an AI-powered Islamic assistant, location-based prayer reminders, a Hijri calendar, and real-time notifications.",
    link: "https://play.google.com/store/apps/details?id=com.MuzzGen&hl=en",
    images: [
      MuzzGenFeed,
      MuzzGenDashboard,
      MuzzGenHijriCalendar,
      MuzzGenMyPosts,
      MuzzGenLogin,
    ],
    startDate: "January 2025",
    endDate: "March 2025",
    organization: "Zenithflow Tech",
    color: "from-blue-500 to-blue-600",
    challenges: [
      "Building a maintainable design system with React Native Unistyles",
      "Handling API requests through a custom Axios client with interceptors",
    ],
    features: [
      "Photo, video, and text posts",
      "AI-powered Islamic assistant",
      "Salah tracking and prayer reminders",
      "Hijri calendar with events",
      "Personalized content feed",
      "Real-time notifications",
    ],
  },
];

const Project = () => {
  const pathname = usePathname();
  const projectId = pathname.split("/").pop();
  const sectionRef = useRef<HTMLDivElement>(null);

  const projectData = projects.find((project) => project.id === projectId);

  // Older entries repeat the banner, so only distinct images count as a gallery.
  const gallery = projectData ? Array.from(new Set(projectData.images)) : [];
  const linkLabel = projectData?.link.includes("github.com")
    ? "View Code"
    : projectData?.link.includes("play.google.com")
    ? "View on Google Play"
    : "Visit Site";

  useEffect(() => {
    if (!projectData) return;

    const ctx = gsap.context(() => {
      // Animate hero section
      gsap.fromTo(
        ".hero-content",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.2,
        }
      );

      // Animate feature cards
      gsap.fromTo(
        ".feature-card",
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".features-section",
            start: "top 70%",
            end: "bottom 30%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Animate tech stack items
      gsap.fromTo(
        ".tech-item",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.7)",
          stagger: 0.05,
          scrollTrigger: {
            trigger: ".tech-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [projectData]);

  if (!projectData) {
    return (
      <div className="min-h-screen bg-[#0e191e] flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link
            href="/"
            className="text-blue-400 hover:text-blue-300 transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={sectionRef}
      className="min-h-screen bg-[#0e191e] text-white overflow-hidden"
    >
      {/* Hero Section */}
      <div className="relative">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div
            className={`absolute inset-0 bg-gradient-to-r ${projectData.color} opacity-10`}
          />
          <div className="absolute inset-0 bg-[#0e191e]/80" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 px-5 sm:px-8 lg:px-24 pb-10 lg:pb-20 pt-32">
          {/* Back Button */}
          <motion.div
            className="hero-content mb-8 max-lg:![transform:none]"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
            >
              <ArrowLeft className="size-5 group-hover:-translate-x-1 transition-transform" />
              Back to Portfolio
            </Link>
          </motion.div>

          {/* Project Title */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-3 h-3 rounded-full bg-gradient-to-r ${projectData.color}`}
                  />
                  <span className="text-sm font-medium text-gray-400 uppercase tracking-wide">
                    {projectData.type === "mobile"
                      ? "Mobile Application"
                      : "Web Application"}
                  </span>
                </div>
                <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                  <span className="text-white">
                    {projectData.title}
                  </span>
                </h1>
                <p className="text-lg text-gray-300 leading-relaxed">
                  {projectData.fullDescription}
                </p>
              </motion.div>

              {/* Project Meta */}
              <motion.div
                className="hero-content grid sm:grid-cols-2 gap-4 sm:gap-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="flex items-center gap-3">
                  <Calendar className="size-5 max-lg:shrink-0 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-400">Duration</p>
                    <p className="font-medium">
                      {projectData.startDate} - {projectData.endDate}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building className="size-5 max-lg:shrink-0 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-400">Organization</p>
                    <p className="font-medium">{projectData.organization}</p>
                  </div>
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                className="hero-content flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                {projectData.link && (
                <Link
                  href={projectData.link}
                  target="_blank"
                  className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${projectData.color} text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300`}
                >
                  <ExternalLink className="size-4" />
                  {linkLabel}
                </Link>
                )}
                {gallery.length > 1 && (
                  <a href="#screenshots" className="px-6 py-3 border border-gray-600 text-gray-300 font-medium rounded-lg hover:border-gray-500 hover:text-white transition-all duration-300">
                    View Images
                  </a>
                )}
              </motion.div>
            </div>

            {/* Project Image */}
            <motion.div
              className="hero-content max-lg:![transform:none]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative group">                <div className="relative bg-gray-900/50 backdrop-blur-sm rounded-2xl p-4 sm:p-8 border border-gray-800 group-hover:border-gray-700 transition-all duration-300">
                  <Image
                    src={projectData.banner}
                    alt={projectData.title}
                    width={projectData.type === "mobile" ? 300 : 600}
                    height={projectData.type === "mobile" ? 600 : 400}
                    className={`w-full rounded-xl ${
                      projectData.type === "mobile"
                        ? "aspect-[3/4] object-cover object-top"
                        : "aspect-video object-cover"
                    }`}
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Screenshots Section */}
      {gallery.length > 1 && (
        <div id="screenshots" className="scroll-mt-24 px-5 sm:px-8 lg:px-24 py-10 lg:py-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 lg:mb-12">
              <h2 className="text-3xl font-bold mb-4">Screenshots</h2>
            </div>
            <div
              className={
                projectData.type === "mobile"
                  ? "grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto"
                  : "grid md:grid-cols-2 gap-6"
              }
            >
              {gallery.map((image, index) => (
                <Image
                  key={image.src}
                  src={image}
                  alt={`${projectData.title} screenshot ${index + 1}`}
                  sizes={
                    projectData.type === "mobile"
                      ? "(min-width: 768px) 280px, 50vw"
                      : "(min-width: 768px) 560px, 100vw"
                  }
                  className="h-auto w-full rounded-xl border border-gray-800"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tech Stack Section */}
      <div className="tech-section px-5 sm:px-8 lg:px-24 py-10 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-8 lg:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-white">
                Technology Stack
              </span>
            </h2>
            <p className="text-gray-400">
              Technologies and tools used in this project
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {projectData.techStack.map((tech, index) => (
              <motion.div
                key={index}
                className="tech-item group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-4 text-center group-hover:border-gray-700 transition-all duration-300">
                  <Code className="size-6 mx-auto mb-2 text-gray-400 group-hover:text-white transition-colors" />
                  <p className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                    {tech}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="features-section px-5 sm:px-8 lg:px-24 py-10 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-8 lg:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-white">
                Key Features
              </span>
            </h2>
            <p className="text-gray-400">What makes this project special</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {projectData.features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 group-hover:border-gray-700 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${projectData.color} mt-2 flex-shrink-0`}
                    />
                    <p className="text-gray-300 group-hover:text-white transition-colors">
                      {feature}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Challenges Section */}
      <div className="px-5 sm:px-8 lg:px-24 py-10 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-8 lg:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">
              <span className="text-white">
                Challenges & Solutions
              </span>
            </h2>
            <p className="text-gray-400">
              Key challenges faced and how they were overcome
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {projectData.challenges.map((challenge, index) => (
              <motion.div
                key={index}
                className="feature-card group"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 group-hover:border-gray-700 transition-all duration-300">
                  <div className="flex items-start gap-3">
                    <Lightbulb className="size-5 text-blue-400 mt-1 flex-shrink-0" />
                    <p className="text-gray-300 group-hover:text-white transition-colors">
                      {challenge}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="px-5 sm:px-8 lg:px-24 py-10 lg:py-16">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-6">
              <span className="text-white">
                Interested in this project?
              </span>
            </h2>
            <p className="text-gray-400 mb-8">
              {projectData.link
                ? "Feel free to explore the live version or reach out for more details about the development process."
                : "Feel free to reach out for more details about the development process."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {projectData.link && (
              <Link
                href={projectData.link}
                target="_blank"
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r ${projectData.color} text-white font-medium rounded-lg hover:shadow-lg transition-all duration-300`}
              >
                <ExternalLink className="size-5" />
                {linkLabel}
              </Link>
              )}
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-gray-600 text-gray-300 font-medium rounded-lg hover:border-gray-500 hover:text-white transition-all duration-300"
              >
                <ArrowLeft className="size-5" />
                Back to Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default Project;
