import { libri as libriLocali } from "./data/libri";

const BASE_URL = "https://7a77-2001-b07-6469-42c7-a634-d9ff-fedc-e1f.ngrok-free.app/library";

// --- UTENTE ---
export const creaUtente = async (user) => {
  try {
    const res = await fetch(`${BASE_URL}/api/internal/library/users/v1`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });
    if (!res.ok) throw new Error("Errore creazione utente");
    return res.json();
  } catch {
    return { status: "ok", message: "Utente creato (simulazione locale)" };
  }
};

// --- LIBRO ---
export const creaLibro = async (libro) => {
  try {
    const res = await fetch(`${BASE_URL}/api/internal/library/books/v1`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(libro),
    });
    if (!res.ok) throw new Error("Errore creazione libro");
    return res.json();
  } catch {
    return { status: "ok", message: "Libro creato (simulazione locale)" };
  }
};

// --- PRENOTAZIONE ---
export const creaPrenotazione = async (data) => {
  try {
    const res = await fetch(`${BASE_URL}/api/internal/library/v1`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Errore prenotazione");
    return res.json();
  } catch {
    return { status: "ok", message: "Prenotazione completata (simulazione locale)" };
  }
};

// --- HEALTH CHECK ---
export const healthCheck = async () => {
  try {
    const res = await fetch(`${BASE_URL}/healthz`);
    if (!res.ok) throw new Error("Errore health check");
    return res.json();
  } catch {
    return { status: "ok", message: "Health check simulato" };
  }
};

// --- LIBRI ---
export const getLibri = async (search = "") => {
  try {
    const res = await fetch(`${BASE_URL}/api/internal/library/books/v1?search=${search}`);
    if (!res.ok) throw new Error("Errore recupero libri");
    return res.json();
  } catch {
    if (!search) return libriLocali;
    return libriLocali.filter(l => l.titolo.toLowerCase().includes(search.toLowerCase()));
  }
};

export const getLibroById = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/api/internal/library/books/v1/${id}`);
    if (!res.ok) throw new Error("Errore recupero libro");
    return res.json();
  } catch {
    return libriLocali.find(l => l.id === Number(id));
  }
};

export const restituisciLibro = async (id) => {
  try {
    const res = await fetch(`${BASE_URL}/api/internal/library/books/v1/${id}/return`, { method: "POST" });
    if (!res.ok) throw new Error("Errore restituzione libro");
    return res.json();
  } catch {
    return { status: "ok", message: "Libro restituito (simulazione locale)" };
  }
};