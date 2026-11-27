import { toolIconPaths } from "@/data/tool-icons";

/** Brand glyph from the generated icon set, or a monogram when none is available. */
export function ToolIcon({
  name,
  icon,
  mark,
  className = "size-6",
}: {
  name: string;
  icon?: string;
  mark?: string;
  className?: string;
}) {
  const path = icon ? toolIconPaths[icon] : undefined;
  if (path) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d={path} />
      </svg>
    );
  }
  const letters =
    mark ??
    name
      .replace(/[^A-Za-z ]/g, "")
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2);
  return (
    <span
      aria-hidden="true"
      className={`${className} inline-flex items-center justify-center rounded-md border border-current text-[0.58rem] font-extrabold leading-none tracking-tight`}
    >
      {letters}
    </span>
  );
}
