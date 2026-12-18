"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { testimonials } from "@/data/testimonials";

export function TestimonialGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [activeName, setActiveName] = useState("");

  return (
    <>
      <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map(({ name, file }) => (
          <li key={file} className="border border-line bg-paper">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`Check video availability: ${name}`}
              className="group flex h-full w-full cursor-pointer flex-col text-left"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setActiveName(name);
                dialogRef.current?.showModal();
              }}
            >
              <span className="relative block w-full border-b border-line bg-background">
                <Image
                  src={`/images/testimonials/${file}`}
                  alt=""
                  width={800}
                  height={800}
                  className="aspect-square w-full"
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
                  <span className="grid size-14 place-items-center rounded-full border border-white/80 bg-black/65 text-white shadow-lg group-hover:bg-accent group-focus-visible:bg-accent sm:size-16">
                    <svg viewBox="0 0 24 24" className="size-7 fill-current">
                      <path d="M9 5v14l11-7z" />
                    </svg>
                  </span>
                </span>
              </span>
              <span className="block w-full flex-1 p-4 sm:p-5">
                <span className="block font-serif text-2xl leading-tight text-foreground">{name}</span>
                <span className="mt-1 block text-sm text-muted">Demo video still</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-labelledby="testimonial-dialog-title"
        aria-describedby="testimonial-dialog-message"
        className="m-auto w-[calc(100%-2.5rem)] max-w-md border border-line bg-paper p-6 text-foreground backdrop:bg-black/60 sm:p-8"
        onClose={() => triggerRef.current?.focus()}
      >
        <p className="text-xs tracking-[0.22em] text-muted uppercase">Demo preview</p>
        <h2 id="testimonial-dialog-title" className="mt-2 font-serif text-3xl">
          Video not available
        </h2>
        <p id="testimonial-dialog-message" className="mt-3 leading-7 text-muted">
          This demo only includes a still image for “{activeName}”. There’s no video to play.
        </p>
        <form method="dialog" className="mt-6">
          <button className="min-h-11 cursor-pointer bg-accent px-5 text-sm font-medium text-white">
            Close
          </button>
        </form>
      </dialog>
    </>
  );
}
