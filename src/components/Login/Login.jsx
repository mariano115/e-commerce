import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setNotice("Sitio de demostración: el inicio de sesión no está habilitado.");
  };

  return (
    <form className="login-box form" onSubmit={handleSubmit}>
      <h1>Ingresar</h1>
      <div className="field">
        <label htmlFor="username">Usuario</label>
        <input id="username" name="username" type="text" value={user} onChange={(e) => setUser(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor="password">Contraseña</label>
        <input id="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      </div>
      {notice && (
        <p className="demoNotice" role="status">
          {notice}
        </p>
      )}
      <div className="login-actions">
        <button className="btn" type="submit">
          Ingresar
        </button>
        <Link className="btn btn-line" to="/">
          Volver
        </Link>
      </div>
    </form>
  );
};

export default Login;
