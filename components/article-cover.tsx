import type { ArticlePillar } from "@/lib/articles";
import { cn } from "@/lib/utils";

interface ArticleCoverProps {
  pillar: ArticlePillar;
  className?: string;
}

/**
 * Calm pillar-themed editorial artwork for featured articles and detail headers.
 * Uses the lavender palette with zero fake patient or medical photography.
 */
export function ArticleCover({ pillar, className }: ArticleCoverProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-[20px] border border-line bg-mist/75",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-2.5 rounded-[14px] border border-lavender/25" />

      <svg
        viewBox="0 0 400 250"
        fill="none"
        className="relative h-full w-full"
      >
        <rect width="400" height="250" fill="#FAF8FC" fillOpacity="0.6" />

        {pillar === "Relationship Alignment" && (
          <>
            <circle cx="155" cy="128" r="68" fill="#EFEBF5" stroke="#9686B0" strokeWidth="1.25" />
            <circle cx="245" cy="128" r="68" fill="#FFFFFF" fillOpacity="0.78" stroke="#5B4B75" strokeWidth="1.25" />
            <path d="M200 186V86" stroke="#5B4B75" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.75" />
            <circle cx="200" cy="78" r="5" fill="#C399AE" />
          </>
        )}

        {pillar === "Child Development & Parent Support" && (
          <>
            <path d="M68 206C68 128 128 74 200 74C272 74 332 128 332 206" fill="#EFEBF5" fillOpacity="0.8" />
            <rect x="108" y="160" width="96" height="44" rx="22" fill="#E0D9EA" stroke="#9686B0" strokeWidth="1.2" />
            <rect x="164" y="122" width="102" height="36" rx="18" fill="#FFFFFF" stroke="#5B4B75" strokeWidth="1.2" />
            <rect x="218" y="92" width="70" height="28" rx="14" fill="#F4EBF1" stroke="#C399AE" strokeWidth="1.2" />
          </>
        )}

        {pillar === "Caregiver Resilience" && (
          <>
            <circle cx="200" cy="126" r="84" fill="#EFEBF5" fillOpacity="0.8" />
            <circle cx="200" cy="126" r="56" fill="#FFFFFF" fillOpacity="0.82" stroke="#E0D9EA" strokeWidth="1.2" />
            <circle cx="200" cy="126" r="28" fill="#F4EBF1" stroke="#C399AE" strokeWidth="1.2" />
            <path d="M110 154C138 186 168 200 200 200C232 200 262 186 290 154" stroke="#5B4B75" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}

        {pillar === "Workplace Well-being" && (
          <>
            <rect x="92" y="42" width="216" height="166" rx="18" fill="#EFEBF5" stroke="#9686B0" strokeWidth="1.25" />
            <rect x="110" y="58" width="180" height="134" rx="12" fill="#FFFFFF" stroke="#E0D9EA" strokeWidth="1" />
            <circle cx="238" cy="100" r="24" fill="#F4EBF1" stroke="#C399AE" strokeWidth="1.2" />
            <path d="M110 148C160 132 214 138 290 152V192H110V148Z" fill="#EFEBF5" />
            <path d="M110 166C166 154 220 158 290 170V192H110V166Z" fill="#E0D9EA" />
          </>
        )}

        {pillar === "Individual Resilience" && (
          <>
            <ellipse cx="200" cy="180" rx="116" ry="26" fill="#EFEBF5" />
            <ellipse cx="200" cy="180" rx="76" ry="17" fill="#FFFFFF" stroke="#9686B0" strokeWidth="1" />
            <ellipse cx="200" cy="180" rx="38" ry="9" fill="#F4EBF1" stroke="#C399AE" strokeWidth="1" />
            <path d="M200 180V66" stroke="#5B4B75" strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx="189" cy="112" rx="5.5" ry="9" transform="rotate(-24 189 112)" fill="#9686B0" fillOpacity="0.72" />
            <ellipse cx="211" cy="108" rx="5.5" ry="9" transform="rotate(24 211 108)" fill="#C399AE" fillOpacity="0.8" />
            <ellipse cx="200" cy="70" rx="5" ry="8.5" fill="#5B4B75" fillOpacity="0.75" />
          </>
        )}
      </svg>
    </div>
  );
}
