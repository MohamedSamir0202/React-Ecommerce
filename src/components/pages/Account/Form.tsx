export default function Form() {
  return (
    <div className="w-[870px] h-[630px] shadow-md rounded-md">
      <div className="py-10 px-20">
        <h2 className="text-2xl font-semibold text-brand-primary">
          Edit Your Profile
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-9">
          <div>
            <label>First Name</label>
            <input
              type="text"
              defaultValue="Md"
              className="h-[50px] w-full rounded-md border-0 bg-[#f5f5f5] px-3 text-xs text-gray-500 outline-none"
            />
          </div>
          <div>
            <label>Last Name</label>
            <input
              type="text"
              defaultValue="Rimel"
              className="h-[50px] w-full rounded-[3px] border-0 bg-[#f5f5f5] px-3 text-xs text-gray-500 outline-none"
            />
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-9">
          <div>
            <label>Email</label>
            <input
              type="email"
              defaultValue="rimelllll@gmail.com"
              className="h-[50px] w-full rounded-[3px] border-0 bg-[#f5f5f5] px-3 text-xs text-gray-500 outline-none"
            />
          </div>
          <div>
            <label>Address</label>
            <input
              type="text"
              defaultValue="Kingston, 5236, United State"
              className="h-[50px] w-full rounded-[3px] border-0 bg-[#f5f5f5] px-3 text-xs text-gray-500 outline-none"
            />
          </div>
        </div>
        <div className="mt-5">
          <label>Password Changes</label>
          <div className="flex flex-col gap-3">
            <input
              type="password"
              placeholder="Current Password"
              className="h-[50px] w-full rounded-[3px] border-0 bg-[#f5f5f5] px-3 text-xs text-gray-500 outline-none placeholder:text-gray-500"
            />
            <input
              type="password"
              placeholder="New Password"
              className="h-[50px] w-full rounded-[3px] border-0 bg-[#f5f5f5] px-3 text-xs text-gray-500 outline-none placeholder:text-gray-500"
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              className="h-[50px] w-full rounded-[3px] border-0 bg-[#f5f5f5] px-3 text-xs text-gray-500 outline-none placeholder:text-gray-500"
            />
          </div>
        </div>
        <div className="mt-[24px] flex items-center justify-end gap-6">
          <button
            type="button"
            className="text-xs font-medium text-black transition hover:opacity-70"
          >
            Cancel
          </button>
          <button
            type="button"
            className="h-[42px] w-[160px] rounded-[3px] bg-brand-primary text-xs font-medium text-white transition hover:opacity-90"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
