import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "text";

type CommonProps = {
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
  children: ReactNode;
};

type LinkProps = CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export type ButtonProps = LinkProps | NativeButtonProps;

const base =
  "group inline-flex items-center justify-center gap-3 eyebrow font-medium select-none transition-colors duration-500 ease-[var(--ease-luxe)] disabled:cursor-not-allowed disabled:opacity-60";

/** Square, tracked, uppercase. Colors come from the surrounding tone. */
const styles: Record<Variant, string> = {
  solid: "border border-accent bg-accent text-on-accent hover:bg-transparent hover:text-accent",
  outline: "border border-fg/40 text-fg hover:border-fg hover:bg-fg hover:text-bg",
  text: "text-fg py-1",
};

const sizes = {
  md: "px-7 py-4",
  lg: "px-9 py-[18px]",
};

function TextLinkInner({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="link-grow">{children}</span>
      <span aria-hidden className="text-em transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:translate-x-1">
        →
      </span>
    </>
  );
}

export function Button({ variant = "solid", size = "md", className, children, ...rest }: ButtonProps) {
  const classes = cn(base, styles[variant], variant !== "text" && sizes[size], className);
  const inner = variant === "text" ? <TextLinkInner>{children}</TextLinkInner> : children;

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest;
    if (/^(https?:|mailto:|tel:)/.test(href)) {
      const newTab = href.startsWith("http");
      return (
        <a
          href={href}
          className={classes}
          {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...anchorProps}
        >
          {inner}
          {newTab && <span className="sr-only"> (opens in a new tab)</span>}
        </a>
      );
    }
    // Static files (PDFs) are plain links, not client-side routes.
    if (/\.pdf$/i.test(href)) {
      return (
        <a href={href} className={classes} {...anchorProps}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorProps}>
        {inner}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as Omit<NativeButtonProps, keyof CommonProps>;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {inner}
    </button>
  );
}
