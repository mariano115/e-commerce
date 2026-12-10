import estampadaBlanca from "../images/CatalogProduct/04SSLF1462N5-Z8-1.webp";
import floralAzul from "../images/CatalogProduct/04SSLF1463N5-Z9-1.webp";
import lisaNegra from "../images/CatalogProduct/04VCLL1438N3-13-1.webp";
import lisaMarino from "../images/CatalogProduct/04VCLL1438N3-14-1.webp";
import lisaLila from "../images/CatalogProduct/04VSLC1439N3-S2-1.webp";
import celeste from "../images/CatalogProduct/04VSLC1481N5-R9-1.webp";
import blancaVestir from "../images/CatalogProduct/04VSLL1437N3-01-1.webp";
import rayadaBordo from "../images/CatalogProduct/ratier.webp";

export const categories = ["Vestir", "Sport", "Estampadas"];
export const sizes = ["S", "M", "L", "XL"];

// Demo catalog: prices are placeholders, no real payments are processed.
const products = [
  { id: "blanca-vestir", name: "Camisa Blanca de Vestir", category: "Vestir", color: "Blanco", price: 42900, image: blancaVestir },
  { id: "lisa-negra", name: "Camisa Lisa Negra", category: "Vestir", color: "Negro", price: 44900, image: lisaNegra },
  { id: "lisa-marino", name: "Camisa Lisa Azul Marino", category: "Vestir", color: "Azul", price: 44900, image: lisaMarino },
  { id: "lisa-lila", name: "Camisa Lisa Lila", category: "Vestir", color: "Lila", price: 41900, image: lisaLila },
  { id: "celeste-texturada", name: "Camisa Celeste Texturada", category: "Sport", color: "Celeste", price: 39900, image: celeste },
  { id: "rayada-bordo", name: "Camisa Rayada Bordó", category: "Sport", color: "Bordó", price: 38900, image: rayadaBordo },
  { id: "estampada-blanca", name: "Camisa Estampada Blanca", category: "Estampadas", color: "Blanco", price: 46900, image: estampadaBlanca },
  { id: "floral-azul", name: "Camisa Floral Azul", category: "Estampadas", color: "Azul", price: 47900, image: floralAzul },
];

export const formatPrice = (n) =>
  new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);

export default products;
