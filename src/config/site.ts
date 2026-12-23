/**
 * Single source of truth for personal, contact and brand information.
 * Change a value here and it updates in the header, menu, contact section,
 * footer, metadata and structured data.
 */

export const personalInfo = {
  brand: "T1lantov Official",
  /** Short form used by the logo mark and the browser tab. */
  brandShort: "T1lantov",
  firstName: "Behruz",
  lastName: "Talantov",
  fullName: "Behruz Talantov",
  jobTitle: "Full-Stack Developer",
  countryCode: "UZ",
  timeZone: "Asia/Tashkent",
  /**
   * Set to "open" or "booked" to show an availability line in the hero.
   * Left as null so the site never claims something that has not been confirmed.
   */
  availability: null as "open" | "booked" | null,
} as const;

export const contactInfo = {
  email: "behruztalantov5@gmail.com",
  /** Display format. The tel: link is derived from it. */
  phone: "+998 93 167 3115",
} as const;

export type SocialId = "telegram" | "instagram" | "channel" | "github";

export interface SocialLink {
  id: SocialId;
  label: string;
  handle: string;
  url: string;
}

/**
 * GitHub has not been supplied yet. Set the username below (for example
 * "my-username") and the link appears everywhere automatically.
 */
const githubUsername: string | null = null;

export const socialLinks: SocialLink[] = [
  { id: "telegram", label: "Telegram", handle: "@t1lantov", url: "https://t.me/t1lantov" },
  { id: "instagram", label: "Instagram", handle: "@t1lantov", url: "https://instagram.com/t1lantov" },
  { id: "channel", label: "Telegram Channel", handle: "@Clime_reall", url: "https://t.me/Clime_reall" },
  ...(githubUsername
    ? [
        {
          id: "github" as const,
          label: "GitHub",
          handle: `@${githubUsername}`,
          url: `https://github.com/${githubUsername}`,
        },
      ]
    : []),
];

export const telegramUrl = "https://t.me/t1lantov";
export const mailtoUrl = `mailto:${contactInfo.email}`;
export const telUrl = `tel:${contactInfo.phone.replace(/[^\d+]/g, "")}`;

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
