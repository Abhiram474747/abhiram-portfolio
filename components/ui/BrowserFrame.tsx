import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  image?: string;
  alt: string;
  /** Text shown in the faux address bar. */
  address?: string;
  /** Tailwind aspect class for the viewport. */
  aspect?: string;
  /** If true, tall screenshots slowly scroll when an ancestor with class `group/card` is hovered. */
  scrollOnHover?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Replaces the screenshot (used for the live iframe preview). */
  children?: ReactNode;
};

/** Generic website wireframe shown until a real screenshot is provided. */
export function SiteWireframe() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-forest via-dark to-deep" aria-hidden="true">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="absolute inset-x-[6%] top-[7%] flex items-center justify-between">
        <span className="h-2.5 w-[14%] rounded-sm bg-sage/70" />
        <span className="flex gap-[3%] w-[34%]">
          <span className="h-1.5 flex-1 rounded-sm bg-sage/25" />
          <span className="h-1.5 flex-1 rounded-sm bg-sage/25" />
          <span className="h-1.5 flex-1 rounded-sm bg-sage/25" />
        </span>
        <span className="h-4 w-[11%] rounded-full bg-mint/80" />
      </div>
      <div className="absolute left-[6%] top-[24%] w-[46%] space-y-[4%]">
        <span className="block h-3 w-[90%] rounded-sm bg-mint/80" />
        <span className="block h-3 w-[68%] rounded-sm bg-mint/80" />
        <span className="mt-3 block h-1.5 w-[80%] rounded-sm bg-sage/35" />
        <span className="block h-1.5 w-[64%] rounded-sm bg-sage/35" />
        <span className="mt-4 flex gap-2">
          <span className="h-5 w-[34%] rounded-full bg-sage/80" />
          <span className="h-5 w-[28%] rounded-full border border-sage/50" />
        </span>
      </div>
      <div className="absolute right-[6%] top-[22%] h-[42%] w-[34%] rounded-md border border-sage/25 bg-gradient-to-br from-emerald/70 to-forest/40">
        <span className="absolute inset-x-[12%] bottom-[18%] flex items-end gap-[6%] h-[48%]">
          {[40, 62, 48, 78, 66, 92].map((h, i) => (
            <span key={i} className="flex-1 rounded-t-sm bg-sage/60" style={{ height: `${h}%` }} />
          ))}
        </span>
      </div>
      <div className="absolute inset-x-[6%] bottom-[8%] grid grid-cols-3 gap-[3%]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-[2.6rem] rounded-md border border-sage/20 bg-mint/[0.04]" />
        ))}
      </div>
    </div>
  );
}

export function BrowserFrame({
  image,
  alt,
  address = "yourwebsite.com",
  aspect = "aspect-[16/10]",
  scrollOnHover = false,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  children,
}: Props) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-sage/25 bg-deep shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-sage/15 bg-forest/80 px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-mint/25" />
          <span className="size-2.5 rounded-full bg-mint/25" />
          <span className="size-2.5 rounded-full bg-mint/25" />
        </span>
        <span className="mx-auto flex h-6 w-full max-w-[16rem] items-center justify-center truncate rounded-full bg-deep/70 px-3 font-mono text-[0.65rem] text-sage">
          {address}
        </span>
        <span className="w-9" aria-hidden="true" />
      </div>
      <div className={`relative w-full ${aspect}`}>
        {children ? (
          children
        ) : image ? (
          <Image
            src={image}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className={`object-cover object-top ${
              scrollOnHover
                ? "transition-[object-position] duration-[7000ms] ease-in-out group-hover/card:object-bottom group-focus-visible/card:object-bottom"
                : ""
            }`}
          />
        ) : (
          <SiteWireframe />
        )}
      </div>
    </div>
  );
}
