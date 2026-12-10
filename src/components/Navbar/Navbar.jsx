import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import Logo from "../Logo/Logo";

const Navbar = () => {
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Logo />
        <nav aria-label="Principal">
          <ul>
            <li>
              <NavLink exact to="/" activeClassName="is-active">
                Nosotros
              </NavLink>
            </li>
            <li>
              <NavLink to="/productos" activeClassName="is-active">
                Productos
              </NavLink>
            </li>
            <li>
              <NavLink to="/contacto" activeClassName="is-active">
                Contacto
              </NavLink>
            </li>
            <li>
              <NavLink to="/carrito" activeClassName="is-active">
                Carrito
                {count > 0 && (
                  <span
                    className="badge"
                    aria-label={count + (count === 1 ? " producto" : " productos")}
                  >
                    {count}
                  </span>
                )}
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
