import type { ServiceIconName } from "@/lib/services";
import { cn } from "@/lib/utils";

interface ServiceVisualProps {
  slug: string;
  iconName?: ServiceIconName;
  caption?: string;
  className?: string;
}

/**
 * Distinct, calm, replaceable editorial illustrations for each Support Area
 * in the lavender design system (zero exaggerated medical imagery, zero fake patients).
 *
 * TODO (before launch): Replace each composition with client-approved,
 * natural-light photography stored in public/images/.
 */
export function ServiceVisual({
  slug,
  caption = "Editorial placeholder visual — client-approved photography to be added.",
  className,
}: ServiceVisualProps) {
  return (
    <figure className={cn("mx-auto w-full max-w-[440px] lg:max-w-none", className)}>
      <div className="relative overflow-hidden rounded-[26px] border border-line bg-mist/75 p-5 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-lavender/25"
        />

        <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[18px] bg-ivory">
          {slug === "couples-parenting" && <CouplesArtwork />}
          {slug === "child-development" && <ChildDevelopmentArtwork />}
          {slug === "caregivers-family" && <CaregiversArtwork />}
          {slug === "workplace-wellbeing" && <WorkplaceArtwork />}
          {slug === "individual-wellness" && <IndividualWellnessArtwork />}
          {![
            "couples-parenting",
            "child-development",
            "caregivers-family",
            "workplace-wellbeing",
            "individual-wellness",
          ].includes(slug) && <IndividualWellnessArtwork />}
        </div>

        <figcaption className="relative mt-3.5 text-center text-xs text-muted-ink">
          {caption}
        </figcaption>
      </div>
    </figure>
  );
}

function CouplesArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 320" fill="none" className="h-full w-full">
      <rect width="400" height="320" fill="#FAF8FC" />
      <circle cx="200" cy="176" r="110" fill="#EFEBF5" fillOpacity="0.65" />
      {/* Two intertwined arches representing partnership & open dialogue */}
      <path
        d="M90 264V168C90 123.817 125.817 88 170 88C214.183 88 250 123.817 250 168V264"
        fill="#FFFFFF"
        fillOpacity="0.82"
        stroke="#9686B0"
        strokeWidth="1.5"
      />
      <path
        d="M150 264V168C150 123.817 185.817 88 230 88C274.183 88 310 123.817 310 168V264"
        fill="#EFEBF5"
        fillOpacity="0.65"
        stroke="#5B4B75"
        strokeWidth="1.5"
      />
      {/* Delicate shared botanical stem in the overlap */}
      <path d="M200 250V146" stroke="#5B4B75" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M200 206C180 198 168 182 167 166C184 170 196 184 200 206Z" fill="#E0D9EA" stroke="#5B4B75" strokeWidth="1.1" />
      <path d="M200 190C220 182 232 166 233 150C216 154 204 168 200 190Z" fill="#FFFFFF" stroke="#5B4B75" strokeWidth="1.1" />
      <circle cx="200" cy="136" r="6" fill="#C399AE" fillOpacity="0.85" />
      <line x1="68" y1="264" x2="332" y2="264" stroke="#9686B0" strokeWidth="1.1" strokeOpacity="0.65" />
    </svg>
  );
}

function ChildDevelopmentArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 320" fill="none" className="h-full w-full">
      <rect width="400" height="320" fill="#FAF8FC" />
      {/* Soft warm sky arc */}
      <path d="M40 264C40 166 112 96 200 96C288 96 360 166 360 264" fill="#EFEBF5" fillOpacity="0.65" />
      {/* Stacked organic stepping stones representing unique pace & growth */}
      <rect x="86" y="216" width="112" height="48" rx="24" fill="#E0D9EA" stroke="#9686B0" strokeWidth="1.25" />
      <rect x="148" y="170" width="116" height="44" rx="22" fill="#FFFFFF" stroke="#5B4B75" strokeWidth="1.25" />
      <rect x="210" y="132" width="90" height="36" rx="18" fill="#F4EBF1" stroke="#C399AE" strokeWidth="1.25" />
      {/* Small growing sprout */}
      <path d="M255 132V94" stroke="#5B4B75" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M255 112C238 106 230 94 232 82C246 86 254 98 255 112Z" fill="#EFEBF5" stroke="#5B4B75" strokeWidth="1.15" />
      <path d="M255 104C272 98 280 86 278 74C264 78 256 90 255 104Z" fill="#FFFFFF" stroke="#5B4B75" strokeWidth="1.15" />
      <circle cx="118" cy="144" r="14" fill="#C399AE" fillOpacity="0.45" />
      <circle cx="144" cy="116" r="8" fill="#9686B0" fillOpacity="0.45" />
      <line x1="60" y1="264" x2="340" y2="264" stroke="#9686B0" strokeWidth="1.1" strokeOpacity="0.65" />
    </svg>
  );
}

function CaregiversArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 320" fill="none" className="h-full w-full">
      <rect width="400" height="320" fill="#FAF8FC" />
      {/* Concentric protective rings representing shared care & dignity */}
      <circle cx="200" cy="164" r="118" fill="#EFEBF5" fillOpacity="0.55" />
      <circle cx="200" cy="164" r="86" fill="#FFFFFF" fillOpacity="0.7" stroke="#E0D9EA" strokeWidth="1.25" />
      <circle cx="200" cy="164" r="54" fill="#F4EBF1" fillOpacity="0.8" stroke="#C399AE" strokeWidth="1.25" />
      {/* Gentle cradling lower curves */}
      <path
        d="M84 198C118 242 158 260 200 260C242 260 282 242 316 198"
        stroke="#5B4B75"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M112 216C140 242 170 252 200 252C230 252 260 242 288 216"
        stroke="#9686B0"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Quiet centre emblem */}
      <path d="M200 188V132" stroke="#5B4B75" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="200" cy="126" r="6.5" fill="#5B4B75" fillOpacity="0.72" />
      <path d="M200 162C186 156 178 144 179 132C191 136 198 146 200 162Z" fill="#EFEBF5" stroke="#5B4B75" strokeWidth="1.15" />
      <path d="M200 162C214 156 222 144 221 132C209 136 202 146 200 162Z" fill="#FFFFFF" stroke="#5B4B75" strokeWidth="1.15" />
    </svg>
  );
}

function WorkplaceArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 320" fill="none" className="h-full w-full">
      <rect width="400" height="320" fill="#FAF8FC" />
      {/* Balanced architectural window frame & calm horizon for boundaries & rest */}
      <rect x="86" y="54" width="228" height="210" rx="22" fill="#EFEBF5" stroke="#9686B0" strokeWidth="1.35" />
      <rect x="108" y="76" width="184" height="166" rx="14" fill="#FFFFFF" stroke="#E0D9EA" strokeWidth="1" />
      {/* Restorative dusk-lavender sun/moon orb */}
      <circle cx="234" cy="128" r="30" fill="#F4EBF1" stroke="#C399AE" strokeWidth="1.25" />
      {/* Layered calm horizons */}
      <path d="M108 184C152 164 206 170 292 188V242H108V184Z" fill="#EFEBF5" />
      <path d="M108 206C166 192 224 196 292 212V242H108V206Z" fill="#E0D9EA" />
      {/* Subtle crossbars indicating separation / pause */}
      <line x1="108" y1="242" x2="292" y2="242" stroke="#5B4B75" strokeWidth="1.25" strokeOpacity="0.6" />
      <line x1="138" y1="126" x2="176" y2="126" stroke="#9686B0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="138" y1="142" x2="164" y2="142" stroke="#C399AE" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function IndividualWellnessArtwork() {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 320" fill="none" className="h-full w-full">
      <rect width="400" height="320" fill="#FAF8FC" />
      {/* Calm ripple rings symbolizing reflection & personal resilience */}
      <ellipse cx="200" cy="232" rx="126" ry="30" fill="#EFEBF5" fillOpacity="0.7" />
      <ellipse cx="200" cy="232" rx="88" ry="20" fill="#FFFFFF" stroke="#9686B0" strokeWidth="1" strokeOpacity="0.55" />
      <ellipse cx="200" cy="232" rx="48" ry="11" fill="#F4EBF1" stroke="#C399AE" strokeWidth="1" />
      {/* Vertical lavender stem rising peacefully */}
      <path d="M200 232V84" stroke="#5B4B75" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="187" cy="144" rx="6" ry="10" transform="rotate(-24 187 144)" fill="#9686B0" fillOpacity="0.75" />
      <ellipse cx="213" cy="140" rx="6" ry="10" transform="rotate(24 213 140)" fill="#9686B0" fillOpacity="0.55" />
      <ellipse cx="188" cy="118" rx="5.5" ry="9" transform="rotate(-22 188 118)" fill="#5B4B75" fillOpacity="0.65" />
      <ellipse cx="212" cy="114" rx="5.5" ry="9" transform="rotate(22 212 114)" fill="#C399AE" fillOpacity="0.82" />
      <ellipse cx="200" cy="88" rx="5" ry="8.5" fill="#5B4B75" fillOpacity="0.78" />
    </svg>
  );
}
