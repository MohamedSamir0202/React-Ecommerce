import { Link } from "react-router-dom";
import { useCartStore } from "../../../store/cartStore";

export default function Checkout() {
  const items = useCartStore((state) => state.items);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="mb-20 mt-10 flex flex-col gap-10 lg:mb-[140px] lg:flex-row lg:items-start lg:justify-between">
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
        <input
          type="text"
          placeholder="Coupon Code"
          className="h-14 w-full rounded-sm border border-gray-400 px-3 outline-none sm:w-[300px]"
        />

        <button
          type="button"
          className="h-14 w-full rounded-sm bg-brand-primary px-7 text-white sm:w-auto"
        >
          Apply Coupon
        </button>
      </div>

      <div className="w-full rounded-sm border border-gray-700 bg-white px-4 py-5 sm:w-[400px] lg:w-[335px]">
        <h3 className="mb-5 font-semibold">Cart Totals</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between border-b pb-3">
            <span>Subtotal:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex items-center justify-between border-b pb-3">
            <span>Shipping:</span>
            <span>Free</span>
          </div>

          <div className="flex items-center justify-between">
            <span>Total:</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </div>

        <Link
  to="/checkout"
  className="mx-auto mt-5 block w-full rounded-sm bg-brand-primary px-8 py-3 text-center text-surface-light sm:w-auto"
>
  Proceed to Checkout
</Link>
      </div>
    </div>
  );
}
