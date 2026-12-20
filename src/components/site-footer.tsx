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
    <footer className="mt-8 bg-[#241e1a] text-[#f4f0ea] sm:mt-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 pt-6 md:flex-row md:gap-8 md:pt-8">
        <div className="min-w-0 flex-1">
          <Logo tone="light" compact />
          <p className="mt-3 max-w-sm text-sm leading-6 text-[#cbbfb2]">
            Interior architecture for homes and workspaces in Pune.
          </p>
        </div>
        {hideVisit ? null : (
          <div className="min-w-0 flex-1">
            <h2 className="text-xs tracking-[0.22em] text-[#d7b89a] uppercase">Visit</h2>
            <address className="mt-2 text-sm leading-6 text-[#f4f0ea] not-italic">
              {studio.address}
            </address>
            <p className="mt-2 text-sm leading-6 text-[#cbbfb2]">{studio.hours}</p>
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h2 className="text-xs tracking-[0.22em] text-[#d7b89a] uppercase">Contact</h2>
          <ul className="mt-2 space-y-1 text-sm">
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
          <div className="mt-3">
            <StudioSocials variant="icons" />
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-[#cbbfb2]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {!hideVisit && (
        <div className="mx-auto mt-5 w-full max-w-6xl px-5 pb-3">
          <StudioMap />
        </div>
      )}
      <div className="border-t border-white/10">
        <p className="mx-auto w-full max-w-6xl py-3 pr-16 pl-14 text-xs tracking-wide text-[#cbbfb2] sm:px-5 sm:py-3.5">
          © 2026 Mahapragya Architects
        </p>
      </div>
    </footer>
  );
}
