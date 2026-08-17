
import LeftIcon from "../../icons/LeftIcon";
import RightIcon from "../../icons/RightIcon";
import Button from "../../ui/Button";
import ProductCard from "../../ui/ProductCard";
import { useProducts } from "../../../hooks/useProducts";
export default function NewProduct() {
  const { products, loading, error } = useProducts();
  
    if (loading) return <h2>Loading...</h2>;
    if (error) return <h2>{error}</h2>;

  return (
    <section className="app-container my-10 border-b pb-10">
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="h-9 w-4 rounded-md bg-brand-primary sm:h-10 sm:w-5" />

        <h2 className="text-xl text-brand-primary sm:text-2xl">Our Products</h2>
      </div>

      <div className="mt-6 flex flex-col gap-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="text-2xl font-medium sm:text-3xl">
          Explore Our Products
        </h3>

        <div className="flex gap-3 self-end sm:gap-4">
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

      <div className="my-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="my-8 flex justify-center sm:my-10">
        <Button text="View All Products" />
      </div>
    </section>
  );
}
