import Image from "next/image";
import { ArrowIcon } from "@/components/ui/JsonLd";
import type { Product } from "@/data/products";

type Props = {
  product: Product;
  showImage?: boolean;
};

/** Single product tile: number, name and an enquiry action. */
export function ProductCard({ product, showImage = true }: Props) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-gold)] hover:shadow-[var(--shadow-card)]">
      {showImage ? (
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-ivory)]">
          <Image
            src={product.image}
            alt={product.imageAlt}
            width={1200}
            height={900}
            sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-5">
        <span className="font-body text-xs font-semibold tracking-[0.18em] text-[var(--color-gold-strong)]">
          {product.id}
        </span>
        <h3 className="mt-2 text-xl leading-tight font-semibold break-words lg:text-2xl">
          {product.name}
        </h3>
        <div className="flex-1" />
        <a
          href={`/contact?product=${product.slug}`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--color-gold-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--color-ink)] hover:underline"
        >
          Enquire about {product.name}
          <ArrowIcon />
        </a>
      </div>
    </article>
  );
}
