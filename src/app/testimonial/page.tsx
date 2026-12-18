import { TestimonialGallery } from "@/components/testimonial-gallery";

export default function TestimonialPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-10 sm:py-14">
      <p className="text-xs tracking-[0.22em] text-muted uppercase">Demo gallery</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-foreground sm:text-5xl">
        Testimonials
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-muted">
        These sample video stills are reference material from{" "}
        <a href="https://prashantparmar.com/" className="text-accent underline underline-offset-4">
          Prashant Parmar Architect
        </a>.
        They are not endorsements of Mahapragya Architects, and no videos are available to play.
      </p>
      <TestimonialGallery />
    </div>
  );
}
