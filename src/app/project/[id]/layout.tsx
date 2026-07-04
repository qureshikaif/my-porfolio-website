import type { Metadata } from "next";
import { projectsMeta } from "@/lib/projects-meta";

export function generateStaticParams() {
  return projectsMeta.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectsMeta.find((p) => p.id === id);

  if (!project) {
    return {
      title: "Project",
      robots: { index: false },
    };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/project/${project.id}`,
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url: `/project/${project.id}`,
      images: [{ url: project.thumbnail }],
    },
  };
}

export default function ProjectDetailLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
