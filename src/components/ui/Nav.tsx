"use client";

import Image from "next/image";
import Link from "next/link";
import { HomeLink } from "./HomeLink";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { fullAddress, hours, menuGroups, primaryNav, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { Button } from "./Button";

const SCROLL_THRESHOLD = 80;
const VISIT_HREF = "/membership#visit";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the overlay on route change (adjusting state during render, not in an effect).
  const [menuPath, setMenuPath] = useState(pathname);
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Overlay: scroll lock, Esc to close, focus trap.
  useEffect(() => {
    if (!menuOpen) return;
    const menu = menuRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(menu?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  return (
    <>
      <header data-scrolled={scrolled} className="site-header fixed inset-x-0 top-0 z-50">
        <div aria-hidden className="nav-gradient pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-slate-950/55 to-transparent" />
        <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-[76px]">
          <HomeLink className="relative z-10 block h-9 w-[150px] shrink-0 lg:h-11 lg:w-[190px]" aria-label={`${site.name} — home`}>
            <Image src="/brand/logo-horizontal-color.png" alt="" fill sizes="190px" className="logo-on-light object-contain object-left" preload />
            <Image src="/brand/logo-horizontal-white.png" alt="" fill sizes="190px" className="logo-on-dark object-contain object-left" preload />
          </HomeLink>

          <div className="flex items-center gap-5 2xl:gap-6">
            <nav aria-label="Primary" className="hidden xl:block">
              <ul className="flex items-center gap-4 2xl:gap-6">
                {primaryNav.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "nav-link eyebrow relative whitespace-nowrap py-2 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-500 hover:after:scale-x-100",
                          active && "after:scale-x-100",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <a href={`tel:${site.phones.main.tel}`} className="hidden whitespace-nowrap text-small tabular-nums 2xl:block">
              {site.phones.main.display}
            </a>
            <a
              href={site.memberLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-quiet hidden whitespace-nowrap text-small underline-offset-4 hover:underline sm:block"
            >
              Member Login<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <Link
              href={VISIT_HREF}
              className="nav-cta eyebrow hidden items-center whitespace-nowrap px-5 py-3 transition-colors duration-500 sm:inline-flex"
            >
              Schedule a Visit
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="-mr-2 flex items-center gap-3 p-2"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen(true)}
            >
              <span className="eyebrow">Menu</span>
              <span aria-hidden className="relative block h-3 w-6">
                <span className="absolute right-0 top-0 h-px w-6 bg-current" />
                <span className="absolute right-0 top-2.5 h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
        {/* Phones: the two key actions get their own row so they're always visible. */}
        <div className="container-site grid grid-cols-2 gap-3 pb-3 sm:hidden">
          <a
            href={site.memberLoginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-outline eyebrow flex h-10 items-center justify-center text-[0.6875rem]"
          >
            Member Login<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href={VISIT_HREF} className="nav-cta eyebrow flex h-10 items-center justify-center text-[0.6875rem] transition-colors duration-500">
            Schedule a Visit
          </Link>
        </div>
      </header>

      {/* Keeps content clear of the fixed bar on pages without a hero. */}
      <div aria-hidden className="nav-spacer h-[7.25rem] sm:h-16 lg:h-[76px]" />

      {menuOpen && (
        <div
          ref={menuRef}
          id="site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="tone-slate fixed inset-0 z-[55] flex flex-col overflow-y-auto"
        >
          <div className="container-site flex h-16 shrink-0 items-center justify-between lg:h-[76px]">
            <HomeLink onClick={closeMenu} className="relative block h-9 w-[150px] lg:h-11 lg:w-[190px]" aria-label={`${site.name} — home`}>
              <Image src="/brand/logo-horizontal-white.png" alt="" fill sizes="190px" className="object-contain object-left" />
            </HomeLink>
            <button type="button" onClick={closeMenu} className="-mr-2 flex items-center gap-3 p-2">
              <span className="eyebrow">Close</span>
              <span aria-hidden className="text-xl leading-none">✕</span>
            </button>
          </div>

          <nav aria-label="Site" className="container-site flex flex-1 flex-col gap-14 pb-10 pt-8 lg:pt-14">
            <ol className="grid gap-x-12 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
              {menuGroups.map((group, i) => (
                <li key={group.href} className="border-t border-line pt-6">
                  <Link
                    href={group.href}
                    onClick={closeMenu}
                    aria-current={pathname === group.href ? "page" : undefined}
                    className="group flex items-baseline gap-5"
                  >
                    <span aria-hidden className="eyebrow tabular-nums text-fg-muted transition-colors duration-500 group-hover:text-em">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-[2rem] font-light leading-tight transition-colors duration-500 group-hover:text-em sm:text-[2.5rem]">
                      {group.label}
                    </span>
                  </Link>
                  <ul className="mt-4 flex flex-col gap-2 pl-[2.6rem]">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} onClick={closeMenu} className="link-grow text-[0.9375rem] text-fg/85 hover:text-fg">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className="mt-auto grid gap-8 border-t border-line pt-8 md:grid-cols-[1fr_auto] md:items-end">
              <div className="flex flex-col gap-2">
                <p className="font-display text-[1.625rem] font-light">{site.positioning}</p>
                <p className="text-small text-fg-muted">{fullAddress}</p>
                <p className="text-small text-fg-muted">
                  <a href={`tel:${site.phones.main.tel}`} className="link-grow tabular-nums text-fg">
                    {site.phones.main.display}
                  </a>
                  <span aria-hidden> · </span>
                  Club {hours[0].condensed}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <a href={site.memberLoginUrl} target="_blank" rel="noopener noreferrer" className="link-grow text-small text-fg-muted hover:text-fg">
                  Member Login<span className="sr-only"> (opens in a new tab)</span>
                </a>
                <Button href={VISIT_HREF} onClick={closeMenu}>
                  Schedule a Visit
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
