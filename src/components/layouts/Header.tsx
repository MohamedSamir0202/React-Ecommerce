import { Link } from "react-router-dom";
import SearchIcon from "../icons/SearchIcon";
import CarIcon from "../icons/CarIcon";
import FavoriteIcon from "../icons/FavoriteIcon";
import ProfileIcon from "../icons/ProfileIcon";
import { useState } from "react";
import { useCartStore } from "../../store/cartStore";
import { useAuthStore } from "../../store/authStore";

const navLinks = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Contact",
    path: "/contact",
  },
  {
    name: "About",
    path: "/about",
  },
  {
    name: "Signup",
    path: "/signup",
  },
];

export const Header = () => {
  const cartItems = useCartStore((state) => state.items);
  const isAuth = useAuthStore((state) => state.isAuth);
  const logout = useAuthStore((state) => state.logout);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
  };

  return (
    <header className="w-full">
      <div className="hidden h-[48px] items-center justify-center bg-surface-dark text-surface-light md:flex">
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
        <nav className="py-4 md:py-10">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="flex items-center justify-center md:hidden"
              aria-label="Toggle menu"
            >
              <span className="flex flex-col gap-1.5">
                <span className="block h-0.5 w-6 bg-surface-dark" />
                <span className="block h-0.5 w-6 bg-surface-dark" />
                <span className="block h-0.5 w-6 bg-surface-dark" />
              </span>
            </button>

            <Link to="/" className="text-2xl font-bold">
              Exclusive
            </Link>

            <ul className="hidden gap-12 md:flex">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path}>{link.name}</Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 md:gap-6">
              <div className="relative hidden md:block">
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

              <Link
                to="/cart"
                className="relative flex items-center justify-center"
              >
                <CarIcon />

                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-primary px-1 text-[10px] font-medium text-white">
                    {cartCount}
                  </span>
                )}
              </Link>

              {isAuth && (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e54848] md:h-12 md:w-12"
                  >
                    <ProfileIcon />
                  </button>

                  {isMenuOpen && (
                    <div className="absolute right-0 top-[52px] z-50 w-[280px] bg-gradient-to-br from-[#aaa8ad] to-[#211a21] px-6 py-4 text-white shadow-xl md:top-[60px] md:w-[350px] md:px-8 md:py-6">
                      <Link
                        to="/account"
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-4 py-3 text-[16px] transition hover:text-gray-300 md:gap-5 md:py-4 md:text-[20px]"
                      >
                        <ProfileIcon />
                        <span>Manage My Account</span>
                      </Link>

                      <Link
                        to="#"
                        className="flex items-center gap-4 py-3 text-[16px] transition hover:text-gray-300 md:gap-5 md:py-4 md:text-[20px]"
                      >
                        <ProfileIcon />
                        <span>My Order</span>
                      </Link>

                      <Link
                        to="#"
                        className="flex items-center gap-4 py-3 text-[16px] transition hover:text-gray-300 md:gap-5 md:py-4 md:text-[20px]"
                      >
                        <ProfileIcon />
                        <span>My Cancellations</span>
                      </Link>

                      <Link
                        to="#"
                        className="flex items-center gap-4 py-3 text-[16px] transition hover:text-gray-300 md:gap-5 md:py-4 md:text-[20px]"
                      >
                        <ProfileIcon />
                        <span>My Reviews</span>
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-4 py-3 text-left text-[16px] transition hover:text-gray-300 md:gap-5 md:py-4 md:text-[20px]"
                      >
                        <ProfileIcon />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="relative mt-4 md:hidden">
            <input
              type="text"
              placeholder="Search"
              className="h-11 w-full rounded-md border border-gray-300 bg-gray-100 px-4 pr-12 outline-none focus:border-surface-dark"
            />

            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <SearchIcon />
            </button>
          </div>

          <div
            className={`overflow-hidden transition-all duration-300 md:hidden ${
              isMenuOpen
                ? "mt-4 max-h-[400px] border-t border-gray-200 pt-4"
                : "max-h-0"
            }`}
          >
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="block border-b border-gray-100 py-4 text-lg font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
};