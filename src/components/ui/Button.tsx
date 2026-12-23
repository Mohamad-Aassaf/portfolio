import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 font-medium transition duration-300 disabled:opacity-60";

const variants = {
  primary: "bg-blue text-white hover:bg-[#1d4fd0]",
  secondary: "border border-muted/40 text-text hover:border-sky hover:text-sky",
};

export function buttonClass(variant: keyof typeof variants = "primary") {
  return `${base} ${variants[variant]}`;
}

export function ButtonLink({
  variant,
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof variants }) {
  return <a {...props} className={`${buttonClass(variant)} ${className}`} />;
}
