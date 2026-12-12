"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

type HomeLinkProps = {
  className?: string;
  "aria-label": string;
  onClick?: () => void;
  children: ReactNode;
};

/** Link to "/". Already on the home page, it scrolls back to the top instead of doing nothing. */
export function HomeLink({ className, onClick, children, ...rest }: HomeLinkProps) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (pathname !== "/" || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (window.location.hash) history.replaceState(null, "", "/");
  };

  return (
    <Link href="/" className={className} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
