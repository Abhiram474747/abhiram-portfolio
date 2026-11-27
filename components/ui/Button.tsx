import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost" | "dark";

type CommonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  size?: "md" | "lg";
};

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-semibold tracking-tight whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const sizes = {
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-[0.95rem]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-mint text-deep shadow-[0_10px_30px_-10px_rgb(142_182_155/0.55)] hover:shadow-[0_16px_40px_-10px_rgb(142_182_155/0.8)] hover:-translate-y-0.5",
  outline:
    "border border-sage/45 text-mint hover:border-sage hover:text-deep hover:-translate-y-0.5",
  ghost: "text-mint/85 hover:text-mint",
  dark: "bg-deep text-mint hover:bg-forest hover:-translate-y-0.5 shadow-[0_10px_30px_-12px_rgb(5_31_32/0.6)]",
};

/** Sweep-fill layer for hover effect (outline + primary). */
function Sweep({ variant }: { variant: Variant }) {
  if (variant === "ghost" || variant === "dark") return null;
  const fill = variant === "primary" ? "bg-sage" : "bg-sage";
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-0 -z-10 origin-left scale-x-0 ${fill} transition-transform duration-500 ease-out-expo group-hover/btn:scale-x-100`}
    />
  );
}

function classes({ variant = "primary", size = "md", className = "" }: CommonProps) {
  return `${base} ${sizes[size]} ${variants[variant]} ${className}`;
}

type LinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & { href: string };

export function ButtonLink({ variant = "primary", size, icon, children, className, href, ...rest }: LinkProps) {
  const external = /^(https?:)?\/\//.test(href);
  const special = /^(mailto:|tel:)/.test(href);
  const cls = classes({ variant, size, className, children });
  const inner = (
    <>
      <Sweep variant={variant} />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
        {icon && (
          <span className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1">
            {icon}
          </span>
        )}
      </span>
    </>
  );
  if (external || special || rest.download !== undefined) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

type BtnProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({ variant = "primary", size, icon, children, className, type = "button", ...rest }: BtnProps) {
  return (
    <button type={type} className={classes({ variant, size, className, children })} {...rest}>
      <Sweep variant={variant} />
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
        {icon && (
          <span className="transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-1">
            {icon}
          </span>
        )}
      </span>
    </button>
  );
}
