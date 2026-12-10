import "./Contacto.css";
import React, { useState } from "react";
import contactImage from "../../images/contacto.png";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

const Contact = () => {
  const [firstName, setfirstName] = useState("");
  const [secondName, setsecondName] = useState("");
  const [email, setemail] = useState("");
  const [message, setmessage] = useState("");
  const [sent, setSent] = useState(false);

  const onChangefirstName = (e) => {
    const firstName = e.target.value;
    setfirstName(firstName);
  };

  const onChangesecondName = (e) => {
    const secondName = e.target.value;
    setsecondName(secondName);
  };

  const onChangeemail = (e) => {
    const email = e.target.value;
    setemail(email);
  };

  const onChangemessage = (e) => {
    const message = e.target.value;
    setmessage(message);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="contactContainer">
      <div>
        <img
          src={contactImage}
          alt="Imagen de contacto"
          className="contactImage"
        />
      </div>
      <div className="contactText">
        <p>
          Si tenés alguna duda o comentario o simplemente querés recibir más
          información sobre los productos de Porthos, por favor completá el
          siguiente formulario y te atenderemos lo antes posible.
        </p>
      </div>
      <div className="contactForm">
        <form>
          <div className="inputDivContact">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={firstName}
              onChange={onChangefirstName}
            />
          </div>
          <div className="inputDivContact">
            <Form.Label>Apellido</Form.Label>
            <Form.Control
              type="text"
              name="secondName"
              value={secondName}
              onChange={onChangesecondName}
            />
          </div>
          <div className="inputDivContact">
            <Form.Label>E-Mail</Form.Label>
            <Form.Control
              type="text"
              name="email"
              value={email}
              onChange={onChangeemail}
            />
          </div>
          <div className="inputDivContact">
            <Form.Label>Mensaje</Form.Label>
            <Form.Control
              as="textarea"
              name="message"
              value={message}
              onChange={onChangemessage}
            />
          </div>
          {sent && (
            <p className="demoNotice" role="status">
              Gracias, {firstName || "visitante"}. Este es un sitio de demostración: el mensaje no se envía.
            </p>
          )}
          <div className="buttonContact">
            <Button
              variant="success"
              type="submit"
              onClick={handleSubmit}
              className="buttons"
            >
              Enviar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;
