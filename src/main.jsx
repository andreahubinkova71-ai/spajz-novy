import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function App() {
  return (
    <main style={{ padding: 24 }}>
      <header>
        <p>MOJE CHYTRÁ KUCHYNĚ</p>
        <h1>Spajz<span style={{ color: "#a1a77b" }}>.</span></h1>
        <p>Chytře nakoupeno. Dobře uvařeno.</p>
      </header>

      <section style={{
        background: "#e7eadc",
        padding: 24,
        borderRadius: 20,
        marginBottom: 20
      }}>
        <h2>Vítej ve své kuchyni! 🌿</h2>
        <p>Naplánuj si jídla, využij akční nabídky a nakupuj chytře.</p>
      </section>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: 12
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
            padding: 22,
            borderRadius: 16,
            textAlign: "center"
          }}>
            <div style={{ fontSize: 30 }}>{icon}</div>
            <strong>{name}</strong>
          </div>
        ))}
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
