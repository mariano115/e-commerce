import { cartReducer, cartCount, cartTotal } from "./cartReducer";

const catalog = [
  { id: "a", price: 100 },
  { id: "b", price: 250 },
];

describe("cartReducer", () => {
  test("adds a new line", () => {
    const s = cartReducer([], { type: "add", id: "a", size: "M" });
    expect(s).toEqual([{ id: "a", size: "M", qty: 1 }]);
  });

  test("adding the same id and size increments qty", () => {
    let s = cartReducer([], { type: "add", id: "a", size: "M" });
    s = cartReducer(s, { type: "add", id: "a", size: "M" });
    expect(s).toEqual([{ id: "a", size: "M", qty: 2 }]);
  });

  test("same id with another size is a separate line", () => {
    let s = cartReducer([], { type: "add", id: "a", size: "M" });
    s = cartReducer(s, { type: "add", id: "a", size: "L" });
    expect(s).toHaveLength(2);
  });

  test("setQty to 0 or less removes the line", () => {
    let s = cartReducer([], { type: "add", id: "a", size: "M" });
    s = cartReducer(s, { type: "setQty", id: "a", size: "M", qty: 0 });
    expect(s).toEqual([]);
  });

  test("remove and clear", () => {
    let s = cartReducer([], { type: "add", id: "a", size: "M" });
    s = cartReducer(s, { type: "add", id: "b", size: "S" });
    s = cartReducer(s, { type: "remove", id: "a", size: "M" });
    expect(s).toEqual([{ id: "b", size: "S", qty: 1 }]);
    expect(cartReducer(s, { type: "clear" })).toEqual([]);
  });

  test("count and total use quantities and catalog prices", () => {
    let s = cartReducer([], { type: "add", id: "a", size: "M" });
    s = cartReducer(s, { type: "add", id: "a", size: "M" });
    s = cartReducer(s, { type: "add", id: "b", size: "S" });
    expect(cartCount(s)).toBe(3);
    expect(cartTotal(s, catalog)).toBe(450);
  });
});
