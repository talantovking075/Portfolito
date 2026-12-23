"use client";
import type { Localized } from "@/i18n/config";
import { LocalizedMessage, type MessageCopy } from "./localized-message";
import { PlateLink } from "./plate-link";

export function NotFoundMessage({ copy }: { copy: Localized<MessageCopy> }) {
  return <LocalizedMessage copy={copy} action={(cta, locale) => <PlateLink href={`/${locale}`}>{cta}</PlateLink>} />;
}
