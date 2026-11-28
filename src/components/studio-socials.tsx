import { FacebookIcon } from "@/components/social_media_icon/facebook";
import { InstagramIcon } from "@/components/social_media_icon/instagram";
import { LinkedInIcon } from "@/components/social_media_icon/linkedin";
import { studio } from "@/data/studio";

const icons = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
} as const;

export function StudioSocials({ variant = "list" }: { variant?: "list" | "icons" }) {
  if (variant === "icons") {
    return (
      <ul className="flex items-center gap-3">
        {studio.socials.map((social) => {
          const Icon = icons[social.label as keyof typeof icons];
          return (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label}, ${social.handle}`}
                className="block h-10 w-10"
              >
                <Icon />
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className="space-y-3">
      {studio.socials.map((social) => {
        const Icon = icons[social.label as keyof typeof icons];
        return (
          <li key={social.label}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-sm text-foreground"
            >
              <span className="block h-8 w-8 shrink-0">
                <Icon />
              </span>
              <span>{social.handle}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
