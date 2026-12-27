import { LifeBuoy } from "lucide-react";
import Link from "next/link";
import { primaryNavigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

interface EmergencySupportLinkProps {
  variant?: "utility" | "footer" | "inline";
  label?: string;
  className?: string;
  onClick?: () => void;
}

/**
 * Unobtrusive persistent pathway to /emergency-support.
 * Avoids loud red banners across non-emergency pages (docs/22, docs/20).
 */
export function EmergencySupportLink({
  variant = "utility",
  label,
  className,
  onClick,
}: EmergencySupportLinkProps) {
  const defaultLabel =
    variant === "footer"
      ? primaryNavigation.emergencyLink.footerLabel
      : primaryNavigation.emergencyLink.label;

  return (
    <Link
      href={primaryNavigation.emergencyLink.href}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm font-medium transition-colors duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        variant === "utility" &&
          "text-xs text-muted-ink hover:text-ink underline decoration-line underline-offset-4 hover:decoration-primary sm:text-[0.8125rem]",
        variant === "footer" &&
          "text-sm text-paper underline decoration-mauve/85 underline-offset-4 hover:text-mist",
        variant === "inline" &&
          "text-sm text-primary underline decoration-lavender underline-offset-4 hover:text-ink hover:decoration-primary",
        className,
      )}
    >
      <LifeBuoy
        aria-hidden="true"
        className={cn(
          "shrink-0",
          variant === "utility" ? "h-3.5 w-3.5 text-mauve" : "h-4 w-4 text-mauve",
        )}
        strokeWidth={1.85}
      />
      <span>{label ?? defaultLabel}</span>
    </Link>
  );
}
