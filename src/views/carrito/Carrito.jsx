import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import { Link } from "react-router-dom";
import products, { formatPrice } from "../../data/products";
import { useCart } from "../../context/CartContext";
import "./Carrito.css";

const CarritoPage = () => {
  const { items, total, setQty, remove, clear } = useCart();

  return (
    <div className="carritoPage">
      <Navbar />
      <main className="cart">
        <h2>Tu carrito</h2>
        {items.length === 0 ? (
          <p className="cart-empty">
            Todavía no agregaste nada. <Link to="/productos">Ver productos</Link>
          </p>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((l) => {
                const p = products.find((x) => x.id === l.id);
                if (!p) return null;
                return (
                  <li key={l.id + l.size} className="cart-line">
                    <img src={p.image} alt={p.name} />
                    <div className="cart-line-info">
                      <strong>{p.name}</strong>
                      <span>Talle {l.size} · {formatPrice(p.price)}</span>
                    </div>
                    <div className="cart-qty">
                      <button aria-label="Restar" onClick={() => setQty(l.id, l.size, l.qty - 1)}>−</button>
                      <span>{l.qty}</span>
                      <button aria-label="Sumar" onClick={() => setQty(l.id, l.size, l.qty + 1)}>+</button>
                    </div>
                    <div className="cart-line-total">{formatPrice(p.price * l.qty)}</div>
                    <button className="cart-remove" onClick={() => remove(l.id, l.size)}>Quitar</button>
                  </li>
                );
              })}
            </ul>
            <div className="cart-summary">
              <p>Total: <strong>{formatPrice(total)}</strong></p>
              <button className="buttons" disabled title="Sitio de demostración">
                Finalizar compra
              </button>
              <button className="cart-clear" onClick={clear}>Vaciar carrito</button>
              <p className="cart-demo">
                Este es un sitio de demostración: no se procesan pagos ni pedidos.
              </p>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CarritoPage;
