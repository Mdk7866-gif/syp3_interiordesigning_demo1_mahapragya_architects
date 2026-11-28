import type { Metadata } from "next";
import { studio } from "@/data/studio";

export const metadata: Metadata = {
  title: "About",
  description: "About Mahapragya Architects, an interior studio in Solapur.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Studio</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
        A Solapur studio for calm, practical interiors.
      </h1>
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="max-w-2xl space-y-5 text-base leading-7 text-foreground">
          <p>
            Mahapragya Architects is a demo studio site. The practice in this copy designs homes
            for families who want rooms that feel settled: clear plans, durable materials, and
            light that does most of the work.
          </p>
          <p>
            Projects on this site are sample photographs used to show the layout. They are not
            completed Mahapragya jobs. Names, sizes, and short notes are placeholders so the
            pages can be reviewed before real work is added.
          </p>
          <p>
            The studio is open {studio.hours}. Visits are by appointment at the Bhavani Peth office.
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
          </dl>
        </aside>
      </div>
    </div>
  );
}
