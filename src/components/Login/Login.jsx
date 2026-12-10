import "./Login.css";
import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { Link } from "react-router-dom";

const Login = () => {
  const [user, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  /*  const [error, setError] = useState({name:"", password:""})*/

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice("Sitio de demostración: el inicio de sesión no está habilitado.");
  };

  const onChangeUsername = (e) => {
    const userName = e.target.value;
    setUsername(userName);
  };

  const onChangePassword = (e) => {
    const password = e.target.value;
    setPassword(password);
  };

  return (
    <form className="formBox">
      <h2 className="loginTitle">Login</h2>
      <div className="inputDiv">
        <Form.Control
          type="text"
          name="username"
          placeholder="Usuario"
          value={user}
          onChange={onChangeUsername}
        />
      </div>
      <div className="inputDiv">
        <Form.Control
          type="password"
          name="password"
          placeholder="Contraseña"
          value={password}
          onChange={onChangePassword}
        />
      </div>
      {notice && (
        <p className="demoNotice" role="status">
          {notice}
        </p>
      )}
      <div className="buttonDiv">
        <Button
          variant="success"
          type="submit"
          onClick={handleSubmit}
          className="buttons"
        >
          Ingresar
        </Button>
        <Link to="/">
          <Button variant="success" type="submit" className="buttons">
            Volver
          </Button>
        </Link>
      </div>
    </form>
  );
};

export default Login;
