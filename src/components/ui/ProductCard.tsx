import ShowIcon from "../icons/ShowIcon";
import FavoriteIcon from "../icons/FavoriteIcon";
import type { ApiProduct } from "../../types/products";

type ProductCardProps = {
  product: ApiProduct;
  onFavorite?: () => void;
  onShowDetails?: () => void;
  onAddToCart?: () => void;
  showAddToCart?: boolean;
};

export default function ProductCard({
  product,
  onFavorite,
  onShowDetails,
  onAddToCart,
  showAddToCart = false,
}: ProductCardProps) {
  return (
    <div className="min-w-0 w-full">
      <div className="relative h-[180px] w-full overflow-hidden rounded-md bg-gray-200 sm:h-[220px] lg:h-[250px]">
        <div className="absolute right-2 top-2 z-10 flex flex-col gap-2 sm:right-3 sm:top-3">
          <button
            type="button"
            onClick={onFavorite}
          >
            <FavoriteIcon />
          </button>

          <button
            type="button"
            onClick={onShowDetails}
          >
            <ShowIcon />
          </button>
        </div>

        <div className="flex h-full w-full items-center justify-center p-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-[120px] w-[140px] object-contain sm:h-[145px] sm:w-[165px] lg:h-[152px] lg:w-[172px]"
          />
        </div>

        {showAddToCart && (
          <button
            type="button"
            onClick={onAddToCart}
            className="absolute bottom-0 left-0 w-full bg-black py-2 text-xs text-white"
          >
            Add To Cart
          </button>
        )}
      </div>

      <div className="mt-2 min-w-0">
        <h3 className="truncate text-sm font-medium" title={product.title}>
          {product.title}
        </h3>

        <div className="flex min-w-0 items-center gap-2">
          <span className="text-sm font-medium text-brand-primary">
            ${product.price.toFixed(2)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="truncate font-bold text-yellow-300">
            {"★".repeat(Math.round(product.rating.rate))}
          </span>

          <span className="shrink-0 text-xs text-gray-400">
            ({product.rating.count})
          </span>
        </div>
      </div>
    </div>
  );
}