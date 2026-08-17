export default function Cart() {
  return (
    <div>
      <aside className="w-[180px] shrink-0">
        <div>
          <h2 className="text-sm font-medium text-black ">Manage My Account</h2>
          <div className="mt-4 flex flex-col gap-3 pl-6">
            <button className="text-left text-sm text-brand-primary">
              My Profile
            </button>
            <button className="text-left text-sm text-gray-500 transition hover:text-black">
              Address Book
            </button>
            <button className="text-left text-sm text-gray-500 transition hover:text-black">
              My Payment Options
            </button>
          </div>
        </div>
        <div className="mt-7">
          <h2 className="text-sm font-medium text-black"> My Orders </h2>
          <div className="mt-4 flex flex-col gap-3 pl-6">
            <button className="text-left text-sm text-gray-500 transition hover:text-black">
              My Returns
            </button>
            <button className="text-left text-sm text-gray-500 transition hover:text-black">
              My Cancellations
            </button>
          </div>
        </div>
        <div className="mt-6">
          <button className="text-sm font-medium text-black">
            My WishList
          </button>
        </div>
      </aside>
    </div>
  );
}
