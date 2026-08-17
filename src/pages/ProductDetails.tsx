import { useParams } from "react-router-dom";
import { useProduct } from "../hooks/useProduct";
import { useCartStore } from "../store/cartStore";

export default function ProductDetails() {
  const addToCart = useCartStore((state) => state.addToCart);
  const { id } = useParams<{ id: string }>();

  const { product, loading, error } = useProduct(id);

  if (loading) {
    return (
      <section className="app-container px-4 py-10 sm:px-6 sm:py-16">
        <p className="text-center text-sm text-gray-500 sm:text-base">
          Loading product...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="app-container px-4 py-10 sm:px-6 sm:py-16">
        <p className="text-center text-sm text-red-500 sm:text-base">{error}</p>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="app-container px-4 py-10 sm:px-6 sm:py-16">
        <p className="text-center text-sm text-gray-500 sm:text-base">
          Product not found.
        </p>
      </section>
    );
  }

  return (
    <section className="app-container px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex min-h-[300px] w-full items-center justify-center rounded-md bg-gray-100 p-6 sm:min-h-[400px] sm:p-8 lg:min-h-[500px]">
          <img
            src={product.image}
            alt={product.title}
            className="h-auto max-h-[280px] w-full max-w-[320px] object-contain sm:max-h-[350px] sm:max-w-[400px] lg:max-h-[420px] lg:max-w-[500px]"
          />
        </div>

        <div className="flex min-w-0 flex-col">
          <h1 className="break-words text-xl font-semibold leading-7 sm:text-2xl sm:leading-8 lg:text-3xl lg:leading-10">
            {product.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="text-sm font-bold text-yellow-400 sm:text-base">
              {"★".repeat(Math.round(product.rating.rate))}
            </span>

            <span className="text-xs text-gray-500 sm:text-sm">
              ({product.rating.count} Reviews)
            </span>
          </div>

          <p className="mt-4 text-xl font-medium sm:text-2xl">
            ${product.price.toFixed(2)}
          </p>

          <p className="mt-5 text-sm leading-6 text-gray-600 sm:mt-6 sm:text-base sm:leading-7">
            {product.description}
          </p>

          <div className="mt-5 border-t pt-5 sm:mt-6 sm:pt-6">
            <p className="break-words text-sm">
              <span className="font-medium">Category:</span> {product.category}
            </p>
          </div>

          <button
  type="button"
  onClick={() => {
    console.log("Product:", product);

    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1,
    });

    console.log("Cart:", useCartStore.getState().items);
  }}
  className="mt-8 rounded-md bg-brand-primary px-8 py-3 text-sm font-medium text-white transition hover:opacity-90"
>
  Add To Cart
</button>
        </div>
      </div>
    </section>
  );
}
