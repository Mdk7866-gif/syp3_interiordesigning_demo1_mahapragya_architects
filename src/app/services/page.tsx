import type { Metadata } from "next";
import Link from "next/link";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "Services",
  description: "Interior design, space planning, and turnkey work by Mahapragya Architects.",
};

const services = [
  {
    title: "Interior design",
    text: "Room-by-room design for apartments and houses, from the first layout to finishes, furniture, and lighting.",
  },
  {
    title: "Space planning",
    text: "Plans that fit how a family actually lives: storage, circulation, kitchens, and quiet rooms placed where they work.",
  },
  {
    title: "Turnkey execution",
    text: "A single team to carry the design through site work, so drawings, materials, and the finished rooms stay aligned.",
  },
  {
    title: "Renovation",
    text: "Updates to existing homes that keep what still works and replace what does not, without starting from an empty plot.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Studio</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl">Services</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Mahapragya Architects designs and delivers interiors for homes and small workplaces in Solapur.
        The notes below are sample copy for this demo.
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
