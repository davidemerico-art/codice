import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreaLibro({ libri, setLibri }) {
  const [titolo, setTitolo] = useState("");
  const [autore, setAutore] = useState("");
  const [prezzo, setPrezzo] = useState("");
  const [fraseFamosa, setFraseFamosa] = useState("");
  const [img, setImg] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const nuovoLibro = {
      id: libri.length + 1,
      titolo,
      autore,
      prezzo: parseFloat(prezzo),
      fraseFamosa: fraseFamosa,
      img
    };
    setLibri([...libri, nuovoLibro]);
    alert("Libro creato!");
    navigate("/biblioteca");
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px" }}>
      <h2>Nuovo Libro</h2>
      <input placeholder="Titolo" value={titolo} onChange={e => setTitolo(e.target.value)} required />
      <input placeholder="Autore" value={autore} onChange={e => setAutore(e.target.value)} required />
      <input type="number" placeholder="Prezzo" value={prezzo} onChange={e => setPrezzo(e.target.value)} required />
      <input placeholder="frase famosa" value={fraseFamosa} onChange={e => setFraseFamosa(e.target.value)} required />
      <input placeholder="URL immagine" value={img} onChange={e => setImg(e.target.value)} required />
      <button type="submit">Crea</button>
    </form>
  );
}

export default CreaLibro;