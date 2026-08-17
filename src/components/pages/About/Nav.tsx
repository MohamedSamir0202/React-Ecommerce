import { Link } from "react-router-dom";

export default function Nav() {
  return (
    <nav>
      <ul className="flex gap-4">
        <li>
          <Link to="/">Home</Link>
        </li>
        <span>/</span>
        <li>
          <Link to="/about">About</Link>
        </li>
      </ul>
    </nav>
  );
}
