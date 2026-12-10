import Navbar from "../../components/Navbar/Navbar";
import Hero from "../../components/Hero/Hero";
import HomeCatalog from "../../components/HomeCatalog/HomeCatalog";
import HomeBody from "../../components/HomeBody/HomeBody";
import Footer from "../../components/Footer/Footer";

const HomePage = () => (
  <div className="homePage">
    <Navbar />
    <main className="wrap">
      <Hero />
      <HomeCatalog />
      <HomeBody />
    </main>
    <Footer />
  </div>
);

export default HomePage;
