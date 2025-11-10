
import { cn } from "@/lib/utils";
import React from "react";

export function Logo({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("h-6 w-6", className)}
      {...props}
    >
      <path d="M6 20V12" />
      <path d="M18 20V12" />
      <path d="M6 12h12" />
      <path d="M12 4v8" />
      <path d="M12 12L8 8" />
      <path d="M12 12l4-4" />
      <path d="M4 20h16" />
    </svg>
  );
}
