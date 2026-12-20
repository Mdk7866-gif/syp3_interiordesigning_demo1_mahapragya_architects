import { TestimonialGallery } from "@/components/testimonial-gallery";

export default function TestimonialPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Clients</p>
      <h1 className="mt-3 max-w-3xl font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
        Testimonials
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
        Notes from homeowners and teams the studio has worked with in Pune.
      </p>
      <TestimonialGallery />
    </div>
  );
}
