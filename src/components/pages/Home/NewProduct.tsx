import LeftIcon from "../../icons/LeftIcon";
import RightIcon from "../../icons/RightIcon";
import Button from "../../ui/Button";
import ProductCard from "../../ui/ProductCard";
import { productsNow } from "../../../services/homeServices";

export default function NewProduct() {
    return (
        <section className="border-b pb-10 app-container my-10">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-5 rounded-md bg-brand-primary" />
        
                    <h2 className="text-2xl text-brand-primary">
                      Our Products
                    </h2>
                  </div>
        
                  <div className="mt-6 flex items-center justify-between">
                    <h3 className="text-3xl">
                      Explore Our Products
                    </h3>
        
                    <div className="flex gap-2">
                      <button>
                        <LeftIcon />
                      </button>
        
                      <button>
                        <RightIcon />
                      </button>
                    </div>
                  </div>
        
                  <div className="my-10 grid grid-cols-4 gap-4">
                    {productsNow.map((product) => (
                      <ProductCard
                        key={product.id}
                        {...product}
                      />
                    ))}
                  </div>
        
                  <div className="my-10 flex justify-center">
                    <Button text="View All Products" />
                  </div>
                </section>
    )
}