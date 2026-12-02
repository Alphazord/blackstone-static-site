import { ProductCard } from "@/components/cards/ProductCard";
import { products } from "@/data/products";

type Props = {
  className?: string;
};

/** Responsive grid of all eight product tiles (1 → 2 → 3 → 4 columns). */
export function ProductGrid({ className = "" }: Props) {
  return (
    <div
      className={`grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 xl:grid-cols-4 xl:gap-8 ${className}`}
    >
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
