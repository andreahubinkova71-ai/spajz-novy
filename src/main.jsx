
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const sections = [
  { id: "home", icon: "⌂", label: "Přehled" },
  { id: "offers", icon: "🛍️", label: "Akce" },
  { id: "plan", icon: "🍲", label: "Jídelníček" },
  { id: "shopping", icon: "🧺", label: "Nákup" },
  { id: "pantry", icon: "🥫", label: "Zásoby" },
];

function App() {
  const [active, setActive] = useState("home");

  const titles = {
    home: "Vítej ve své kuchyni!",
    offers: "Akční nabídky",
    plan: "Můj jídelníček",
    shopping: "Nákupní seznam",
    pantry: "Moje zásoby",
  };

  return (
    <div className="app">
      <header className="top">
        <div className="brand">Spajz<span>.</span></div>
        <div className="tagline">MOJE CHYTRÁ KUCHYNĚ</div>
      </header>

      <main className="content">
        <p className="eyebrow">CHYTŘE NAKOUPENO. DOBŘE UVAŘENO.</p>
        <h1>{titles[active]}</h1>

        {active === "home" ? (
          <>
            <section className="welcome">
              <div className="welcome-icon">🩵</div>
              <h2>Všechno pro tvoji kuchyni na jednom místě.</h2>
              <p>Plánuj jídla, sleduj akce a měj nákupy pod kontrolou.</p>
            </section>

            <h2 className="section-title">Co dnes potřebuješ?</h2>
            <div className="tiles">
              {sections.slice(1).map((item) => (
                <button
                  className="tile"
                  key={item.id}
                  onClick={() => setActive(item.id)}
                >
                  <span>{item.icon}</span>
                  <strong>{item.label}</strong>
                  <small>Otevřít →</small>
                </button>
              ))}
            </div>
          </>
        ) : (
          <section className="placeholder">
            <div className="placeholder-icon">
              {sections.find((item) => item.id === active)?.icon}
            </div>
            <h2>{titles[active]}</h2>
            <p>Tuhle část teď společně vytvoříme.</p>
            <button className="back-button" onClick={() => setActive("home")}>
              Zpět na přehled
            </button>
          </section>
        )}
      </main>

      <nav className="bottom-nav">
        {sections.map((item) => (
          <button
            key={item.id}
            className={active === item.id ? "nav-item active" : "nav-item"}
            onClick={() => setActive(item.id)}
          >
            <span>{item.icon}</span>
            <small>{item.label}</small>
          </button>
        ))}
      </nav>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
