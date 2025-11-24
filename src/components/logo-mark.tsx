import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

export function LogoMark({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      role="img"
      aria-hidden="true"
      className={cn("h-8 w-8 text-primary", className)}
      {...props}
    >
      <circle cx="16" cy="16" r="14" fill="currentColor" opacity="0.15" />
      <path
        d="M8 18.5c0 3.6 3.6 6.5 8 6.5s8-2.9 8-6.5"
        fill="currentColor"
        opacity="0.85"
      />
      <path
        d="M10.5 15.2c1.8-2.5 3.8-3.7 5.5-3.7s3.7.7 5.5 2.1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
        opacity="0.9"
      />
      <path
        d="M18.7 7.8l1.1 2.4 2.5.2-1.9 1.6.6 2.5-2.3-1.3-2.3 1.3.6-2.5-1.9-1.6 2.5-.2z"
        fill="currentColor"
      />
    </svg>
  );
}
