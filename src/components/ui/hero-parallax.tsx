"use client";
import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import HeroGame from "@/components/HeroGame";

// Below Tailwind's `lg` the game sits above the cards, so they come into view
// later and are smaller. Read while scrolling, so it never affects hydration.
const isCompact = () => typeof window !== "undefined" && window.innerWidth < 1024;

export const HeroParallax = ({
  products,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string | StaticImageData;
  }[];
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, (v) => v * (isCompact() ? 500 : 1000)),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, (v) => v * (isCompact() ? -500 : -1000)),
    springConfig
  );
  // 0 while the cards are tilted, 1 once they have settled
  const settle = useTransform(scrollYProgress, (v) => {
    const progress = isCompact() ? (v - 0.25) / 0.3 : v / 0.2;
    return Math.min(1, Math.max(0, progress));
  });
  const rotateX = useSpring(
    useTransform(settle, [0, 1], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(settle, [0, 1], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(settle, [0, 1], [20, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(settle, (v) => -120 + v * (isCompact() ? 30 : 320)),
    springConfig
  );

  return (
    <div
      ref={ref}
      className="bg-[#0e191e] overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className="pt-44 lg:pb-40 lg:pt-20"
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-6 mb-6 lg:space-x-20 lg:space-x-reverse lg:mb-20">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
              eager
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row mb-6 space-x-6 lg:mb-20 lg:space-x-20">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-6 lg:space-x-20 lg:space-x-reverse">
          {thirdRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  const headerRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={headerRef}
      className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-5 pb-24 pt-32 sm:px-8 lg:px-4 lg:pb-12 text-white"
    >
      <HeroGame />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 lg:pr-[24rem]"
      >
        <motion.h1
          className="hero-text font-display text-4xl md:text-7xl font-extrabold leading-[1.02] relative mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block">Building reliable</span>
          <br />
          <motion.span
            className="text-gradient inline-block pb-2"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            web and mobile apps
          </motion.span>
        </motion.h1>

        <motion.div
          className="hero-text max-w-2xl mt-4 space-y-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-base text-gray-300 leading-relaxed">
            With 3+ years of professional experience as a{" "}
            <motion.span
              className="text-gray-200 font-semibold"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              full stack developer
            </motion.span>
            , I build reliable and scalable web and mobile apps with the MERN
            stack, Next.js, and React Native.
          </p>

          <p className="text-base text-gray-300 leading-relaxed">
            Whether it&apos;s building{" "}
            <motion.span
              className="text-gray-200 font-semibold"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              intuitive user interfaces
            </motion.span>{" "}
            or architecting{" "}
            <motion.span
              className="text-gray-200 font-semibold"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              robust backend systems
            </motion.span>
            , I ship features end-to-end, including production apps on the App Store and Google Play.
          </p>

        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="hero-text flex flex-col sm:flex-row gap-4 mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.button
            onClick={() => {
              const projectsSection =
                document.querySelector('[data-section="projects"]') ||
                document.querySelector("#projects") ||
                document.getElementsByTagName("main")[0]?.children[2]; // Projects is 3rd section
              if (projectsSection) {
                projectsSection.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }}
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 cursor-pointer relative z-20"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">View My Projects</span>

          </motion.button>

          <motion.button
            onClick={() => {
              const contactSection =
                document.querySelector('[data-section="contact"]') ||
                document.querySelector("#contact") ||
                document.getElementsByTagName("main")[0]?.lastElementChild; // Contact is last section
              if (contactSection) {
                contactSection.scrollIntoView({
                  behavior: "smooth",
                  block: "start",
                });
              }
            }}
            className="border border-gray-600 text-gray-300 px-8 py-4 rounded-lg font-semibold hover:border-gray-500 hover:text-white transition-all duration-300 cursor-pointer relative z-20 hover:bg-white/5"
            whileHover={{ scale: 1.05, borderColor: "#9CA3AF" }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10">Get In Touch</span>

          </motion.button>
        </motion.div>

      </motion.div>

      {/* scroll hint — pinned to the bottom center of the hero viewport */}
      <motion.div
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap text-gray-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-gray-600 p-1">
          <motion.div
            className="h-2 w-1 rounded-full bg-blue-400"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
        <span className="text-xs uppercase tracking-[0.3em]">
          scroll to explore
        </span>
      </motion.div>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
  eager = false,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string | StaticImageData;
  };
  translate: MotionValue<number>;
  eager?: boolean;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
        rotateY: 5,
        scale: 1.05,
      }}
      key={product.title}
      className="group/product h-[9.6rem] w-[18rem] sm:h-[13.8rem] sm:w-[26rem] lg:h-[18.6rem] lg:w-[35rem] relative flex-shrink-0"
    >
      <Link
        href={product.link}
        target="_blank"
        className="block group-hover/product:shadow-2xl h-full w-full"
      >
        {/* Main container with proper sizing */}
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          {/* Image - Base layer */}
          <Image
            src={product.thumbnail}
            height="600"
            width="600"
            priority={eager}
            className="object-cover object-center h-full w-full group-hover/product:scale-110 transition-transform duration-500"
            alt={product.title}
          />

          {/* Gradient overlay on hover - subtle */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-cyan-900/20 opacity-0 group-hover/product:opacity-100 transition-opacity duration-300" />

          {/* Dark overlay on hover */}
          <div className="absolute inset-0 bg-black/0 group-hover/product:bg-black/40 transition-all duration-300" />

          {/* Border glow effect */}
          <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover/product:border-blue-500/50 transition-all duration-300" />

          {/* Title overlay */}
          <motion.div
            className="absolute bottom-4 left-4 right-4 z-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.h2
              className="text-white opacity-0 group-hover/product:opacity-100 transition-opacity duration-300 font-semibold text-lg drop-shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              {product.title}
            </motion.h2>

            {/* Animated underline */}
            <motion.div className="w-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-600 group-hover/product:w-full transition-all duration-500 mt-1" />
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
};
