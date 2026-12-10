import { Link } from "react-router-dom";
import products from "../../data/products";

const featured = products.find((p) => p.id === "lisa-marino");

const Hero = () => (
  <section className="hero" aria-labelledby="hero-title">
    <div>
      <p className="eyebrow">Camisas para hombre · Desde hace más de 30 años</p>
      <h1 id="hero-title">
        Camisas de hombre, <em>hechas con oficio.</em>
      </h1>
      <p className="lede">
        Fabricamos camisas de vestir y sport para comercios de Buenos Aires, GBA
        y todo el país. Calidad, diseño y una tradición que se renueva en cada
        colección.
      </p>
      <div className="hero-actions">
        <Link className="btn" to="/productos">
          Ir al catálogo
        </Link>
        <Link className="text-link" to="/contacto">
          Consultar venta mayorista
        </Link>
      </div>
    </div>
    <figure className="hero-figure">
      <div className="hero-plate">
        <img src={featured.image} alt={featured.name} />
      </div>
      <figcaption>
        <b>{featured.name}</b>
        <span>Colección actual</span>
      </figcaption>
    </figure>
  </section>
);

export default Hero;
