import { Link } from "react-router-dom";
import "./Menu.css";

function Menu() {
  return (
    <nav className="menu">
      <Link to="/">Home</Link>
      <Link to="/geoprocessamento">Geoprocessamento</Link>
      <Link to="/front-end">Front-end</Link>
      <Link to="/back-end">Back-end</Link>
      <Link to="/gee">GEE</Link>
      <Link to="/turismo">Turismo</Link>
    </nav>
  );
}

export default Menu;
