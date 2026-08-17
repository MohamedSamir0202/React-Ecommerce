
import banner from "../../../assets/images/banner.png";

export default function Side() {
  return (
    <section className="w-full border-t">
      <div className="app-container flex w-full flex-col md:flex-row">
        <aside className="w-full shrink-0 border-b md:w-[216px] md:border-b-0 md:border-r">
          <ul className="flex gap-6 overflow-x-auto py-4 md:flex-col md:gap-4 md:py-6 md:pr-4">
            <li className="shrink-0 whitespace-nowrap">Woman’s Fashion</li>
            <li className="shrink-0 whitespace-nowrap">Men’s Fashion</li>
            <li className="shrink-0 whitespace-nowrap">Electronics</li>
            <li className="shrink-0 whitespace-nowrap">Home & Lifestyle</li>
            <li className="shrink-0 whitespace-nowrap">Medicine</li>
            <li className="shrink-0 whitespace-nowrap">Sports & Outdoor</li>
            <li className="shrink-0 whitespace-nowrap">Baby’s & Toys</li>
            <li className="shrink-0 whitespace-nowrap">Groceries & Pets</li>
            <li className="shrink-0 whitespace-nowrap">Health & Beauty</li>
          </ul>
        </aside>

        <div className="min-w-0 flex-1 pt-4 md:pl-6 md:pt-6">
          <img
            src={banner}
            alt="Banner"
            className="block h-auto w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

