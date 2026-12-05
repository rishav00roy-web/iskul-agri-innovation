import { IMAGES, type Slot } from "@/lib/site";

/** Responsive photo from /public/images/<slot>-800.webp and -1600.webp. Replace files by filename. */
export default function Photo({ slot, priority = false, className = "", caption = true }: { slot: Slot; priority?: boolean; className?: string; caption?: boolean }) {
  const { alt, placeholder } = IMAGES[slot];
  return (
    <figure className={`photo ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${slot}-1600.webp`}
        srcSet={`/images/${slot}-800.webp 800w, /images/${slot}-1600.webp 1600w`}
        sizes="(min-width: 900px) 560px, 100vw"
        alt={alt}
        width={1600}
        height={900}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : {})}
      />
      {placeholder && caption && <figcaption>Placeholder image. Replace images/{slot}-*.webp</figcaption>}
    </figure>
  );
}
