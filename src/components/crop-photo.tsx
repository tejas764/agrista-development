import type { Crop } from "@/lib/crops";

/** The adjacent localized crop name supplies the accessible label. */
export function CropPhoto({ crop, className = "" }: { crop: Crop; className?: string }) {
  return (
    <img
      src={`/crops/${crop.id}.webp`}
      alt=""
      width={240}
      height={240}
      loading="lazy"
      decoding="async"
      className={`crop-photo ${className}`}
    />
  );
}
