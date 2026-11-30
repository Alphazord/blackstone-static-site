import Image from "next/image";

export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

type Props = {
  images: readonly GalleryImage[];
  caption: string;
  heading: string;
  headingId: string;
  as?: "h2" | "h3";
};

/**
 * Company-supplied product photographs. Kept deliberately small (≤ 420 px)
 * because the source photographs are low resolution; never rendered full bleed.
 */
export function ProductGallery({
  images,
  caption,
  heading,
  headingId,
  as: Tag = "h2",
}: Props) {
  return (
    <div>
      <Tag id={headingId} className="text-3xl leading-[1.05] font-semibold sm:text-4xl lg:text-5xl">
        {heading}
      </Tag>
      <span
        aria-hidden="true"
        className="mt-3 block h-[3px] w-12 bg-[var(--color-gold)]"
      />
      <div className="mt-6 flex flex-wrap gap-5 sm:gap-6">
        {images.map((image) => (
          <figure key={image.src} className="w-full max-w-[420px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] bg-[var(--color-ivory)]">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width:640px) 420px, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        ))}
      </div>
      <p className="mt-5 max-w-[65ch] text-sm leading-relaxed text-[var(--color-muted)]">
        {caption}
      </p>
    </div>
  );
}
