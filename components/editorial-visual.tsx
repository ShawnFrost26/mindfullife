import { ImagePlus } from "lucide-react";
import { cn } from "@/lib/utils";

interface EditorialVisualProps {
  variant: "hero" | "approach" | "portrait-placeholder";
  caption?: string;
  className?: string;
}

/**
 * Art-directed, replaceable editorial visuals in the lavender design system.
 *
 * TODO (before launch): Replace `"hero"`, `"approach"`, and `"portrait-placeholder"`
 * with client-approved, natural-light photography (stored in public/images/).
 * Never substitute stock or AI-generated portraits to represent Dr Sumona Paul
 * or identifiable patients/clients (docs/03, docs/20, docs/24).
 */
export function EditorialVisual({
  variant,
  caption,
  className,
}: EditorialVisualProps) {
  if (variant === "portrait-placeholder") {
    return (
      <figure className={cn("w-full", className)}>
        <div
          className={cn(
            "relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-t-[999px] rounded-b-[24px]",
            "border border-line bg-mist/75 px-6 py-10 text-center",
          )}
        >
          {/* Subtle architectural arch inner border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-t-[999px] rounded-b-[18px] border border-lavender/35"
          />

          {/* Delicate botanical stem mark (decorative) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            fill="none"
            className="relative mb-5 h-20 w-20 text-primary/45"
          >
            <path
              d="M60 104V28"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <path
              d="M60 80C46 77 37 66 36 53C49 55 58 66 60 80Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="#EFEBF5"
            />
            <path
              d="M60 66C74 63 83 52 84 39C71 41 62 52 60 66Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="#FFFFFF"
            />
            <path
              d="M60 44C52 40 48 31 50 22C58 26 62 35 60 44Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="#E0D9EA"
            />
            <circle cx="60" cy="20" r="3.5" fill="#9686B0" />
          </svg>

          <div className="relative inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1 text-[0.72rem] font-medium text-primary">
            <ImagePlus aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>Photograph placeholder</span>
          </div>

          <p className="relative mt-3 max-w-[24ch] text-xs leading-relaxed text-muted-ink">
            Reserved for a client-approved portrait of Dr Sumona Paul.
          </p>
        </div>

        {caption ? (
          <figcaption className="mt-3 text-center text-xs leading-relaxed text-muted-ink">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  if (variant === "approach") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "relative overflow-hidden rounded-[24px] border border-line bg-paper p-7 sm:p-9",
          "shadow-[0_1px_2px_rgba(46,38,61,0.03)]",
          className,
        )}
      >
        <div className="relative flex aspect-[4/3] w-full items-center justify-center">
          <svg
            viewBox="0 0 400 300"
            fill="none"
            className="h-full w-full"
          >
            {/* Calm overlapping organic circles representing perspective & shared understanding */}
            <rect
              x="16"
              y="16"
              width="368"
              height="268"
              rx="20"
              fill="#FAF8FC"
              stroke="#E0D9EA"
              strokeWidth="1"
            />
            <circle
              cx="155"
              cy="152"
              r="76"
              fill="#EFEBF5"
              fillOpacity="0.9"
              stroke="#9686B0"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            <circle
              cx="245"
              cy="152"
              r="76"
              fill="#FFFFFF"
              fillOpacity="0.72"
              stroke="#5B4B75"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            <circle
              cx="200"
              cy="112"
              r="52"
              fill="#F4EFF8"
              fillOpacity="0.75"
              stroke="#C399AE"
              strokeWidth="1"
              strokeOpacity="0.7"
            />

            {/* Delicate lavender sprig linework */}
            <path
              d="M200 232V84"
              stroke="#5B4B75"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />
            <ellipse
              cx="191"
              cy="108"
              rx="4.5"
              ry="7.5"
              transform="rotate(-24 191 108)"
              fill="#9686B0"
              fillOpacity="0.55"
            />
            <ellipse
              cx="209"
              cy="114"
              rx="4.5"
              ry="7.5"
              transform="rotate(24 209 114)"
              fill="#9686B0"
              fillOpacity="0.45"
            />
            <ellipse
              cx="191"
              cy="128"
              rx="4.5"
              ry="7.5"
              transform="rotate(-28 191 128)"
              fill="#5B4B75"
              fillOpacity="0.4"
            />
            <ellipse
              cx="209"
              cy="134"
              rx="4.5"
              ry="7.5"
              transform="rotate(28 209 134)"
              fill="#C399AE"
              fillOpacity="0.6"
            />
            <circle cx="200" cy="78" r="3.5" fill="#5B4B75" fillOpacity="0.65" />

            {/* Subtle editorial labels */}
            <text
              x="96"
              y="246"
              textAnchor="middle"
              fill="#5B516D"
              fontSize="11"
              letterSpacing="1.6"
              fontFamily="var(--font-sans), sans-serif"
            >
              LISTEN
            </text>
            <text
              x="200"
              y="246"
              textAnchor="middle"
              fill="#5B516D"
              fontSize="11"
              letterSpacing="1.6"
              fontFamily="var(--font-sans), sans-serif"
            >
              CLARIFY
            </text>
            <text
              x="304"
              y="246"
              textAnchor="middle"
              fill="#5B516D"
              fontSize="11"
              letterSpacing="1.6"
              fontFamily="var(--font-sans), sans-serif"
            >
              SUPPORT
            </text>
          </svg>
        </div>
      </div>
    );
  }

  // Hero editorial composition (calm arch + balanced botanical lavender line-art)
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative mx-auto w-full max-w-[440px] lg:max-w-none",
        className,
      )}
    >
      {/* Offset paper frame behind main arch for refined print-editorial depth */}
      <div className="pointer-events-none absolute -bottom-3 -right-3 hidden h-full w-full rounded-t-[999px] rounded-b-[28px] border border-line bg-paper/70 sm:block" />

      <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[28px] border border-line bg-mist/85 px-6 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12">
        <div className="pointer-events-none absolute inset-3 rounded-t-[999px] rounded-b-[22px] border border-lavender/30" />

        <svg
          viewBox="0 0 360 390"
          fill="none"
          className="relative mx-auto h-auto w-full"
        >
          {/* Soft calm horizon and layered arches */}
          <path
            d="M44 350V182C44 106.889 104.889 46 180 46C255.111 46 316 106.889 316 182V350"
            fill="#FAF8FC"
            stroke="#E0D9EA"
            strokeWidth="1.25"
          />
          <circle
            cx="236"
            cy="148"
            r="52"
            fill="#EFEBF5"
          />
          <circle
            cx="126"
            cy="218"
            r="34"
            fill="#F4EBF1"
            fillOpacity="0.85"
          />
          <path
            d="M44 292C108 262 174 268 232 292C268 307 296 308 316 302V350H44V292Z"
            fill="#E8E1F1"
          />

          {/* Primary botanical stem — understated French lavender silhouette */}
          <path
            d="M178 332C178 274 176 208 182 110"
            stroke="#5B4B75"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Leaves */}
          <path
            d="M177 278C152 270 132 252 126 226C150 232 169 250 177 278Z"
            fill="#EFEBF5"
            stroke="#5B4B75"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M178 256C205 248 226 230 234 202C208 210 188 228 178 256Z"
            fill="#FFFFFF"
            stroke="#5B4B75"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          {/* Lavender buds */}
          <ellipse cx="171" cy="184" rx="5.5" ry="9" transform="rotate(-24 171 184)" fill="#9686B0" fillOpacity="0.82" />
          <ellipse cx="189" cy="180" rx="5.5" ry="9" transform="rotate(24 189 180)" fill="#9686B0" fillOpacity="0.65" />
          <ellipse cx="171" cy="160" rx="5" ry="8.5" transform="rotate(-24 171 160)" fill="#5B4B75" fillOpacity="0.68" />
          <ellipse cx="189" cy="156" rx="5" ry="8.5" transform="rotate(24 189 156)" fill="#9686B0" fillOpacity="0.8" />
          <ellipse cx="172" cy="136" rx="4.5" ry="7.5" transform="rotate(-22 172 136)" fill="#C399AE" fillOpacity="0.85" />
          <ellipse cx="189" cy="132" rx="4.5" ry="7.5" transform="rotate(22 189 132)" fill="#5B4B75" fillOpacity="0.62" />
          <ellipse cx="181" cy="112" rx="4" ry="7" fill="#5B4B75" fillOpacity="0.78" />

          {/* Secondary graceful stem */}
          <path
            d="M196 332C208 292 224 260 238 224"
            stroke="#9686B0"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="241" cy="216" r="4" fill="#C399AE" fillOpacity="0.8" />
          <ellipse cx="229" cy="238" rx="4" ry="6.5" transform="rotate(18 229 238)" fill="#9686B0" fillOpacity="0.6" />
          <ellipse cx="239" cy="246" rx="3.8" ry="6" transform="rotate(42 239 246)" fill="#9686B0" fillOpacity="0.45" />

          {/* Minimal ground rule */}
          <line
            x1="88"
            y1="350"
            x2="272"
            y2="350"
            stroke="#9686B0"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
        </svg>

        <div className="relative mt-4 flex items-center justify-between gap-4 border-t border-lavender/30 pt-4 text-xs text-muted-ink">
          <span className="font-medium tracking-[0.06em] uppercase text-primary">
            Calm · Respectful · Informed
          </span>
          <span>Placeholder visual</span>
        </div>
      </div>
    </div>
  );
}
