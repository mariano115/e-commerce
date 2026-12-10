import { Link } from "react-router-dom";
import lisa from "../../images/catalogHome/lisa.webp";
import ratier from "../../images/catalogHome/ratier.webp";
import sport from "../../images/catalogHome/sport.webp";

const categories = [
  { name: "Vestir", text: "Lisas y clásicas para todos los días.", image: lisa },
  { name: "Sport", text: "Rayas y texturas, más relajadas.", image: ratier },
  { name: "Estampadas", text: "Estampados chicos y florales.", image: sport },
];

const HomeCatalog = () => (
  <section className="section" aria-labelledby="cat-title">
    <div className="section-head">
      <h2 id="cat-title">Tres formas de vestir camisa</h2>
      <Link className="text-link" to="/productos">
        Ver todo el catálogo
      </Link>
    </div>
    <ul className="cats">
      {categories.map((c, i) => (
        <li key={c.name}>
          <Link
            className="cat"
            to={"/productos?categoria=" + encodeURIComponent(c.name)}
          >
            <span className="cat-num">0{i + 1}</span>
            <div className="cat-media">
              <img src={c.image} alt="" />
            </div>
            <h3>{c.name}</h3>
            <p>{c.text}</p>
            <span className="more">Ver camisas →</span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
);

export default HomeCatalog;
