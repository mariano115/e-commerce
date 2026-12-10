import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.localStorage.clear();
  window.history.pushState({}, "", "/productos");
});

test("products page lists the demo catalog and filters by search", () => {
  render(<App />);
  expect(screen.getAllByText("Agregar")).toHaveLength(8);
  expect(screen.getByRole("status")).toHaveTextContent("8 camisas");

  fireEvent.change(screen.getByLabelText("Buscar"), { target: { value: "floral" } });
  expect(screen.getAllByText("Agregar")).toHaveLength(1);
  expect(screen.getByText("Camisa Floral Azul")).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("1 camisa");

  fireEvent.change(screen.getByLabelText("Buscar"), { target: { value: "zzz" } });
  expect(screen.getByText(/No hay camisas/, { selector: "h3" })).toBeInTheDocument();

  fireEvent.click(screen.getAllByText("Limpiar filtros")[0]);
  expect(screen.getAllByText("Agregar")).toHaveLength(8);
});

test("adding a shirt updates the cart badge and persists it", () => {
  render(<App />);
  expect(screen.queryByLabelText(/producto/)).not.toBeInTheDocument();

  fireEvent.click(screen.getAllByText("Agregar")[0]);
  expect(screen.getByLabelText("1 producto")).toBeInTheDocument();

  const saved = JSON.parse(window.localStorage.getItem("porthos-cart"));
  expect(saved).toEqual([{ id: "blanca-vestir", size: "M", qty: 1 }]);
});

test("a category link on the home opens the catalog already filtered", () => {
  window.history.pushState({}, "", "/productos?categoria=Estampadas");
  render(<App />);
  expect(screen.getAllByText("Agregar")).toHaveLength(2);
  expect(screen.getByLabelText("Categoría")).toHaveValue("Estampadas");
});

test("home shows the hero with a call to action to the catalog", () => {
  window.history.pushState({}, "", "/");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/hechas con oficio/);
  expect(screen.getByRole("link", { name: "Ir al catálogo" })).toHaveAttribute("href", "/productos");
});
