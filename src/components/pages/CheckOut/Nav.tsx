import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="mb-8 overflow-x-auto sm:mb-14">
      <ul className="flex min-w-max items-center gap-2 text-sm sm:gap-4 sm:text-base">
        <li>
          <Link to="#">Account</Link>
        </li>

        <span>/</span>

        <li>
          <Link to="#">My Account</Link>
        </li>

        <span>/</span>

        <li>
          <Link to="#">Product</Link>
        </li>

        <span>/</span>

        <li>
          <Link to="/cart">View Cart</Link>
        </li>

        <span>/</span>

        <li>
          <Link to="/checkout">Checkout</Link>
        </li>
      </ul>
    </nav>
  );
}