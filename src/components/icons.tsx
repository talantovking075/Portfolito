import { Mail, Phone, Megaphone } from "lucide-react";
import type { SVGProps } from "react";
import type { SocialId } from "@/config/site";

// lucide no longer ships brand marks, so the three used here are drawn inline.
const brand = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...brand} fill="currentColor" {...props}>
      <path d="M21.6 3.3 2.7 10.6c-1.2.5-1.2 1.2-.2 1.5l4.8 1.5 1.9 5.7c.2.6.4.8.8.8.4 0 .6-.2.9-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.8c.3-1.3-.5-1.9-1.2-1.6ZM8.7 13.2l9.4-5.9c.5-.3.9-.1.5.2l-7.8 7.1-.3 3.2-1.8-4.6Z" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...brand} fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
    </svg>
  );
}

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...brand} fill="currentColor" {...props}>
      <path d="M12 1.8a10.4 10.4 0 0 0-3.3 20.3c.5.1.7-.2.7-.5v-1.9c-2.9.6-3.5-1.2-3.5-1.2-.5-1.2-1.2-1.5-1.2-1.5-.9-.7.1-.6.1-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.7-1.2-4.7-5.1 0-1.1.4-2.1 1-2.8-.1-.3-.5-1.3.1-2.8 0 0 .9-.3 2.9 1.1a9.8 9.8 0 0 1 5.2 0c2-1.4 2.9-1.1 2.9-1.1.6 1.5.2 2.5.1 2.8.7.7 1 1.7 1 2.8 0 4-2.4 4.8-4.7 5.1.4.3.7 1 .7 1.900v2.900c0 .3.2.6.7.500A10.4 10.4 0 0 0 12 1.800Z" />
    </svg>
  );
}

export function ContactIcon({ id, className = "size-5" }: { id: SocialId | "email" | "phone"; className?: string }) {
  switch (id) {
    case "telegram":
      return <TelegramIcon className={className} />;
    case "instagram":
      return <InstagramIcon className={className} />;
    case "github":
      return <GithubIcon className={className} />;
    case "channel":
      return <Megaphone className={className} aria-hidden="true" />;
    case "email":
      return <Mail className={className} aria-hidden="true" />;
    case "phone":
      return <Phone className={className} aria-hidden="true" />;
  }
}
