
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";

export default function Error404() {
  return (
    <div className="app-container">
      <nav className="my-6 sm:my-10">
        <ul className="flex items-center gap-3 text-sm sm:gap-4 sm:text-base">
          <li>
            <Link to="/">Home</Link>
          </li>

          <span>/</span>

          <li>
            <Link to="/error404">404Error</Link>
          </li>
        </ul>
      </nav>

      <div className="my-24 flex flex-col items-center gap-4 text-center sm:my-32 lg:mt-[140px] lg:mb-[276px]">
        <h2 className="text-4xl sm:text-5xl">
          404 Not Found
        </h2>

        <p className="mb-6 text-sm sm:mb-10 sm:text-base">
          Your visited page not found. You may go home page.
        </p>

        <Button text="Back to home page" />
      </div>
    </div>
  );
}
