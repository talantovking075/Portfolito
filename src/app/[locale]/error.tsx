"use client";
import { LocalizedMessage } from "@/components/localized-message";
import { failure } from "@/i18n/failure";

export default function ErrorPage() {
  return (
    <LocalizedMessage
      copy={failure}
      action={(cta) => (
        <button type="button" className="plate" onClick={() => window.location.reload()}>
          <span className="plate-face">{cta}</span>
        </button>
      )}
    />
  );
}
