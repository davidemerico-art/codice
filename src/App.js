// ./App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/home";
import Login from "./pages/login";
import Biblioteca from "./pages/biblioteca";
import BookDetail from "./pages/bookDail";
import CreaLibro from "./pages/creaLibro";
import PrenotaLibro from "./pages/prenotaLibro";

function App() {
  // --- Stato login ---
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  // --- Login ---
  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // --- Logout ---
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // --- Rotta protetta ---
  const PrivateRoute = ({ children }) =>
    user ? children : <Navigate to="/login" />;

  return (
    <BrowserRouter>
      <Routes>
        {/* Pubbliche */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        {/* Private */}
        <Route
          path="/biblioteca"
          element={
            <PrivateRoute>
              <Biblioteca logout={logout} />
            </PrivateRoute>
          }
        />

        <Route
          path="/libro/:id"
          element={
            <PrivateRoute>
              <BookDetail />
            </PrivateRoute>
          }
        />

        <Route
          path="/crea-libro"
          element={
            <PrivateRoute>
              <CreaLibro />
            </PrivateRoute>
          }
        />

        <Route
          path="/prenota-libro"
          element={
            <PrivateRoute>
              <PrenotaLibro />
            </PrivateRoute>
          }
        />

        {/* Non trovata */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;