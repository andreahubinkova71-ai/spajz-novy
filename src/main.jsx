
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const sections = [
  { id: "home", icon: "⌂", label: "Přehled" },
  { id: "offers", icon: "🛍️", label: "Akce" },
  { id: "plan", icon: "🍲", label: "Jídelníček" },
  { id: "shopping", icon: "🧺", label: "Nákup" },
  { id: "pantry", icon: "🥫", label: "Zásoby" },
];

const titles = {
  home: "Vítej ve své kuchyni!",
  offers: "Akční nabídky",
  plan: "Můj jídelníček",
  shopping: "Nákupní seznam",
  pantry: "Moje zásoby",
};

function App() {
  const [active, setActive] = useState("home");
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (active !== "offers") return;

    let cancelled = false;

    async function loadOffers() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `${import.meta.env.BASE_URL}data/offers.json`
        );

        if (!response.ok) {
          throw new Error("Soubor s nabídkami se nepodařilo načíst.");
        }

        const data = await response.json();

        if (!Array.isArray(data.offers)) {
          throw new Error("Soubor s nabídkami má nesprávný formát.");
        }

        if (!cancelled) {
          setOffers(data.offers);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Nastala chyba při načítání.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadOffers();

    return () => {
      cancelled = true;
    };
  }, [active]);

  return (
    <div className="app">
      <header className="top">
        <div className="brand">Spajz<span>.</span></div>
        <div className="tagline">MOJE CHYTRÁ KUCHYNĚ</div>
      </header>

      <main className="content">
        <p className="eyebrow">CHYTŘE NAKOUPENO. DOBŘE UVAŘENO.</p>
        <h1>{titles[active]}</h1>

        {active === "home" && (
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
        )}

        {active === "offers" && (
          <section className="placeholder">
            {loading ? (
              <p>Načítám nabídky…</p>
            ) : error ? (
              <p>{error}</p>
            ) : offers.length === 0 ? (
              <>
                <div className="placeholder-icon">🛍️</div>
                <h2>Zatím tu nejsou žádné nabídky.</h2>
                <p>
                  Jakmile připojíme ověřený zdroj akčních letáků,
                  zobrazí se tady produkty, ceny a platnost akcí.
                </p>
              </>
            ) : (
              <div>
                {offers.map((offer, index) => (
                  <article key={offer.id || index}>
                    <h2>{offer.name || offer.product || "Produkt"}</h2>
                    <p>Obchod: {offer.store || offer.obchod || "Neuvedeno"}</p>
                    <p>
                      Cena: {offer.price ?? offer.cena ?? "Neuvedena"} Kč
                    </p>
                    <p>
                      Balení: {offer.package || offer.baleni || "Neuvedeno"}
                    </p>
                    <p>
                      Platnost: {offer.valid_until || offer.platnost_do || "Neuvedena"}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {active !== "home" && active !== "offers" && (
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
