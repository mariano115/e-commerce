import { Link } from "react-router-dom";

// Brand mark. When the official logo file is available, drop it in
// src/images/logo.png and render <img src={logo} alt="Porthos" /> here.
const Logo = () => (
  <Link className="logo" to="/" aria-label="Porthos, ir al inicio">
    Porthos<span>camisería</span>
  </Link>
);

export default Logo;
