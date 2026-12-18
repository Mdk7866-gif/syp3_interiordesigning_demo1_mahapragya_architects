"use client";

import { usePathname } from "next/navigation";
import { FloatingContact } from "@/components/FloatingContact";
import { getProject } from "@/data/projects";
import { studio } from "@/data/studio";

function whatsappHref(pathname: string) {
  const slug = pathname.match(/^\/projects\/([^/]+)$/)?.[1];
  const project = slug ? getProject(slug) : undefined;
  const message = project
    ? `Hello ${studio.name}, I was looking at ${project.name} and would like to talk about a similar interior.`
    : pathname.startsWith("/services")
      ? `Hello ${studio.name}, I would like to ask about your interior design services.`
      : pathname.startsWith("/about")
        ? `Hello ${studio.name}, I would like to know more about the studio and book a visit.`
        : `Hello ${studio.name}, I would like to know more about your interior projects.`;

  return `${studio.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppButton() {
  const pathname = usePathname();

  return (
    <FloatingContact
      phoneTel={studio.phoneTel}
      phoneDisplay={studio.phoneDisplay}
      whatsappHref={whatsappHref(pathname)}
    />
  );
}
