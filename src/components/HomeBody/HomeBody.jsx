import nosotrosFoto from "../../images/nosotrosImagenCamisa2.webp";

const HomeBody = () => (
  <>
    <section className="about" aria-labelledby="about-title">
      <div>
        <p className="eyebrow">Nosotros</p>
        <h2 id="about-title">Más de 30 años fabricando camisas</h2>
        <p>
          Somos fabricantes de camisas para hombres con más de 30 años de
          experiencia en el mercado. Contamos con una destacada producción
          textil orientada a la calidad y el diseño, que nos permite abastecer a
          una importante demanda de comercios de la Ciudad de Buenos Aires y
          GBA. Realizamos envíos a todo el interior del país.
        </p>
        <h3>Venta por mayor</h3>
        <p>
          Con una política de comercialización personalizada nos dirigimos al
          comerciante de ropa de Capital, Gran Buenos Aires e interior, con
          camisas de vestir y sport. Consultá los volúmenes de compra mínima y
          las condiciones de contratación.
        </p>
      </div>
      <div className="about-photo">
        <img src={nosotrosFoto} alt="Detalle de una camisa Porthos" />
      </div>
    </section>
    <section className="pillars" aria-label="Producción">
      <p>Producción, calidad y diseño elegante</p>
      <p>Producto en comercios y puntos de venta</p>
      <p>Revisión constante de la demanda y la producción</p>
    </section>
  </>
);

export default HomeBody;
