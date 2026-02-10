import { Link } from "react-router-dom";
import "./nav.css";

function Nav() {
  return (
    <nav className="nav-motard">
      <Link to="/all">All</Link>
      <Link to="/pizza">Pizza</Link>
      <Link to="/sandwich">Sandwich</Link>
    </nav>
  );
}

export default Nav;
