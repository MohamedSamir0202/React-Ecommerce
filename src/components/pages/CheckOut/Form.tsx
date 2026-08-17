export default function Form() {
  return (
    <div className="w-full">
      <form className="space-y-5">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            First Name<span className="text-brand-primary">*</span>
          </label>

          <input
            type="text"
            id="name"
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Company Name
          </label>

          <input
            type="text"
            id="company"
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="streetAddress"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Street Address<span className="text-brand-primary">*</span>
          </label>

          <input
            type="text"
            id="streetAddress"
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="apartment"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Apartment, floor, etc. (optional)
          </label>

          <input
            type="text"
            id="apartment"
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="townAddress"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Town/City<span className="text-brand-primary">*</span>
          </label>

          <input
            type="text"
            id="townAddress"
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="state"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            State<span className="text-brand-primary">*</span>
          </label>

          <input
            type="text"
            id="state"
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Phone Number<span className="text-brand-primary">*</span>
          </label>

          <input
            type="tel"
            id="phone"
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-[12px] text-gray-400"
          >
            Email Address<span className="text-brand-primary">*</span>
          </label>

          <input
            type="email"
            id="email"
            className="h-[50px] w-full rounded-sm border-none bg-[#f5f5f5] px-3 text-sm outline-none focus:ring-1 focus:ring-gray-300"
          />
        </div>

        <div className="flex items-start gap-3 pt-1">
          <input
            type="checkbox"
            id="saveInfo"
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-brand-primary"
          />

          <label
            htmlFor="saveInfo"
            className="cursor-pointer text-[12px] leading-5 text-gray-700"
          >
            Save this information for faster check-out next time
          </label>
        </div>
      </form>
    </div>
  );
}