import { contactInfo, mailtoUrl, socialLinks, telUrl, type SocialId } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ContactIcon } from "./icons";

type ContactUi = Pick<Dictionary["ui"], "email" | "phone" | "telegramChannel" | "opensInNewTab">;

interface Entry {
  id: SocialId | "email" | "phone";
  label: string;
  value: string;
  href: string;
  external: boolean;
}

function contactEntries(ui: ContactUi): Entry[] {
  return [
    ...socialLinks.map((link) => ({
      id: link.id,
      label: link.id === "channel" ? ui.telegramChannel : link.label,
      value: link.handle,
      href: link.url,
      external: true,
    })),
    { id: "email", label: ui.email, value: contactInfo.email, href: mailtoUrl, external: false },
    { id: "phone", label: ui.phone, value: contactInfo.phone, href: telUrl, external: false },
  ];
}

const externalProps = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Every contact from the site config, as compact icons or as a labelled list. */
export function ContactLinks({ ui, variant, className }: { ui: ContactUi; variant: "icons" | "list"; className?: string }) {
  const entries = contactEntries(ui);

  if (variant === "icons") {
    return (
      <ul className={className}>
        {entries.map((entry) => (
          <li key={entry.id}>
            <a
              href={entry.href}
              className="key"
              title={`${entry.label}: ${entry.value}`}
              aria-label={`${entry.label}: ${entry.value}${entry.external ? ` (${ui.opensInNewTab})` : ""}`}
              {...(entry.external && externalProps)}
            >
              <ContactIcon id={entry.id} />
            </a>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className={className}>
      {entries.map((entry) => (
        <li key={entry.id} className="border-b border-line first:border-t">
          <a
            href={entry.href}
            className="group grid grid-cols-[1.75rem_1fr] items-center gap-x-3 py-3.5 transition-colors hover:text-gold-text sm:grid-cols-[1.75rem_10rem_1fr]"
            {...(entry.external && externalProps)}
          >
            <ContactIcon id={entry.id} className="row-span-2 size-5 text-gold-text sm:row-span-1" />
            <span className="text-sm text-muted sm:text-base">{entry.label}</span>
            <span className="font-medium break-all transition-transform duration-500 ease-out group-hover:translate-x-2">
              {entry.value}
            </span>
            {entry.external && <span className="sr-only">({ui.opensInNewTab})</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
