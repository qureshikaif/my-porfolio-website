import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web and mobile projects by Mohammad Kaif Qureshi — Web3 platforms, NFT marketplaces, AI tools, and e-commerce apps built with React, Next.js, and React Native.",
  alternates: {
    canonical: "/project",
  },
};

export default function ProjectLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
