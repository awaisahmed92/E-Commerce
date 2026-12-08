import { cn } from "@/lib/utils";

export function BrandLogo({
  light = false,
  className,
  logoUrl,
}: {
  light?: boolean;
  compact?: boolean;
  className?: string;
  logoUrl?: string;
}) {
  const mark = logoUrl?.trim();
  const ink = light ? "text-paper" : "text-[#2a2420]";
  const accent = light ? "text-peach" : "text-crimson";

  if (mark) {
    return (
      <span className={cn("inline-flex items-center", className)}>
        <img src={mark} alt="Khairpur Dates House" className="h-11 w-auto object-contain" />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex flex-col leading-none", className)}>
      <span className={cn("font-display text-[1.55rem] font-medium tracking-[-0.03em]", ink)}>Khairpur</span>
      <span className={cn("mt-1 text-[11px] font-medium uppercase tracking-[0.22em]", accent)}>Dates House</span>
    </span>
  );
}
