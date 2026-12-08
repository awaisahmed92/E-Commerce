import Link from "next/link";
import { formatMoney } from "@/lib/utils";
import WishlistButton from "./WishlistButton";
import QuickAddButton from "./QuickAddButton";

export default function ProductCard({ product, priority = false }: { product: any; priority?: boolean }) {
  const img = product.images?.[0]?.url;
  const img2 = product.images?.[1]?.url;
  const price = product.price;
  const outOfStock = !product.inStock;

  return (
    <div className="group relative flex flex-col bg-white">
      <div className="relative aspect-square overflow-hidden bg-[#f6f6f6]">
        <Link href={`/product/${product.slug}`} aria-label={product.name}>
          {img ? (
            <img
              src={img}
              alt={product.images?.[0]?.alt || product.name}
              loading={priority ? "eager" : "lazy"}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid h-full w-full place-items-center text-sm text-black/30">Khairpur Dates</div>
          )}
          {img2 && (
            <img
              src={img2}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {price.discountPercent > 0 && <span className="badge-sale">−{price.discountPercent}%</span>}
          {product.isNewArrival && price.discountPercent <= 0 && <span className="badge-new">New</span>}
          {outOfStock && <span className="badge bg-[#53555a] text-white">Sold out</span>}
        </div>

        <div className="absolute right-3 top-3 opacity-0 transition-opacity group-hover:opacity-100 max-lg:opacity-100">
          <WishlistButton productId={product.id} />
        </div>

        <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 group-hover:translate-y-0 max-lg:hidden">
          <QuickAddButton
            product={{ id: product.id, slug: product.slug, inStock: product.inStock, hasVariants: product.hasVariants }}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 pt-4">
        <Link href={`/product/${product.slug}`} className="text-[15px] leading-snug text-[#4e5156] hover:text-crimson">
          {product.name}
        </Link>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="text-[15px]">{formatMoney(price.final)}</span>
          {price.final < price.base && (
            <span className="text-[13px] text-black/35 line-through">{formatMoney(price.base)}</span>
          )}
        </div>
      </div>
    </div>
  );
}
