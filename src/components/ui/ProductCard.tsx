import ShowIcon from "../icons/ShowIcon";
import FavoriteIcon from "../icons/FavoriteIcon";

type ProductCardProps = {
  img: string;
  title: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  isNew?: boolean;
  rating: number;
  reviews: number;

  onFavorite?: () => void;
  onShowDetails?: () => void;
  onAddToCart?: () => void;

  showAddToCart?: boolean;
};

export default function ProductCard({
  img,
  title,
  price,
  oldPrice,
  discount,
  isNew,
  rating,
  reviews,
  onFavorite,
  onShowDetails,
  onAddToCart,
  showAddToCart = false,
}: ProductCardProps) {
  return (
    <div>

      <div className="relative h-[250px] w-[270px] overflow-hidden rounded-md bg-gray-200">

        {discount !== undefined && (
          <span className="absolute left-3 top-3 z-10 rounded-sm bg-brand-primary px-2 py-1 text-[10px] text-white">
            -{discount}%
          </span>
        )}

        {isNew && (
          <span className="absolute left-3 top-3 z-10 rounded-sm bg-brand-active px-2 py-1 text-[10px] text-white">
            Naw
          </span>
        )}

        <div
          className={`absolute top-3 z-10 flex flex-col gap-2 ${
            discount !== undefined ? "right-3" : "right-3"
          }`}
        >
          <button onClick={() => onFavorite?.()}>
            <FavoriteIcon />
          </button>

          <button onClick={() => onShowDetails?.()}>
            <ShowIcon />
          </button>
        </div>

        <div className="flex h-full w-full items-center justify-center">
          <img
            src={img}
            alt={title}
            className="h-[152px] w-[172px] object-contain"
          />
        </div>

        {showAddToCart && (
          <button
            onClick={() => onAddToCart?.()}
            className="absolute bottom-0 left-0 w-full bg-black py-2 text-xs text-white"
          >
            Add To Cart
          </button>
        )}
      </div>

      <div className="mt-2">

        <h3 className="truncate text-sm font-medium">
          {title}
        </h3>

        <div className="flex items-center gap-2">

          <span className="text-sm font-medium text-brand-primary">
            ${price}
          </span>

          {oldPrice !== undefined && (
            <span className="text-sm font-medium text-gray-400 line-through">
              ${oldPrice}
            </span>
          )}

        </div>

        <div className="flex items-center gap-2">

          <span className="font-bold text-yellow-300">
            {"★".repeat(Math.round(rating))}
          </span>

          <span className="text-xs text-gray-400">
            ({reviews})
          </span>

        </div>

      </div>
    </div>
  );
}