import { studio } from "@/data/studio";

function BrandIcon({ label }: { label: string }) {
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <defs>
          <radialGradient id="instagram-mark" cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#feda75" />
            <stop offset="30%" stopColor="#fa7e1e" />
            <stop offset="55%" stopColor="#d62976" />
            <stop offset="78%" stopColor="#962fbf" />
            <stop offset="100%" stopColor="#4f5bd5" />
          </radialGradient>
        </defs>
        <rect width="24" height="24" rx="6" fill="url(#instagram-mark)" />
        <rect x="6.2" y="6.2" width="11.6" height="11.6" rx="3.4" fill="none" stroke="#fff" strokeWidth="1.7" />
        <circle cx="12" cy="12" r="2.7" fill="none" stroke="#fff" strokeWidth="1.7" />
        <circle cx="16.35" cy="7.7" r="0.95" fill="#fff" />
      </svg>
    );
  }

  if (label === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
        <rect width="24" height="24" rx="6" fill="#1877F2" />
        <path
          fill="#fff"
          d="M15.4 12.6h-2.05v7.15h-2.85v-7.15H9.1v-2.45h1.4V8.7c0-1.95 1.15-3.1 2.95-3.1.85 0 1.55.07 1.75.1v2.05h-1.05c-.95 0-1.15.45-1.15 1.15v1.25h2.25l-.3 2.45Z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
      <rect width="24" height="24" rx="4" fill="#0A66C2" />
      <path
        fill="#fff"
        d="M7.05 9.4H4.75V19h2.3V9.4Zm-1.15-4.7a1.35 1.35 0 1 0 0 2.7 1.35 1.35 0 0 0 0-2.7ZM19.25 19h-2.3v-4.65c0-1.25-.45-2.1-1.55-2.1-.85 0-1.35.57-1.57 1.12-.08.2-.1.47-.1.75V19h-2.3s.03-7.55 0-8.35h2.3v1.35c.3-.48 1.08-1.32 2.62-1.32 1.9 0 3 1.25 3 3.95V19Z"
      />
    </svg>
  );
}

export function StudioSocials({ variant = "list" }: { variant?: "list" | "icons" }) {
  if (variant === "icons") {
    return (
      <ul className="flex items-center gap-3">
        {studio.socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label}, ${social.handle}`}
              className="block h-10 w-10"
            >
              <BrandIcon label={social.label} />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="space-y-3">
      {studio.socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-sm text-foreground"
          >
            <span className="block h-8 w-8 shrink-0">
              <BrandIcon label={social.label} />
            </span>
            <span>{social.handle}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
