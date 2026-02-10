import { Link } from "react-router-dom";
import "./nav.css";
import logo from './assets/cutlery.png'
function Nav() {
  return (
     <>
     <div className="rest-name">
       <img src={logo} alt="logo" className="logo"/><h1>Restaurent Menu</h1><img src={logo} alt="logo" className="logo"/>
     </div>
    <nav className="nav-motard">
    
      <Link to="/all">All</Link>
      <Link to="/pizza">Pizza</Link>
      <Link to="/sandwich">Sandwich</Link>
    </nav>
     </>
  );
}

export default Nav;
