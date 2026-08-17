import bank from "../../../assets/images/bank.png";
import { useCartStore } from "../../../store/cartStore";

type CartProps = {
  paymentMethod: "bank" | "cash";
  onPaymentChange: (method: "bank" | "cash") => void;
  coupon: string;
  onCouponChange: (coupon: string) => void;
  onApplyCoupon: () => void;
  onPlaceOrder: () => void;
};

export default function Cart({
  paymentMethod,
  onPaymentChange,
  coupon,
  onCouponChange,
  onApplyCoupon,
  onPlaceOrder,
}: CartProps) {
  const items = useCartStore((state) => state.items);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="w-full pt-2 sm:pt-6 lg:w-[527px]">
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[400px] border-collapse">
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className="w-[55px] pb-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-10 w-10 object-contain"
                  />
                </td>

                <td className="pb-5 text-[12px] text-gray-800">
                  <span className="block max-w-[280px] truncate">
                    {item.title}
                  </span>

                  <span className="text-gray-400">
                    Qty: {item.quantity}
                  </span>
                </td>

                <td className="pb-5 text-right text-[12px] text-gray-800">
                  ${(item.price * item.quantity).toFixed(2)}
                </td>
              </tr>
            ))}

            <tr className="border-b border-gray-300">
              <td colSpan={2} className="py-3 text-[12px] text-gray-800">
                Subtotal:
              </td>

              <td className="py-3 text-right text-[12px] text-gray-800">
                ${subtotal.toFixed(2)}
              </td>
            </tr>

            <tr className="border-b border-gray-300">
              <td colSpan={2} className="py-3 text-[12px] text-gray-800">
                Shipping:
              </td>

              <td className="py-3 text-right text-[12px] text-gray-800">
                Free
              </td>
            </tr>

            <tr>
              <td
                colSpan={2}
                className="py-3 text-[12px] font-medium text-gray-800"
              >
                Total:
              </td>

              <td className="py-3 text-right text-[12px] font-medium text-gray-800">
                ${subtotal.toFixed(2)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-3 w-full space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <input
              type="radio"
              name="payment"
              id="bank"
              value="bank"
              checked={paymentMethod === "bank"}
              onChange={() => onPaymentChange("bank")}
              className="h-[17px] w-[17px] accent-black"
            />

            <label htmlFor="bank" className="text-[12px] text-gray-800">
              Bank
            </label>
          </div>

          <img
            src={bank}
            alt="Payment methods"
            className="h-5 w-auto object-contain"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="radio"
            name="payment"
            id="cash"
            value="cash"
            checked={paymentMethod === "cash"}
            onChange={() => onPaymentChange("cash")}
            className="h-[17px] w-[17px] accent-black"
          />

          <label htmlFor="cash" className="text-[12px] text-gray-800">
            Cash on delivery
          </label>
        </div>

        <div className="flex w-full flex-col gap-3 pt-1 sm:flex-row">
          <input
            type="text"
            value={coupon}
            onChange={(event) => onCouponChange(event.target.value)}
            placeholder="Coupon Code"
            className="h-[56px] w-full border border-gray-500 px-4 text-[12px] outline-none placeholder:text-gray-400 focus:border-gray-700 sm:w-[300px]"
          />

          <button
            type="button"
            onClick={onApplyCoupon}
            className="h-[56px] w-full rounded-sm bg-brand-primary text-[12px] text-white transition hover:bg-[#d83c3c] sm:w-[211px]"
          >
            Apply Coupon
          </button>
        </div>

        <div className="pt-1">
          <button
            type="button"
            onClick={onPlaceOrder}
            className="h-10 w-full rounded-sm bg-brand-primary text-[12px] text-white transition hover:bg-[#d83c3c] sm:w-[133px]"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}