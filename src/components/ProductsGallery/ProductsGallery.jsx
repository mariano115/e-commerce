import React, { useMemo, useState } from "react";
import products, { categories, sizes, formatPrice } from "../../data/products";
import { useCart } from "../../context/CartContext";
import "./ProductsGallery.css";

const ProductCard = ({ product }) => {
  const { add } = useCart();
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product.id, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="product-card">
      <div className="img-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-meta">
          {product.category} · {product.color}
        </p>
        <p className="product-price">{formatPrice(product.price)}</p>
        <div className="product-actions">
          <select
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
          <button className="buttons" onClick={handleAdd}>
            {added ? "Agregada ✓" : "Agregar"}
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductsGallery = () => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "Todas" || p.category === category) &&
        (!q || (p.name + " " + p.color).toLowerCase().includes(q))
    );
  }, [query, category]);

  return (
    <section className="gallery">
      <div className="gallery-filters">
        <input
          type="search"
          placeholder="Buscar camisa o color"
          aria-label="Buscar"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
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
      {visible.length === 0 ? (
        <p className="gallery-empty">No hay camisas que coincidan con tu búsqueda.</p>
      ) : (
        <div className="img-grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductsGallery;
