import { SITE_NAME } from "@/lib/seo";

export function LogoMark({
  className = "size-10",
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  return (
    <img
      src="/agrivista-mark.svg"
      alt={decorative ? "" : SITE_NAME}
      width={64}
      height={64}
      className={className}
    />
  );
}

export function Wordmark({ className = "text-lg" }: { className?: string }) {
  return (
    <span className={`font-display font-extrabold tracking-tight ${className}`}>{SITE_NAME}</span>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark className={compact ? "size-8" : "size-10"} decorative={!compact} />
      {!compact && <Wordmark className="text-xl" />}
    </span>
  );
}
