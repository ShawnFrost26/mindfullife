import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "solid-light"
  | "outline-light"
  | "ghost"
  | "text";
export type ButtonSize = "sm" | "md" | "lg";

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = SharedButtonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof SharedButtonProps> & {
    href?: undefined;
  };

type ButtonAsLink = SharedButtonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof SharedButtonProps | "href"> & {
    href: string;
    disabled?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-paper border border-primary shadow-xs hover:bg-ink hover:border-ink active:translate-y-px",
  secondary:
    "bg-paper/85 text-ink border border-line hover:bg-mist hover:border-lavender/70 active:translate-y-px",
  "solid-light":
    "bg-paper text-ink border border-paper shadow-xs hover:bg-ivory hover:border-ivory active:translate-y-px",
  "outline-light":
    "bg-transparent text-paper border border-paper/45 hover:bg-paper/12 hover:border-paper/80 active:translate-y-px",
  ghost:
    "bg-transparent text-ink border border-transparent hover:bg-mist/80",
  text:
    "bg-transparent text-primary border border-transparent px-0 min-h-0 h-auto rounded-sm underline underline-offset-4 decoration-lavender/85 hover:decoration-primary hover:text-ink",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-11 px-5 py-2 text-[0.9rem] whitespace-nowrap",
  md: "min-h-12 px-5 py-2.5 text-[0.95rem]",
  lg: "min-h-[52px] px-7 py-3 text-base",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
  } = props;

  const isText = variant === "text";
  const classes = cn(
    "inline-flex items-center justify-center gap-2 text-center font-medium tracking-[-0.005em] transition-all duration-200 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
    "disabled:opacity-55 disabled:pointer-events-none disabled:cursor-not-allowed",
    isText ? "rounded-sm" : "rounded-[12px]",
    !isText && sizeClasses[size],
    variantClasses[variant],
    className,
  );

  if (typeof props.href === "string") {
    const {
      href,
      disabled,
      variant: _variant,
      size: _size,
      className: _className,
      children: _children,
      ...linkProps
    } = props;
    void _variant;
    void _size;
    void _className;
    void _children;

    if (disabled) {
      return (
        <span
          aria-disabled="true"
          className={cn(classes, "pointer-events-none opacity-55")}
        >
          {children}
        </span>
      );
    }

    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  const {
    type = "button",
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    ...buttonProps
  } = props;
  void _variant;
  void _size;
  void _className;
  void _children;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
