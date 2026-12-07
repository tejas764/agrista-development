import type { HTMLAttributes } from "react";
import { LogoMark } from "@/components/brand";

const sizes = {
  xs: "size-6",
  sm: "size-8",
  md: "size-11",
  lg: "size-14 lg:size-16",
  xl: "size-18 lg:size-20",
};

type AssistantLogoProps = HTMLAttributes<HTMLDivElement> & {
  size?: keyof typeof sizes;
  active?: boolean;
  pulse?: boolean;
  withOrb?: boolean;
};

export function AgriVistaAiLogo({
  size = "md",
  active,
  pulse,
  withOrb = true,
  className = "",
  ...props
}: AssistantLogoProps) {
  return (
    <div
      className={`relative grid shrink-0 place-items-center rounded-2xl ${sizes[size]} ${withOrb ? "shadow-sm" : ""} ${className}`}
      {...props}
    >
      <LogoMark className="size-full" decorative />
      {active && (
        <span
          aria-hidden="true"
          className={`absolute -right-0.5 -bottom-0.5 size-2.5 rounded-full bg-primary ring-2 ring-card ${pulse ? "motion-safe:animate-pulse" : ""}`}
        />
      )}
    </div>
  );
}
