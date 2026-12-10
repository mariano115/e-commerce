import React, { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ firstName: "", secondName: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="contact" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">Contacto</p>
        <h1 id="contact-title">Hablemos de tu próximo pedido</h1>
        <p>
          Si tenés alguna duda o comentario, o querés recibir más información
          sobre los productos de Porthos, completá el formulario y te
          atenderemos lo antes posible.
        </p>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <div className="row">
          <div className="field">
            <label htmlFor="firstName">Nombre</label>
            <input id="firstName" name="firstName" type="text" value={form.firstName} onChange={onChange} />
          </div>
          <div className="field">
            <label htmlFor="secondName">Apellido</label>
            <input id="secondName" name="secondName" type="text" value={form.secondName} onChange={onChange} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" value={form.email} onChange={onChange} />
        </div>
        <div className="field">
          <label htmlFor="message">Mensaje</label>
          <textarea id="message" name="message" value={form.message} onChange={onChange} />
        </div>
        {sent && (
          <p className="demoNotice" role="status">
            Gracias, {form.firstName || "visitante"}. Este es un sitio de
            demostración: el mensaje no se envía.
          </p>
        )}
        <div>
          <button className="btn" type="submit">
            Enviar
          </button>
        </div>
      </form>
    </section>
  );
};

export default Contact;
