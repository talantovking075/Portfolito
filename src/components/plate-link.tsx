import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/format";

interface PlateLinkProps {
  href: string;
  children: ReactNode;
  quiet?: boolean;
  className?: string;
  onClick?: () => void;
}

/** The site's button: a front plate that lifts off the emerald behind it. */
export function PlateLink({ href, children, quiet, className, onClick }: PlateLinkProps) {
  const classes = cx("plate", quiet && "plate-quiet", className);
  const face = <span className="plate-face">{children}</span>;
  return href.startsWith("/") || href.startsWith("#") ? (
    <Link href={href} className={classes} onClick={onClick}>
      {face}
    </Link>
  ) : (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick}>
      {face}
    </a>
  );
}
