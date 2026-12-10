import { Link } from "react-router-dom";

// Brand mark: the name set in the brand's gothic face (src/Fonts/Old English.ttf).
const Logo = () => (
  <Link className="logo" to="/" aria-label="Porthos, ir al inicio">
    Porthos<span>camisería</span>
  </Link>
);

export default Logo;
