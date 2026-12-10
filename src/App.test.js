import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.localStorage.clear();
  window.history.pushState({}, "", "/productos");
});

test("products page lists the demo catalog and filters by search", () => {
  render(<App />);
  expect(screen.getAllByText("Agregar")).toHaveLength(8);

  fireEvent.change(screen.getByLabelText("Buscar"), { target: { value: "floral" } });
  expect(screen.getAllByText("Agregar")).toHaveLength(1);
  expect(screen.getByText("Camisa Floral Azul")).toBeInTheDocument();

  fireEvent.change(screen.getByLabelText("Buscar"), { target: { value: "zzz" } });
  expect(screen.getByText(/No hay camisas/)).toBeInTheDocument();
});

test("adding a shirt updates the cart count and persists it", () => {
  render(<App />);
  expect(screen.getByText("Carrito")).toBeInTheDocument();

  fireEvent.click(screen.getAllByText("Agregar")[0]);
  expect(screen.getByText("Carrito (1)")).toBeInTheDocument();

  const saved = JSON.parse(window.localStorage.getItem("porthos-cart"));
  expect(saved).toEqual([{ id: "blanca-vestir", size: "M", qty: 1 }]);
});
