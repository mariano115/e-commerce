import React, { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import products, { categories, sizes, formatPrice } from "../../data/products";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { add } = useCart();
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);
  const selectId = "talle-" + product.id;

  const handleAdd = () => {
    add(product.id, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <article className="card">
      <div className="card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{product.name}</h3>
        <p className="card-price">{formatPrice(product.price)}</p>
        <p className="card-meta">
          {product.category} · {product.color}
        </p>
        <div className="card-actions">
          <label htmlFor={selectId}>Talle</label>
          <select
            id={selectId}
            aria-label={"Talle de " + product.name}
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            {sizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <button className="btn" onClick={handleAdd}>
            {added ? "Agregada ✓" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  );
};

const initialCategory = (search) => {
  const wanted = new URLSearchParams(search).get("categoria");
  return categories.includes(wanted) ? wanted : "Todas";
};

const ProductsGallery = () => {
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(() => initialCategory(location.search));

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "Todas" || p.category === category) &&
        (!q || (p.name + " " + p.color).toLowerCase().includes(q))
    );
  }, [query, category]);

  const hasFilters = query !== "" || category !== "Todas";
  const reset = () => {
    setQuery("");
    setCategory("Todas");
  };

  return (
    <section aria-label="Catálogo">
      <div className="filters">
        <div className="field">
          <label htmlFor="buscar">Buscar</label>
          <input
            id="buscar"
            type="search"
            placeholder="Buscar camisa o color"
            aria-label="Buscar"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="categoria">Categoría</label>
          <select
            id="categoria"
            aria-label="Categoría"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Todas</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="results-bar">
        <span role="status">
          {visible.length} {visible.length === 1 ? "camisa" : "camisas"}
        </span>
        {hasFilters && (
          <button className="reset-link" onClick={reset}>
            Limpiar filtros
          </button>
        )}
      </div>
      {visible.length === 0 ? (
        <div className="no-results">
          <h3>No hay camisas que coincidan</h3>
          <p>No hay camisas que coincidan con tu búsqueda. Probá con otro color o limpiá los filtros.</p>
          <button className="btn btn-line" onClick={reset}>
            Limpiar filtros
          </button>
        </div>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductsGallery;
