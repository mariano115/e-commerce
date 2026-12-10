import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import ProductsGallery from "../../components/ProductsGallery/ProductsGallery";

const ProductosPage = () => (
  <div className="productosPage">
    <Navbar />
    <main className="wrap">
      <div className="page-title">
        <p className="eyebrow">Catálogo</p>
        <h1>Camisas</h1>
      </div>
      <ProductsGallery />
    </main>
    <Footer />
  </div>
);

export default ProductosPage;
