import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/home";
import Login from "./pages/login";
import Biblioteca from "./pages/biblioteca";
import CreaLibro from "./pages/creaLibro";
import PrenotaLibro from "./pages/prenotaLibro";

import { libri as libriInit } from "./data/libri";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [libri, setLibri] = useState(libriInit);
  const [prenotati, setPrenotati] = useState([]);

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const PrivateRoute = ({ children }) => user ? children : <Navigate to="/login" />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        <Route
          path="/biblioteca"
          element={
            <PrivateRoute>
              <Biblioteca libri={libri} setPrenotati={setPrenotati} prenotati={prenotati} logout={logout} />
            </PrivateRoute>
          }
        />

        <Route
          path="/prenota-libro"
          element={
            <PrivateRoute>
              <PrenotaLibro prenotati={prenotati} setPrenotati={setPrenotati} />
            </PrivateRoute>
          }
        />

        <Route
          path="/crea-libro"
          element={
            <PrivateRoute>
              <CreaLibro libri={libri} setLibri={setLibri} />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;