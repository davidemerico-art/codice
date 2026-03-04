import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Biblioteca({ libri, setPrenotati, prenotati, logout }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const libriFiltrati = libri.filter(libro =>
    libro.titolo.toLowerCase().includes(search.toLowerCase())
  );

  const prenota = (libro) => {
    if (!prenotati.find(l => l.id === libro.id)) {
      setPrenotati([...prenotati, libro]);
      alert("Libro prenotato!");
    } else {
      alert("Hai già prenotato questo libro!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Biblioteca</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={logout}>Logout</button>
        <button style={{ marginLeft: "20px" }} onClick={() => navigate("/prenota-libro")}>I miei libri</button>
        <button style={{ marginLeft: "20px" }} onClick={() => navigate("/crea-libro")}>Crea Libro</button>
      </div>

      <input
        type="text"
        placeholder="Cerca libro per titolo..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{ padding: "8px", width: "300px", fontSize: "16px" }}
      />

      {search && libriFiltrati.length === 0 && (
        <p style={{ color: "red", marginTop: "20px" }}>Il libro non è disponibile.</p>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        {libriFiltrati.map(libro => (
          <div key={libro.id} style={{ border: "1px solid gray", padding: "10px", width: "200px" }}>
            <img src={libro.img} alt={libro.titolo} width="100%" />
            <h3>{libro.titolo}</h3>
            <p>{libro.autore}</p>
            <p>€ {libro.prezzo}</p>
            <p><em>{libro.raseFamosa}</em></p>
            <button onClick={() => prenota(libro)}>Prenota</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Biblioteca;