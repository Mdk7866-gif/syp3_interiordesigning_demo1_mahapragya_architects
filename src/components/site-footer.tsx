"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { StudioMap } from "@/components/studio-map";
import { StudioSocials } from "@/components/studio-socials";
import { studio } from "@/data/studio";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
] as const;

export function SiteFooter() {
  const hideVisit = usePathname() === "/testimonial";

  return (
    <footer className="mt-16 bg-[#241e1a] text-[#f4f0ea]">
      <div
        className={`mx-auto grid w-full max-w-6xl gap-10 px-5 pt-12 pb-28 sm:grid-cols-2 ${
          hideVisit ? "" : "lg:grid-cols-[1.3fr_1fr_0.8fr]"
        }`}
      >
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-sm leading-6 text-[#cbbfb2]">
            Interior architecture for homes and workspaces in Pune.
          </p>
        </div>
        {hideVisit ? null : (
          <div>
            <h2 className="text-xs tracking-[0.22em] text-[#d7b89a] uppercase">Visit</h2>
            <address className="mt-4 text-sm leading-6 text-[#f4f0ea] not-italic">
              {studio.address}
            </address>
            <p className="mt-3 text-sm leading-6 text-[#cbbfb2]">{studio.hours}</p>
          </div>
        )}
        <div>
          <h2 className="text-xs tracking-[0.22em] text-[#d7b89a] uppercase">Contact</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:${studio.phoneTel}`} className="text-[#f4f0ea]">
                {studio.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${studio.email}`} className="break-all text-[#f4f0ea]">
                {studio.email}
              </a>
            </li>
          </ul>
          <div className="mt-6">
            <StudioSocials variant="icons" />
          </div>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-[#cbbfb2]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {hideVisit ? null : (
          <div className="overflow-hidden border border-white/10 sm:col-span-2 lg:col-span-3">
            <StudioMap className="h-56 w-full grayscale sm:h-64" />
          </div>
        )}
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto w-full max-w-6xl px-5 py-4 text-xs tracking-wide text-[#cbbfb2]">
          © 2026 Mahapragya Architects
        </p>
      </div>
    </footer>
  );
}
