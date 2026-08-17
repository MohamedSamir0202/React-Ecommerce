
import { useEffect, useState } from "react";
import LeftIcon from "../../icons/LeftIcon";
import RightIcon from "../../icons/RightIcon";
import Button from "../../ui/Button";
import ProductCard from "../../ui/ProductCard";
import { getProducts } from "../../../services/productServices";
import type { ApiProduct } from "../../../types/products";

export default function Sales() {
  const [products, setProducts] = useState<ApiProduct[]>([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchProducts();
  }, []);

  return (
    <section className="app-container my-10 border-b pb-10">
      <div className="flex items-center gap-3">
        <div className="h-9 w-4 rounded-md bg-brand-primary sm:h-10 sm:w-5" />

        <h2 className="text-xl text-brand-primary sm:text-2xl">
          Today's
        </h2>
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-6 sm:gap-14">
          <h3 className="text-xl font-bold sm:text-2xl">
            Flash Sale
          </h3>

          <h3 className="text-sm sm:text-base">
            Hours
          </h3>
        </div>

        <div className="flex items-center gap-3 self-end sm:gap-4">
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200 sm:h-10 sm:w-10"
          >
            <LeftIcon />
          </button>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 transition hover:bg-gray-200 sm:h-10 sm:w-10"
          >
            <RightIcon />
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:mt-8 sm:gap-4 lg:grid-cols-4">
        {products.slice(0, 6).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      <div className="my-8 flex justify-center sm:my-10">
        <Button text="View All Products" />
      </div>
    </section>
  );
}

