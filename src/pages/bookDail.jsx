
import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getLibroById, creaPrenotazione, restituisciLibro } from "../api";

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [libro, setLibro] = useState(null);

  useEffect(() => {
    getLibroById(id)
      .then(setLibro)
      .catch(err => {
        console.error(err);
        alert("Errore nel recupero del libro");
      });
  }, [id]);

  if (!libro) return <p>Caricamento...</p>;

  async function handlePrenota() {
    try {
      await creaPrenotazione({ id: libro.id });
      alert("Libro prenotato!");
    } catch (err) {
      console.error(err);
      alert("Errore durante la prenotazione");
    }
  }

  async function handleRestituisci() {
    try {
      await restituisciLibro(libro.id);
      alert("Libro restituito!");
    } catch (err) {
      console.error(err);
      alert("Errore durante la restituzione");
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <button onClick={() => navigate("/biblioteca")}>← Torna alla biblioteca</button>
      <div style={{ marginTop: "20px" }}>
        <img src={libro.img} alt={libro.titolo} width="200" />
        <h2>{libro.titolo}</h2>
        <h4>{libro.autore}</h4>
        <p>€{libro.prezzo}</p>
        <p>{libro.fraseFamosa}</p>

        <div style={{ marginTop: "20px" }}>
          <button onClick={handlePrenota} style={{ marginRight: "10px" }}>
            Prenota
          </button>
          <button onClick={handleRestituisci}>
            Restituisci
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;