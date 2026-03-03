import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLibri, creaPrenotazione } from "../api";

function Biblioteca({ logout }) {
  const navigate = useNavigate();

  const [libri, setLibri] = useState([]);
  const [search, setSearch] = useState("");

  // Recupero libri
  useEffect(() => {
    const delay = setTimeout(() => {
      getLibri(search)
        .then(setLibri)
        .catch(err => console.error(err));
    }, 300);

    return () => clearTimeout(delay);
  }, [search]);

  async function prenotaLibro(id) {
    try {
      await creaPrenotazione({ id });
      alert("Libro prenotato!");
    } catch (err) {
      console.error(err);
      alert("Errore prenotazione");
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Biblioteca</h1>

      {/* Pulsanti in alto */}
      <div style={{ marginBottom: "20px" }}>
        <button onClick={logout}>Logout</button>

        <button
          style={{ marginLeft: "20px" }}
          onClick={() => navigate("/prenota-libro")}
        >
          I miei libri
        </button>

        <button
          style={{ marginLeft: "20px" }}
          onClick={() => navigate("/crea-libro")}
        >
          Crea Libro
        </button>
      </div>

      
      {/* Libro non trovato */}
      {search && libri.length === 0 && (
        <p style={{ color: "red", marginTop: "20px" }}>
          Il libro non è disponibile.
        </p>
      )}

      {/* Lista libri */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {libri.map((libro) => (
          <div
            key={libro.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              width: "200px",
            }}
          >
            <img src={libro.img} alt={libro.titolo} width="100%" />
            <h3>{libro.titolo}</h3>
            <p>{libro.autore}</p>
            <p>€ {libro.prezzo}</p>
            <p><em>{libro.fraseFamosa}</em></p>

            <button onClick={() => prenotaLibro(libro.id)}>
              Prenota
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Biblioteca;