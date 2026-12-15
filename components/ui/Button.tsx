import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "dark" | "outline" | "link";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** primary: filled green, the main action. dark: for use on green. outline: secondary. link: text only. */
  variant?: Variant;
  /** Show the arrow. On by default for every variant except outline. */
  arrow?: boolean;
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

const base =
  "group/button inline-flex w-fit items-center gap-3 text-sm font-medium transition-colors duration-300";

const variants: Record<Variant, string> = {
  primary: "rounded-full bg-green py-2 pl-6 pr-2 text-ink hover:bg-white",
  dark: "rounded-full bg-ink py-2 pl-6 pr-2 text-white hover:bg-white hover:text-ink",
  outline:
    "h-13 rounded-full border border-white/25 px-6 text-white hover:border-white hover:bg-white/5",
  link: "text-white underline-offset-8 hover:text-green hover:underline",
};

const arrowWrap: Record<Variant, string> = {
  primary: "size-9 rounded-full bg-ink text-green",
  dark: "size-9 rounded-full bg-green text-ink",
  outline: "size-4",
  link: "size-4 text-green",
};

export function ArrowIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Button({
  href,
  children,
  variant = "primary",
  arrow = variant !== "outline",
  className = "",
  ...rest
}: ButtonProps) {
  const external = /^(https?:|mailto:|tel:)/.test(href);

  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external && href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      <span>{children}</span>
      {arrow ? (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden ${arrowWrap[variant]}`}
        >
          <ArrowIcon className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 motion-reduce:transition-none" />
        </span>
      ) : null}
    </Link>
  );
}
