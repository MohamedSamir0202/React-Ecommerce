
import photo from "../../../assets/images/photo.png";

export default function Table() {
  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[600px]">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-sm px-5 py-5 shadow-md">
          <div>Product</div>
          <div>Price</div>
          <div>Quantity</div>
          <div className="text-right">Subtotal</div>
        </div>

        <div className="mt-4 grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-sm px-5 py-5 shadow-md">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <button
                type="button"
                className="absolute -left-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white"
              >
                ×
              </button>

              <img
                src={photo}
                alt="Product"
                className="h-12 w-12 object-contain"
              />
            </div>

            <span className="text-[12px] text-gray-700">
              Product 1
            </span>
          </div>

          <div className="text-[12px] text-gray-700">$20</div>

          <div>
            <select
              defaultValue="2"
              className="h-8 w-10 rounded border border-gray-300 bg-white px-1 text-[11px] outline-none focus:border-gray-500"
            >
              <option value="1">01</option>
              <option value="2">02</option>
              <option value="3">03</option>
              <option value="4">04</option>
            </select>
          </div>

          <div className="text-right text-[12px] text-gray-700">
            $40
          </div>
        </div>

        <div className="mt-4 grid grid-cols-[2fr_1fr_1fr_1fr] items-center rounded-sm px-5 py-5 shadow-md">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <button
                type="button"
                className="absolute -left-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white"
              >
                ×
              </button>

              <img
                src={photo}
                alt="Product"
                className="h-12 w-12 object-contain"
              />
            </div>

            <span className="text-[12px] text-gray-700">
              Product 2
            </span>
          </div>

          <div className="text-[12px] text-gray-700">$30</div>

          <div>
            <select
              defaultValue="1"
              className="h-8 w-10 rounded border border-gray-300 bg-white px-1 text-[11px] outline-none focus:border-gray-500"
            >
              <option value="1">01</option>
              <option value="2">02</option>
              <option value="3">03</option>
              <option value="4">04</option>
            </select>
          </div>

          <div className="text-right text-[12px] text-gray-700">
            $30
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            className="w-full border border-gray-400 bg-white px-7 py-2.5 transition hover:bg-gray-50 sm:w-auto"
          >
            Return To Shop
          </button>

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
