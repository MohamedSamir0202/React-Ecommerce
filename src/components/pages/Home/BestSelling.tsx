import Button from "../../ui/Button";
import ProductCard from "../../ui/ProductCard";
import { bestSellingProducts } from "../../../services/homeServices";

export default function BestSelling() {
    return (
        <section className="border-b pb-10 app-container my-10">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-5 rounded-md bg-brand-primary" />
        
                    <h2 className="text-2xl text-brand-primary">
                      This Month
                    </h2>
                  </div>
        
                  <div className="mt-6 flex items-center justify-between">
                    <h3 className="text-3xl">
                      Best Selling Products
                    </h3>
        
                    <Button text="View All" />
                  </div>
        
                  <div className="my-10 grid grid-cols-4 gap-4">
                    {bestSellingProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        {...product}
                      />
                    ))}
                  </div>
                </section>
    )
}