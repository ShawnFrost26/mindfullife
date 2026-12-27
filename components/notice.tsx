import {
  AlertCircle,
  AlertTriangle,
  FileEdit,
  Info,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type NoticeVariant = "info" | "boundary" | "draft" | "urgent";

interface NoticeProps {
  variant?: NoticeVariant;
  title?: string;
  children: ReactNode;
  className?: string;
  role?: "note" | "status" | "alert";
}

const variantStyles: Record<
  NoticeVariant,
  {
    wrapper: string;
    icon: string;
    title: string;
    Icon: typeof Info;
  }
> = {
  info: {
    wrapper: "border-line bg-mist/60 text-ink",
    icon: "text-primary",
    title: "text-ink",
    Icon: Info,
  },
  boundary: {
    wrapper: "border-lavender/55 bg-paper text-ink",
    icon: "text-primary",
    title: "text-ink",
    Icon: AlertCircle,
  },
  draft: {
    wrapper: "border-mauve/65 bg-[#F9F2F6] text-ink",
    icon: "text-[#6E3B56]",
    title: "text-ink",
    Icon: FileEdit,
  },
  // Reserved for Emergency Support page and genuinely urgent contexts (docs/22).
  urgent: {
    wrapper: "border-[#9C4A3A]/50 bg-[#FCF2F0] text-ink",
    icon: "text-[#8C3728]",
    title: "text-[#6D281C]",
    Icon: AlertTriangle,
  },
};

export function Notice({
  variant = "info",
  title,
  children,
  className,
  role = variant === "urgent" ? "alert" : "note",
}: NoticeProps) {
  const { wrapper, icon, title: titleClass, Icon } = variantStyles[variant];

  return (
    <aside
      role={role}
      className={cn(
        "flex items-start gap-3.5 rounded-[16px] border px-5 py-4 sm:px-6 sm:py-5",
        wrapper,
        className,
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn("mt-0.5 h-5 w-5 shrink-0", icon)}
        strokeWidth={1.75}
      />
      <div className="min-w-0 flex-1 text-sm leading-[1.65] sm:text-[0.95rem]">
        {title ? (
          <p className={cn("mb-1 font-semibold tracking-[-0.005em]", titleClass)}>
            {title}
          </p>
        ) : null}
        <div className="text-ink/90">{children}</div>
      </div>
    </aside>
  );
}
