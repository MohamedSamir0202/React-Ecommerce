import { Link } from "react-router-dom";
import SearchIcon from "../icons/SearchIcon";
import CarIcon from "../icons/CarIcon";
import FavoriteIcon from "../icons/FavoriteIcon";

export const Header = () => {
    return (
        <header className="w-full">
            <div className="flex h-[48px] items-center justify-center bg-surface-dark text-surface-light">
                <p>
                    Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
                    <span>
                        <a href="#" className="px-2 font-bold">
                            ShopNow
                        </a>
                    </span>
                </p>
            </div>

            <div className="app-container">
                <nav className="flex items-center justify-between py-6">
                    <Link to="/" className="text-2xl font-bold">
                        Exclusive
                    </Link>

                    <ul className="flex gap-12">
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/contact">Contact</Link>
                        </li>
                        <li>
                            <Link to="/about">About</Link>
                        </li>
                        <li>
                            <Link to="/signup">Signup</Link>
                        </li>
                    </ul>

                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search"
                                className="rounded-md border border-surface-dark px-2 py-1"
                            />

                            <button
                                type="button"
                                className="absolute right-2 top-1/2 -translate-y-1/2"
                            >
                                <SearchIcon />
                            </button>
                        </div>

                        <button type="button">
                            <FavoriteIcon />
                        </button>

                        <button type="button">
                            <CarIcon />
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
};