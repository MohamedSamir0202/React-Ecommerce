import banner from "../../../assets/images/banner.png";

export default function Side() {
    return (
        <section className="w-full border-t">
            <div className="app-container flex w-full">
                <aside className="w-[216px] shrink-0 border-r">
                    <ul className="flex flex-col gap-4 py-6 pr-4">
                        <li>Woman’s Fashion</li>
                        <li>Men’s Fashion</li>
                        <li>Electronics</li>
                        <li>Home & Lifestyle</li>
                        <li>Medicine</li>
                        <li>Sports & Outdoor</li>
                        <li>Baby’s & Toys</li>
                        <li>Groceries & Pets</li>
                        <li>Health & Beauty</li>
                    </ul>
                </aside>

                <div className="min-w-0 flex-1 pl-6 pt-6">
                    <img
                        src={banner}
                        alt="Banner"
                        className="block w-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
}