import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "ghost" | "quiet";
type Size = "sm" | "md" | "lg";

const BASE =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-[transform,background-color,border-color,color,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-accent text-on-accent shadow-[0_10px_30px_-12px_var(--color-accent)] hover:bg-accent-strong hover:shadow-[0_16px_40px_-14px_var(--color-accent)]",
  ghost:
    "border border-line-strong text-ink bg-surface/60 backdrop-blur-md hover:border-accent hover:text-accent",
  quiet: "text-ink-soft hover:text-accent",
};

const SIZES: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-7 text-base",
};

const ICON_WELL = {
  sm: "size-7",
  md: "size-8",
  lg: "size-9",
} as const;

function Inner({
  children,
  icon,
  size,
}: {
  children: ReactNode;
  icon?: ReactNode;
  size: Size;
}) {
  return (
    <>
      <span>{children}</span>
      {icon ? (
        <span
          className={`${ICON_WELL[size]} ml-0.5 inline-flex items-center justify-center rounded-full bg-black/8 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-px dark:bg-white/12`}
        >
          {icon}
        </span>
      ) : null}
    </>
  );
}

type SharedProps = {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
};

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  children,
  ...rest
}: SharedProps & { href: string; children: ReactNode } & Omit<
    ComponentProps<typeof Link>,
    "href" | "className" | "children"
  >) {
  const external = href.startsWith("http") || href.startsWith("https://wa.me");
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        <Inner size={size} icon={icon}>
          {children}
        </Inner>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      <Inner size={size} icon={icon}>
        {children}
      </Inner>
    </Link>
  );
}

export function Button({
  variant = "primary",
  size = "md",
  icon,
  className = "",
  children,
  ...rest
}: SharedProps & { children: ReactNode } & Omit<
    ComponentProps<"button">,
    "className" | "children"
  >) {
  return (
    <button
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      <Inner size={size} icon={icon}>
        {children}
      </Inner>
    </button>
  );
}
