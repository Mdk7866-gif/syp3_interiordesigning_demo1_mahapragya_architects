import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project" };
  }

  return {
    title: project.name,
    description: project.summary,
  };
}

function ProjectFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14" aria-hidden="true">
      <div className="h-4 w-28 bg-line" />
      <div className="mt-6 h-12 w-2/3 max-w-xl bg-line" />
      <div className="mt-8 aspect-[3/2] w-full bg-paper" />
    </div>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectFallback />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <Link href="/projects" className="text-sm text-muted">
        All projects
      </Link>
      <p className="mt-6 text-xs tracking-[0.22em] text-muted uppercase">{project.category}</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-foreground sm:text-6xl">
        {project.name}
      </h1>
      <p className="mt-4 text-sm text-muted">{project.size}</p>
      <p className="mt-6 max-w-2xl text-base leading-7 text-foreground">{project.description}</p>
      <ul className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
        {project.images.map((image, index) => (
          <li
            key={image.src}
            className="overflow-hidden bg-paper md:relative md:aspect-[4/3]"
          >
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              priority={index === 0}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="h-auto w-full md:absolute md:inset-0 md:h-full md:w-full md:object-cover"
            />
          </li>
        ))}
      </ul>
    </article>
  );
}
