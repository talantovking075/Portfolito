import { notFound } from "next/navigation";

export const dynamicParams = true;

/** Catches unknown URLs so they get the localised 404 page. */
export default function UnknownPage() {
  notFound();
}
