import { Link } from "react-router-dom";
import Logo from "../Logo/Logo";

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap">
      <div className="foot">
        <div>
          <Logo />
          <p>
            Las colecciones Porthos llevan en su ADN todo el conocimiento y la
            tradición de una marca histórica de la Argentina en indumentaria
            masculina.
          </p>
        </div>
        <div>
          <h2>Navegar</h2>
          <ul>
            <li><Link to="/productos">Productos</Link></li>
            <li><Link to="/carrito">Carrito</Link></li>
            <li><Link to="/contacto">Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contacto</h2>
          <ul>
            <li>contacto@porthoscamisas.com.ar</li>
            <li>Tel. 4671 4902</li>
          </ul>
        </div>
      </div>
      <p className="legal">© Porthos. Sitio de demostración, no se procesan pagos ni pedidos.</p>
    </div>
  </footer>
);

export default Footer;
