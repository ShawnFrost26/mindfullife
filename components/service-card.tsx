import {
  ArrowRight,
  Briefcase,
  HandHeart,
  HeartHandshake,
  Leaf,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import type { ServiceIconName } from "@/lib/services";
import { cn } from "@/lib/utils";

const iconMap: Record<ServiceIconName, typeof Leaf> = {
  "heart-handshake": HeartHandshake,
  sparkles: Sparkles,
  "hand-heart": HandHeart,
  briefcase: Briefcase,
  leaf: Leaf,
};

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  iconName?: ServiceIconName;
  categoryLabel?: string;
  className?: string;
}

export function ServiceCard({
  title,
  description,
  href,
  ctaLabel = "Explore support",
  iconName = "leaf",
  categoryLabel,
  className,
}: ServiceCardProps) {
  const Icon = iconMap[iconName];

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col rounded-[20px] border border-line bg-paper p-6 sm:p-7",
        "shadow-[0_1px_2px_rgba(46,38,61,0.03)] transition-all duration-250 ease-out",
        "hover:border-lavender/75 hover:shadow-[0_10px_30px_-18px_rgba(46,38,61,0.2)] hover:-translate-y-0.5",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        className,
      )}
    >
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-[14px] bg-mist text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-paper">
        <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.65} />
      </div>

      {categoryLabel ? (
        <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-muted-ink">
          {categoryLabel}
        </p>
      ) : null}

      <h3 className="font-display text-[1.35rem] leading-[1.25] tracking-[-0.01em] text-ink sm:text-[1.45rem]">
        {title}
      </h3>

      <p className="mt-3 flex-1 text-[0.95rem] leading-[1.65] text-muted-ink">
        {description}
      </p>

      <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
        <span className="underline-offset-4 group-hover:underline">{ctaLabel}</span>
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          strokeWidth={1.85}
        />
      </div>
    </Link>
  );
}
