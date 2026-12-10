const same = (line, action) => line.id === action.id && line.size === action.size;

export function cartReducer(state, action) {
  switch (action.type) {
    case "add": {
      if (state.some((l) => same(l, action))) {
        return state.map((l) => (same(l, action) ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...state, { id: action.id, size: action.size, qty: 1 }];
    }
    case "setQty":
      if (action.qty <= 0) return state.filter((l) => !same(l, action));
      return state.map((l) => (same(l, action) ? { ...l, qty: action.qty } : l));
    case "remove":
      return state.filter((l) => !same(l, action));
    case "clear":
      return [];
    default:
      return state;
  }
}

export const cartCount = (state) => state.reduce((n, l) => n + l.qty, 0);

export const cartTotal = (state, catalog) =>
  state.reduce((sum, l) => {
    const p = catalog.find((x) => x.id === l.id);
    return sum + (p ? p.price * l.qty : 0);
  }, 0);
