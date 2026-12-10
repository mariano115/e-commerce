import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
//import UploadFoto from "../../components/UploadFoto/UploadFoto";
import "./Productos.css";
import ProductsGallery from "../../components/ProductsGallery/ProductsGallery";

const ProductosPage = () => {
  return (
    <div className="productosPage ">
      <Navbar />
      <ProductsGallery />
      <Footer />
    </div>
  );
};

export default ProductosPage;
