import React from "react";
import { createRoot } from "react-dom/client";

function App() {
  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "#f7f5ef",
      minHeight: "100vh",
      color: "#344536",
      padding: "24px",
      boxSizing: "border-box"
    }}>
      <header style={{ marginBottom: "30px" }}>
        <div style={{ fontSize: "13px", letterSpacing: "3px" }}>
          MOJE CHYTRÁ KUCHYNĚ
        </div>
        <h1 style={{ fontSize: "38px", margin: "10px 0" }}>
          Spajz<span style={{ color: "#a1a77b" }}>.</span>
        </h1>
        <p>Chytře nakoupeno. Dobře uvařeno.</p>
      </header>

      <section style={{
        background: "#e7eadc",
        padding: "24px",
        borderRadius: "20px",
        marginBottom: "20px"
      }}>
        <h2>Vítej ve své kuchyni! 🌿</h2>
        <p>Naplánuj si jídla, využij akční nabídky a nakupuj chytře.</p>
      </section>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "12px"
      }}>
        {[
          ["🛍️", "Akční nabídky"],
          ["🍲", "Jídelníček"],
          ["📖", "Recepty"],
          ["🧺", "Nákupní seznam"],
          ["🥫", "Moje zásoby"],
          ["⚙️", "Nastavení"]
        ].map(([icon, name]) => (
          <div key={name} style={{
            background: "white",
            padding: "22px 12px",
            borderRadius: "16px",
            textAlign: "center",
            boxShadow: "0 2px 8px #00000008"
          }}>
            <div style={{ fontSize: "30px" }}>{icon}</div>
            <strong>{name}</strong>
          </div>
        ))}
      </div>

      <p style={{
        textAlign: "center",
        marginTop: "35px",
        color: "#89917f",
        fontSize: "13px"
      }}>
        Spajz – tvoje kuchyně, tvoje pravidla.
      </p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
