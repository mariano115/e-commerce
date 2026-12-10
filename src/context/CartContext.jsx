import React, { createContext, useContext, useEffect, useReducer } from "react";
import { cartReducer, cartCount, cartTotal } from "./cartReducer";
import products from "../data/products";

const STORAGE_KEY = "porthos-cart";
const CartContext = createContext(null);

const load = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [items, dispatch] = useReducer(cartReducer, [], load);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      // storage unavailable (private mode): the cart still works in memory
    }
  }, [items]);

  const value = {
    items,
    count: cartCount(items),
    total: cartTotal(items, products),
    add: (id, size) => dispatch({ type: "add", id, size }),
    setQty: (id, size, qty) => dispatch({ type: "setQty", id, size, qty }),
    remove: (id, size) => dispatch({ type: "remove", id, size }),
    clear: () => dispatch({ type: "clear" }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
