import type { Metadata } from "next";
import Link from "next/link";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "Services",
  description: "Sample interior design, space planning, and renovation services for a fictional studio.",
};

const services = [
  {
    title: "Interior design",
    text: "Set a direction for the room with a material palette, furniture layouts, and lighting that suits everyday routines.",
  },
  {
    title: "Space planning",
    text: "Test different layouts before settling on where to put storage, how people move through the space, and which rooms need privacy.",
  },
  {
    title: "Turnkey execution",
    text: "Plan the handoff from drawings to site work, with finish schedules and checkpoints for reviewing details before installation.",
  },
  {
    title: "Renovation",
    text: "Decide what can be kept, repaired, or reused before specifying new work for an existing home.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Studio</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl">Services</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        These examples show how a studio might explain its services to someone planning a home
        renovation or fitting out a small workplace. They are part of the website demo, not an offer of services.
      </p>
      <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {services.map((service) => (
          <li key={service.title} className="border border-line bg-paper p-6">
            <h2 className="font-serif text-3xl tracking-tight text-foreground">{service.title}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{service.text}</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-sm leading-6 text-muted">
        Studio hours are {studio.hours}. Call{" "}
        <a href={`tel:${studio.phoneTel}`} className="text-foreground underline">
          {studio.phoneDisplay}
        </a>{" "}
        or write to{" "}
        <a href={`mailto:${studio.email}`} className="text-foreground underline">
          {studio.email}
        </a>
        . See{" "}
        <Link href="/projects" className="text-foreground underline">
          projects
        </Link>{" "}
        for the current sample work.
      </p>
    </div>
  );
}
