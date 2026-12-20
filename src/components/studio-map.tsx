import Image from "next/image";
import { studio } from "@/data/studio";

export function StudioMap() {
  return (
    <div className="relative rounded-lg border border-[#d3c7b8] bg-[#eeeae1] text-[#241e1a]">
      <a
        href={studio.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Google Maps for Senapati Bapat Road, Shivajinagar, Pune (new tab)"
        className="group relative flex h-40 items-end justify-center overflow-hidden rounded-[inherit] px-8 pb-3 focus-visible:outline-[#f4f0ea] sm:h-44"
      >
        <Image
          src="/images/maps/senapati-bapat-road-pune.webp"
          alt=""
          fill
          unoptimized
          className="object-cover"
        />
        <span className="relative rounded-md border border-[#d3c7b8] bg-paper px-3 py-2 text-center text-sm font-medium shadow-sm group-hover:underline">
          Open in Google Maps ↗
        </span>
      </a>
      <a
        href="https://www.openstreetmap.org/copyright"
        className="absolute top-1.5 left-1.5 rounded bg-paper px-1.5 py-1 text-[11px] leading-none underline"
      >
        © OpenStreetMap contributors
      </a>
    </div>
  );
}
