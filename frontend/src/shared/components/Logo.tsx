import { Link } from "react-router-dom";
import { cn } from "@/shared/lib/utils";

type LogoProps = { className?: string; light?: boolean; subtitle?: boolean };

export function Logo({ className, light = false, subtitle = true }: LogoProps) {
  return (
    <Link to="/" className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-xl text-lg font-black tracking-tighter",
          light ? "bg-white text-brand" : "bg-brand text-white",
        )}
        aria-hidden
      >
        No
      </span>
      <span className="leading-tight">
        <span className={cn("block text-lg font-bold", light ? "text-white" : "text-foreground")}>
          Norsk Lær
        </span>
        {subtitle && (
          <span className={cn("block text-xs", light ? "text-white/80" : "text-muted-foreground")}>
            Şəkillərlə norveç dili
          </span>
        )}
      </span>
    </Link>
  );
}
