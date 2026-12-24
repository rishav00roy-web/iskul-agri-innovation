import type { Shot } from "@/lib/gallery";

/** Photo wall for the Gallery page. Photos keep their own shape, so nobody is cropped out. */
export default function Shots({ items }: { items: Shot[] }) {
  return (
    <div className="shots">
      {items.map((s) => (
        <figure className="photo" key={s.file}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/images/gallery/${s.file}-1200.webp`}
            srcSet={`/images/gallery/${s.file}-600.webp ${s.tall ? 450 : 600}w, /images/gallery/${s.file}-1200.webp ${s.tall ? 900 : 1200}w`}
            sizes="(min-width: 1000px) 360px, (min-width: 640px) 45vw, 90vw"
            alt={s.alt}
            width={s.tall ? 900 : 1200}
            height={s.tall ? 1200 : 900}
            loading="lazy"
            decoding="async"
          />
        </figure>
      ))}
    </div>
  );
}
