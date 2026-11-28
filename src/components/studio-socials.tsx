import { studio } from "@/data/studio";

function Icon({ label }: { label: string }) {
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2Zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2ZM17.2 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1Z" />
      </svg>
    );
  }

  if (label === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
        <path d="M14.2 8.5V6.8c0-.7.5-1 1.2-1h1.4V3h-2.4C11.8 3 10.5 4.5 10.5 6.7v1.8H8.4V12h2.1v9h3.7v-9h2.3l.4-3.5h-2.7Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
      <path d="M6.5 9H4V20h2.5V9ZM5.2 3.5A1.6 1.6 0 1 0 5.2 6.7 1.6 1.6 0 0 0 5.2 3.5ZM20 20h-2.5v-5.6c0-1.6-.6-2.6-2-2.6a2.1 2.1 0 0 0-2 1.4c-.1.3-.1.7-.1 1.1V20H11V9h2.4v1.5a3.4 3.4 0 0 1 3-1.7c2.2 0 3.6 1.4 3.6 4.5V20Z" />
    </svg>
  );
}

export function StudioSocials({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-[#f4f0ea]" : "text-foreground";

  return (
    <ul className="space-y-2">
      {studio.socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 text-sm ${color}`}
          >
            <Icon label={social.label} />
            <span>
              {social.label}
              <span className={tone === "light" ? "text-[#cbbfb2]" : "text-muted"}>
                {" "}
                · {social.handle}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
