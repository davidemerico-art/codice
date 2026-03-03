import { useNavigate } from "react-router-dom";
import { creaPrenotazione, restituisciLibro } from "../api";

function PrenotaLibro({ carrello = [], svuotaCarrello }) {
  const navigate = useNavigate();

  const totale = carrello.reduce((sum, libro) => {
    return sum + (libro.prezzo ?? 0) * (libro.quantita ?? 0);
  }, 0);

  async function prenota() {
    if (carrello.length === 0) {
      alert("Il carrello è vuoto!");
      return;
    }

    try {
      for (const libro of carrello) {
        for (let i = 0; i < libro.quantita; i++) {
          await creaPrenotazione(libro.id);
        }
      }

      alert("Prenotazione completata!");
      svuotaCarrello();
      navigate("/biblioteca");
    } catch (err) {
      console.error(err);
      alert("Errore durante la prenotazione");
    }
  }

  async function restituisci(id) {
    try {
      await restituisciLibro(id);
      alert("Libro restituito!");
      navigate("/biblioteca");
    } catch (err) {
      console.error(err);
      alert("Errore restituzione");
    }
  }

  if (carrello.length === 0) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>Carrello vuoto</h2>
        <button onClick={() => navigate("/biblioteca")}>
          Torna alla biblioteca
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>I tuoi libri prenotati</h1>

      {carrello.map((libro) => (
        <div key={libro.id} style={{ marginBottom: "15px" }}>
          <strong>{libro.titolo}</strong> x {libro.quantita}
          <br />
          €{libro.prezzo * libro.quantita}

          {/* 👇 Pulsante restituisci */}
          <button
            style={{ marginLeft: "10px" }}
            onClick={() => restituisci(libro.id)}
          >
            Restituisci
          </button>
        </div>
      ))}

      <hr />
      <h3>Totale: €{totale}</h3>

      <button onClick={prenota}>Prenota</button>

      <br /><br />

      <button onClick={() => navigate("/biblioteca")}>
        Torna alla biblioteca
      </button>
    </div>
  );
}

export default PrenotaLibro;


