import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { StudioMap } from "@/components/studio-map";
import { StudioSocials } from "@/components/studio-socials";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "About",
  description: "About the fictional Pune interior studio featured in the Mahapragya Architects demo.",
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
            alt="Generated portrait of fictional studio founder Arvind Kulkarni"
            width={780}
            height={1108}
            priority
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 240px, 100vw"
          />
          <figcaption className="mt-3 text-sm text-muted">Arvind Kulkarni, fictional founder</figcaption>
        </figure>
        <div className="max-w-2xl space-y-5 text-base leading-7 text-foreground">
          <h2 className="font-serif text-3xl tracking-tight sm:text-4xl">Arvind Kulkarni</h2>
          <p>
            In this demo, Arvind Kulkarni leads a small Pune studio that begins each brief by
            asking how people use the space. That might mean making room for two people to cook
            together or finding a quieter corner for focused work.
          </p>
          <p>
            The concepts consider where daylight falls, what gets used every day, and which
            materials can stand up to that use. Arvind’s biography and portrait are fictional.
          </p>
        </div>
      </section>
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="max-w-2xl space-y-5 text-base leading-7 text-foreground">
          <p>
            Mahapragya Architects is a website demo for an interior design practice. The portfolio
            uses fictional briefs to show how the site can present work across homes, workplaces,
            and shared spaces.
          </p>
          <p>
            The gallery images are AI-generated visualizations, not photographs of completed
            commissions. The visit details below illustrate the contact section.
          </p>
        </div>
        <aside className="border border-line bg-paper p-6">
          <h2 className="font-serif text-3xl text-foreground">Visit</h2>
          <address className="mt-4 text-sm leading-6 text-foreground not-italic">{studio.address}</address>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="text-xs tracking-[0.18em] text-muted uppercase">Hours</dt>
              <dd className="mt-1 text-foreground">{studio.hours}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] text-muted uppercase">Phone</dt>
              <dd className="mt-1">
                <a href={`tel:${studio.phoneTel}`} className="text-foreground underline">
                  {studio.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] text-muted uppercase">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${studio.email}`} className="break-all text-foreground underline">
                  {studio.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs tracking-[0.18em] text-muted uppercase">Social</dt>
              <dd className="mt-2">
                <StudioSocials />
              </dd>
            </div>
          </dl>
        </aside>
      </div>
      <div className="mt-10 overflow-hidden border border-line">
        <StudioMap className="h-72 w-full sm:h-96" />
      </div>
    </div>
  );
}
