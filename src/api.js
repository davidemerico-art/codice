

const BASE_URL = "https://7a77-2001-b07-6469-42c7-a634-d9ff-fedc-e1f.ngrok-free.app/library";

/* =========================
   CREA UTENTE (Login semplice)
========================= */
export const creaUtente = async (user) => {
  const res = await fetch(`${BASE_URL}/api/internal/library/users/v1`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });

  if (!res.ok) throw new Error("Errore creazione utente");
  return res.json();
};

/* =========================
   CREA LIBRO
========================= */
export const creaLibro = async (libro) => {
  const res = await fetch(`${BASE_URL}/api/internal/library/books/v1`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(libro),
  });

  if (!res.ok) throw new Error("Errore creazione libro");
  return res.json();
};

/* =========================
   PRENOTA LIBRO
========================= */
export const creaPrenotazione = async (data) => {
  const res = await fetch(`${BASE_URL}/api/internal/library/v1`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Errore prenotazione");
  return res.json();
};

/* =========================
   HEALTH CHECK
========================= */
export const healthCheck = async () => {
  const res = await fetch(`${BASE_URL}/healthz`);
  if (!res.ok) throw new Error("Errore health check");
  return res.json();
};

/* =========================
   RECUPERA TUTTI I LIBRI (opzionale ricerca)
========================= */
export const getLibri = async (search = "") => {
  const res = await fetch(`${BASE_URL}/api/internal/library/books/v1?search=${search}`);
  if (!res.ok) throw new Error("Errore recupero libri");
  return res.json();
};

/* =========================
   RECUPERA LIBRO PER ID
========================= */
export const getLibroById = async (id) => {
  const res = await fetch(`${BASE_URL}/api/internal/library/books/v1/${id}`);
  if (!res.ok) throw new Error("Errore recupero libro");
  return res.json();
};

/* =========================
   RESTITUISCI LIBRO
========================= */
export const restituisciLibro = async (id) => {
  const res = await fetch(`${BASE_URL}/api/internal/library/books/v1/${id}/return`, {
    method: "POST",
  });
  if (!res.ok) throw new Error("Errore restituzione libro");
  return res.json();
};