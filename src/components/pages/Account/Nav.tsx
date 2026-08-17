import { Link } from "react-router-dom"

export default function Nav() {
    return (

          <nav className="my-10 flex justify-between items-center">
            <ul className="flex gap-4">
              <li>
                <Link to="/">Home</Link>
              </li>
              <span>/</span>
              <li>
                <Link to="/account">Account</Link>
              </li>
                </ul>
                <div>
            <p className="text-2xl">
              Welcome! <span className="text-brand-primary">User</span>
            </p>
          </div>
          </nav>

          
    )
}