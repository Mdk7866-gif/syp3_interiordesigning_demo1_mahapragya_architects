import { Photo } from "@/components/photo";
import { testimonials } from "@/data/testimonials";

export function TestimonialGallery() {
  return (
    <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map(({ name, place, file, quote }) => (
        <li key={file} className="flex flex-col border border-line bg-paper">
          <Photo
            src={`/images/testimonials/${file}`}
            alt={`Portrait of ${name}`}
            width={1024}
            height={1024}
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          />
          <div className="flex flex-1 flex-col border-t border-line p-4 sm:p-5">
            <h2 className="font-serif text-2xl leading-tight text-foreground">{name}</h2>
            <p className="mt-1 text-sm text-muted">{place}</p>
            <blockquote className="mt-4 text-base leading-7 text-foreground">
              <p>&ldquo;{quote}&rdquo;</p>
            </blockquote>
          </div>
        </li>
      ))}
    </ul>
  );
}
