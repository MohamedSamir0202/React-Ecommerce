
import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav className="my-10">
      <ul className="flex items-center gap-4">
        <li>
          <Link to="/">Home</Link>
        </li>

        <span>/</span>

        <li>
          <Link to="/cart">Cart</Link>
        </li>
      </ul>
    </nav>
  );
}