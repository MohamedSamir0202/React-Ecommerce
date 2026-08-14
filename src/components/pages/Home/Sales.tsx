import LeftIcon from "../../icons/LeftIcon";
import RightIcon from "../../icons/RightIcon";
import Button from "../../ui/Button";
import ProductCard from "../../ui/ProductCard";
import { products } from "../../../services/homeServices";

export default function Sales() {
    return (
        <section className="border-b pb-10 app-container my-10">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-5 rounded-md bg-brand-primary" />
        
                    <h2 className="text-2xl text-brand-primary">
                      Today's
                    </h2>
                  </div>
        
                  <div className="mt-8 flex items-center justify-between">
                    <div className="flex items-center gap-14">
                      <h3 className="text-2xl font-bold">
                        Flash Sale
                      </h3>
        
                      <h3>
                        Hours
                      </h3>
                    </div>
        
                    <div className="flex items-center gap-4">
                      <button>
                        <LeftIcon />
                      </button>
        
                      <button>
                        <RightIcon />
                      </button>
                    </div>
                  </div>
        
                  <div className="mt-8 grid h-[320px] grid-cols-4 gap-2 overflow-hidden">
                    {products.map((product) => (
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