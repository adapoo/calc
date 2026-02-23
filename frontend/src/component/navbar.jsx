import { Link } from "react-router-dom";

export default function Navbar({ isLoggedIn }) {
  return (
    <nav className="navbar">
      <ul>
        <li><Link to="/">Hjem</Link></li>
        <li><Link to="/about">Om oss</Link></li>
        <li>
          {isLoggedIn ? (
            <Link to="/minside">Min side</Link>
          ) : (
            <Link to="/login">Login</Link>
          )}
        </li>
      </ul>
    </nav>
  );
}