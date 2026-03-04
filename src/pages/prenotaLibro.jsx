import { useNavigate } from "react-router-dom";

function PrenotaLibro({ prenotati, setPrenotati }) {
  const navigate = useNavigate();

  const restituisci = (id) => {
    setPrenotati(prenotati.filter(l => l.id !== id));
    alert("Libro restituito!");
  };

  if (prenotati.length === 0) return (
    <div style={{ padding: "20px" }}>
      <h2>I miei libri</h2>
      <p>Non hai prenotato nessun libro.</p>
      <button onClick={() => navigate("/biblioteca")}>← Torna alla Biblioteca</button>
    </div>
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>I miei libri</h2>
      <button onClick={() => navigate("/biblioteca")}>← Torna alla Biblioteca</button>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        {prenotati.map(libro => (
          <div key={libro.id} style={{ border: "1px solid gray", padding: "10px", width: "200px" }}>
            <img src={libro.img} alt={libro.titolo} width="100%" />
            <h3>{libro.titolo}</h3>
            <p>{libro.autore}</p>
            <button onClick={() => restituisci(libro.id)}>Restituisci</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PrenotaLibro;


