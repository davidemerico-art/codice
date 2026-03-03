import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1
        style={{
          textAlign: "center",
          fontSize: "60px",
          marginTop: "80px",
          marginBottom: "40px"
        }}
      >
        Biblioteca Online
      </h1>
      <div
        style={{
          width: "100%",
          backgroundColor: "white",
          padding: "40px 20px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
        }}
      >
        {/* Testo centrale */}
        <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "28px", marginBottom: "20px" }}>
                Esplora la nostra vasta collezione di libri e risorse digitali
            </h2>
            <p style={{ fontSize: "18px", color: "#555" }}>
                Accedi al tuo account per scoprire, prendere in prestito e leggere i tuoi libri preferiti ovunque tu sia.
            </p>
        </div>
        <div
          style={{
            position: "absolute",
            right: "30px"
          }}
        >
          <Link to="/login">
            <button style={{ marginRight: "10px" }}>Login</button>
          </Link>

          
        </div>
      </div>
      <div
        style={{
          height: "500px",
          backgroundImage:
            "url('https://media.cultura.gov.it/mibac/files/5108/Sala%20della%20Crociera%201.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      ></div>
    </div>
  );
}

export default Home;
