import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * shadcn/ui 风格的按钮（Button）。
 * 仅保留本项目用到的三种样式：主按钮（朱砂红）、描边按钮、幽灵按钮。
 */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const variantClass: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-cinnabar text-white shadow-sm hover:bg-cinnabar-deep focus-visible:outline-cinnabar",
  outline:
    "border border-ink/20 bg-transparent text-ink hover:border-bronze hover:text-bronze focus-visible:outline-bronze",
  ghost:
    "bg-transparent text-ink-soft hover:bg-ink/5 hover:text-ink focus-visible:outline-ink/30",
};

const sizeClass: Record<NonNullable<ButtonProps["size"]>, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-base",
  lg: "h-12 px-6 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50",
        variantClass[variant],
        sizeClass[size],
        className,
      )}
      {...props}
    />
  );
}

/** 按钮样式的链接（如下载按钮），与 Button 保持一致的外观。 */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: Omit<ButtonProps, "type"> &
  React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        variantClass[variant],
        sizeClass[size],
        className,
      )}
      {...props}
    />
  );
}
