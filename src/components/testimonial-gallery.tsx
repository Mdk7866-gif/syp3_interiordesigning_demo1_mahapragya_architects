"use client";

import { useRef, useState } from "react";
import { Photo } from "@/components/photo";
import { testimonials } from "@/data/testimonials";

export function TestimonialGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [previewName, setPreviewName] = useState("");

  return (
    <>
      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map(({ name, place, file }) => (
          <li key={file} className="border border-line bg-paper">
            <button
              type="button"
              aria-label={`Open testimonial preview for ${name}`}
              aria-haspopup="dialog"
              className="group relative block w-full cursor-pointer"
              onClick={() => {
                setPreviewName(name);
                dialogRef.current?.showModal();
              }}
            >
              <Photo
                src={`/images/testimonials/${file}`}
                alt=""
                width={1024}
                height={1024}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
              />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 grid place-items-center bg-black/10">
                <span className="grid size-14 place-items-center rounded-full border border-white/80 bg-black/55 text-white shadow-md backdrop-blur-sm motion-safe:transition-transform motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110">
                  <svg viewBox="0 0 24 24" className="ml-0.5 size-6" fill="currentColor">
                    <path d="M8 5.8v12.4L18 12 8 5.8Z" />
                  </svg>
                </span>
              </span>
            </button>
            <div className="border-t border-line p-4 sm:p-5">
              <h2 className="font-serif text-2xl leading-tight text-foreground">{name}</h2>
              <p className="mt-1 text-sm text-muted">{place}</p>
            </div>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="testimonial-preview-title"
        aria-describedby="testimonial-preview-name"
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-line bg-paper p-0 text-foreground shadow-2xl backdrop:bg-black/65"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="relative p-6 pr-16">
          <form method="dialog">
            <button type="submit" aria-label="Close preview" className="absolute top-4 right-4 grid size-10 cursor-pointer place-items-center rounded-full border border-line text-2xl leading-none">
              <span aria-hidden="true">×</span>
            </button>
          </form>
          <h2 id="testimonial-preview-title" className="font-serif text-3xl">Video not available</h2>
          <p id="testimonial-preview-name" className="mt-2 text-sm text-muted">{previewName}</p>
        </div>
      </dialog>
    </>
  );
}
