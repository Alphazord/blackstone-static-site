import type { SVGProps } from "react";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/JsonLd";
import type { Product } from "@/data/products";
import {
  Flame,
  Droplet,
  Ship,
  Lamp,
  Gauge,
  Fuel,
  FlaskConical,
} from "lucide-react";

type Props = {
  product: Product;
};

/** Lucide icon used per product, keyed by product slug. */
const PRODUCT_ICONS: Record<string, React.ComponentType<SVGProps<SVGSVGElement>>> =
  {
    "furnace-oil": Flame,
    mto: Droplet,
    mho: Ship,
    sulphur: Droplet,
    "fuel-oil": Lamp,
    "10-ppm": Gauge,
    ldo: Fuel,
    "aromatic-products": FlaskConical,
  };

/** Single product tile: number, name and an enquiry action. */
export function ProductCard({ product }: Props) {
  const Icon = PRODUCT_ICONS[product.slug] ?? FlaskConical;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)] bg-white transition-[border-color,box-shadow] duration-150 hover:border-[var(--color-gold)] hover:shadow-[var(--shadow-card)]">
      <div className="flex-shrink-0 h-20 w-full flex items-center justify-center rounded-xl bg-[var(--color-ivory)] mb-4">
        <Icon className="h-12 w-12 text-[var(--color-gold-strong)]" aria-hidden="true" />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <span className="font-body text-xs font-semibold tracking-[0.18em] text-[var(--color-gold-strong)]">
          {product.id}
        </span>
        <h3 className="mt-2 text-xl leading-tight font-semibold break-words lg:text-2xl">
          {product.name}
        </h3>
        <div className="flex-1" />
        <Link
          href={`/contact/?product=${product.slug}`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--color-gold-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--color-ink)] hover:underline"
        >
          Enquire about {product.name}
          <ArrowIcon />
        </Link>
      </div>
    </article>
  );
}
