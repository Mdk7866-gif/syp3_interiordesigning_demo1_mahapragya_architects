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
        About Mahapragya Architects
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        We’re an interior design studio in Pune working on home renovations and small workplaces.
      </p>
      <section className="mt-10 grid grid-cols-1 items-start gap-8 sm:grid-cols-[240px_1fr] lg:grid-cols-[300px_1fr]">
        <div className="overflow-hidden border border-line bg-paper">
          <Photo
            src="/founder-arvind-kulkarni.webp"
            alt="Arvind Kulkarni, founder of Mahapragya Architects"
            width={780}
            height={1108}
            priority
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 240px, 100vw"
          />
        </div>
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.18em] text-muted uppercase">Founder & Studio Lead</p>
          <h2 className="mt-2 font-serif text-3xl tracking-tight sm:text-4xl">Arvind Kulkarni</h2>
          <p className="mt-4 text-base leading-7 text-foreground">
            Arvind leads the studio’s design work, from testing furniture layouts to choosing
            finishes and reviewing details before installation.
          </p>
          <div className="mt-7 border-t border-line pt-5">
            <h3 className="font-serif text-2xl tracking-tight">Education</h3>
            <p className="mt-3 text-base leading-7 text-foreground">
              Arvind completed his interior design studies in 1998 at the prestigious CEPT University
              in Ahmedabad.
            </p>
          </div>
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="font-serif text-2xl tracking-tight">Experience & Focus</h3>
            <dl className="mt-3 grid gap-x-8 gap-y-4 text-sm leading-6 sm:grid-cols-2">
              <div>
                <dt className="font-medium">Project types</dt>
                <dd className="mt-1 text-muted">Residential interiors, renovations, and small workplaces</dd>
              </div>
              <div>
                <dt className="font-medium">Design and delivery</dt>
                <dd className="mt-1 text-muted">Space planning, lighting and material selection, and site coordination</dd>
              </div>
            </dl>
          </div>
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="font-serif text-2xl tracking-tight">How the Studio Works</h3>
            <p className="mt-3 text-base leading-7 text-foreground">
              On a renovation, the first decision is what to keep. The studio checks where storage
              falls short, how daylight moves through the rooms, and whether the existing layout can
              work better before recommending new construction.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
