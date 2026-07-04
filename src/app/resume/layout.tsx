import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Mohammad Kaif Qureshi, Full Stack Developer — experience, skills, and education.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
