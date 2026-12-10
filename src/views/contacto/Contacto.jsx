import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import Contact from "../../components/Contacto/Contacto";

const ContactoPage = () => (
  <div>
    <Navbar />
    <main className="wrap" style={{ paddingTop: 64 }}>
      <Contact />
    </main>
    <Footer />
  </div>
);

export default ContactoPage;
