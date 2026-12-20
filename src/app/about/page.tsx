import type { Metadata } from "next";
import { Photo } from "@/components/photo";

export const metadata: Metadata = {
  title: "About",
  description: "Mahapragya Architects is a Pune studio for calm, practical interiors.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Studio</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
        A Pune studio for calm, practical interiors.
      </h1>
      <section className="mt-10 grid grid-cols-1 items-start gap-8 sm:grid-cols-[240px_1fr] lg:grid-cols-[300px_1fr]">
        <figure>
          <Photo
            src="/founder-arvind-kulkarni.webp"
            alt="Arvind Kulkarni, founder of Mahapragya Architects"
            width={780}
            height={1108}
            priority
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 240px, 100vw"
          />
          <figcaption className="mt-3 text-sm text-muted">Arvind Kulkarni, founder</figcaption>
        </figure>
        <div className="max-w-2xl space-y-5 text-base leading-7 text-foreground">
          <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">Arvind Kulkarni</h2>
          <p>
            Arvind Kulkarni leads a small Pune studio that begins each brief by asking how people
            use the space. That might mean making room for two people to cook together or finding a
            quieter corner for focused work.
          </p>
          <p>
            The work considers where daylight falls, what gets used every day, and which materials
            can stand up to that use.
          </p>
        </div>
      </section>
      <div className="mt-12 max-w-2xl space-y-5 text-base leading-7 text-foreground">
        <p>
          Mahapragya Architects designs homes, workplaces, and shared spaces in and around Pune.
          Each project starts with the room as it is lived in, then settles light, layout, and
          materials around that.
        </p>
        <p>
          The studio works with homeowners and small teams who want interiors that stay calm in
          daily use, not only on the day they are photographed.
        </p>
      </div>
    </div>
  );
}
