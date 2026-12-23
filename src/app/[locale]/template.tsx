import type { ReactNode } from "react";

/** Remounts on navigation, which replays the page entrance. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
