import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [nome, setNome] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    // Salviamo i dati utente
    const user = { email, nome };

    // Salviamo nel localStorage
    localStorage.setItem("user", JSON.stringify(user));

    // Segniamo come loggato
    onLogin(user);

    // Andiamo alla biblioteca
    navigate("/biblioteca");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <button type="submit">Entra</button>
    </form>
  );
}

export default Login;