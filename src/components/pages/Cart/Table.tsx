
import { Link } from "react-router-dom";
import { useCartStore } from "../../../store/cartStore";

export default function Table() {
  const items = useCartStore((state) => state.items);
  console.log("Table items:", items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );
  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );

  if (items.length === 0) {
    return (
      <div className="w-full">
        <div className="rounded-sm px-5 py-10 text-center shadow-md">
          <p className="text-sm text-gray-500">
            Your cart is empty.
          </p>

          <Link
            to="/"
            className="mt-5 inline-block bg-brand-primary px-7 py-2.5 text-sm text-white transition hover:opacity-90"
          >
            Return To Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[600px]">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-sm px-5 py-5 shadow-md">
          <div>Product</div>
          <div>Price</div>
          <div>Quantity</div>
          <div className="text-right">Subtotal</div>
        </div>

        {items.map((item) => (
          <div
            key={item.id}
            className="mt-4 grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-sm px-5 py-5 shadow-md"
          >
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => removeFromCart(item.id)}
                  className="absolute -left-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white"
                >
                  ×
                </button>

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-12 w-12 object-contain"
                />
              </div>

              <span
                className="max-w-[180px] truncate text-[12px] text-gray-700"
                title={item.title}
              >
                {item.title}
              </span>
            </div>

            <div className="text-[12px] text-gray-700">
              ${item.price.toFixed(2)}
            </div>

            <div>
              <select
                value={item.quantity}
                onChange={(event) => {
                  const quantity = Number(event.target.value);

                  if (quantity > item.quantity) {
                    for (let i = item.quantity; i < quantity; i++) {
                      increaseQuantity(item.id);
                    }
                  }

                  if (quantity < item.quantity) {
                    for (let i = item.quantity; i > quantity; i--) {
                      decreaseQuantity(item.id);
                    }
                  }
                }}
                className="h-8 w-12 rounded border border-gray-300 bg-white px-1 text-[11px] outline-none focus:border-gray-500"
              >
                {Array.from({ length: 10 }, (_, index) => index + 1).map(
                  (quantity) => (
                    <option key={quantity} value={quantity}>
                      {String(quantity).padStart(2, "0")}
                    </option>
                  )
                )}
              </select>
            </div>

            <div className="text-right text-[12px] text-gray-700">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/"
            className="w-full border border-gray-400 bg-white px-7 py-2.5 text-center transition hover:bg-gray-50 sm:w-auto"
          >
            Return To Shop
          </Link>

          <button
            type="button"
            className="w-full border border-gray-400 bg-white px-7 py-2.5 transition hover:bg-gray-50 sm:w-auto"
          >
            Update Cart
          </button>
        </div>
      </div>
    </div>
  );
}
