import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Web and mobile projects by Mohammad Kaif Qureshi — business websites, e-commerce, and mobile apps built with React, Next.js, and React Native.",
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
