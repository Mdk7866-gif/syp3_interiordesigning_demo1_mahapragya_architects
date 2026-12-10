import Link from "next/link";
import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "A demo portfolio of fictional residential, workplace, and community interiors with AI-generated visuals.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Portfolio</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
        Projects
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted">
        Explore fictional interiors for homes, a workplace, and a community library. The images are AI-generated and do not show completed commissions.
      </p>
      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
        {projects.map((project, index) => {
          const cover = project.images[0];

          return (
            <li key={project.slug} className="border border-line bg-paper">
              <Link href={`/projects/${project.slug}`} className="group block h-full">
                <Photo
                  src={cover.src}
                  alt={cover.alt}
                  width={cover.width}
                  height={cover.height}
                  priority={index < 2}
                  crop
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="border-b border-line"
                />
                <div className="p-5">
                  <h2 className="font-serif text-3xl tracking-tight text-foreground">
                    {project.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {project.size ? `${project.category} · ${project.size}` : project.category}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted">{project.summary}</p>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
