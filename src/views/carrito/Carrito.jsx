import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { Link } from "react-router-dom";
import products, { formatPrice } from "../../data/products";
import { useCart } from "../../context/CartContext";

const CarritoPage = () => {
  const { items, total, setQty, remove, clear } = useCart();

  return (
    <div className="carritoPage">
      <Navbar />
      <main className="wrap">
        <div className="page-title">
          <p className="eyebrow">Tu compra</p>
          <h1>Carrito</h1>
        </div>
        {items.length === 0 ? (
          <div className="empty">
            <h2>Tu carrito está vacío</h2>
            <p>Todavía no agregaste ninguna camisa.</p>
            <Link className="btn" to="/productos">
              Ver productos
            </Link>
          </div>
        ) : (
          <div className="cart">
            <ul className="cart-lines">
              {items.map((l) => {
                const p = products.find((x) => x.id === l.id);
                if (!p) return null;
                return (
                  <li key={l.id + l.size} className="cart-line">
                    <img className="cart-thumb" src={p.image} alt={p.name} />
                    <div className="cart-info">
                      <p className="cart-name">{p.name}</p>
                      <p className="cart-meta">
                        Talle {l.size} · {formatPrice(p.price)}
                      </p>
                    </div>
                    <div className="qty">
                      <button
                        className="qty-btn"
                        aria-label={"Restar " + p.name}
                        onClick={() => setQty(l.id, l.size, l.qty - 1)}
                      >
                        −
                      </button>
                      <span className="qty-val">{l.qty}</span>
                      <button
                        className="qty-btn"
                        aria-label={"Sumar " + p.name}
                        onClick={() => setQty(l.id, l.size, l.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <p className="cart-sub">{formatPrice(p.price * l.qty)}</p>
                    <button
                      className="cart-remove"
                      onClick={() => remove(l.id, l.size)}
                    >
                      Quitar
                    </button>
                  </li>
                );
              })}
            </ul>
            <aside className="summary" aria-label="Resumen">
              <h2>Resumen</h2>
              <div className="sum-row total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button className="btn" disabled title="Sitio de demostración">
                Finalizar compra
              </button>
              <button className="reset-link" onClick={clear}>
                Vaciar carrito
              </button>
              <p className="demoNotice">
                Este es un sitio de demostración: no se procesan pagos ni pedidos.
              </p>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CarritoPage;
