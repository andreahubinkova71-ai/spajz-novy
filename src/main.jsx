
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

const stores = ["Všechny", "Tesco", "Albert", "Lidl", "Kaufland", "Billa"];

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
  const [selectedStore, setSelectedStore] = useState("Všechny");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);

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
          throw new Error("Nabídky se nepodařilo načíst.");
        }

        const data = await response.json();

        if (!Array.isArray(data.offers)) {
          throw new Error("Soubor s nabídkami má nesprávný formát.");
        }

        if (!cancelled) {
          setOffers(data.offers);
          setUpdatedAt(data.updated_at);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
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

  const filteredOffers =
    selectedStore === "Všechny"
      ? offers
      : offers.filter(
          (offer) =>
            (offer.store || offer.obchod || "").toLowerCase() ===
            selectedStore.toLowerCase()
        );

  const formatDate = (date) => {
    if (!date) return "Zatím neaktualizováno";
    const parsed = new Date(date);
    return Number.isNaN(parsed.getTime())
      ? date
      : parsed.toLocaleString("cs-CZ");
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
          <>
            <p style={{ color: "#8299ab", fontSize: 13 }}>
              Vyber obchod a prohlédni si jeho akční nabídky.
            </p>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              margin: "18px 0"
            }}>
              {stores.map((store) => (
                <button
                  key={store}
                  onClick={() => setSelectedStore(store)}
                  style={{
                    padding: "10px 14px",
                    borderRadius: 18,
                    background: selectedStore === store ? "#5595c8" : "#ffffff",
                    color: selectedStore === store ? "#ffffff" : "#456078",
                    border: "1px solid #dceeff",
                    fontWeight: "bold",
                    fontSize: 12
                  }}
                >
                  {store}
                </button>
              ))}
            </div>

            <p style={{ color: "#8299ab", fontSize: 12 }}>
              Poslední aktualizace: {formatDate(updatedAt)}
            </p>

            {loading && <p>Načítám nabídky…</p>}

            {error && (
              <section className="placeholder">
                <p>{error}</p>
              </section>
            )}

            {!loading && !error && filteredOffers.length === 0 && (
              <section className="placeholder">
                <div className="placeholder-icon">🛍️</div>
                <h2>
                  {offers.length === 0
                    ? "Zatím tu nejsou žádné nabídky."
                    : "V tomto obchodě zatím nemáme nabídky."}
                </h2>
                <p>
                  Jakmile připojíme ověřené zdroje letáků,
                  zobrazí se tady produkty, ceny, balení a slevy.
                </p>
              </section>
            )}

            <div style={{ display: "grid", gap: 12 }}>
              {filteredOffers.map((offer, index) => {
                const name = offer.name || offer.product || offer.nazev || "Produkt";
                const price = offer.price ?? offer.cena;
                const oldPrice = offer.original_price ?? offer.puvodni_cena;
                const packageSize = offer.package || offer.baleni || offer.gramaz;
                const store = offer.store || offer.obchod || "Obchod neuveden";
                const validUntil = offer.valid_until || offer.platnost_do;

                return (
                  <article
                    key={offer.id || index}
                    style={{
                      background: "#ffffff",
                      borderRadius: 20,
                      padding: 18,
                      boxShadow: "0 4px 15px #718ca012"
                    }}
                  >
                    <small style={{ color: "#5595c8", fontWeight: "bold" }}>
                      {store}
                    </small>
                    <h2 style={{ color: "#34536d", fontSize: 18 }}>
                      {name}
                    </h2>
                    <p style={{ fontSize: 20, fontWeight: "bold", color: "#34536d" }}>
                      {price != null ? `${price} Kč` : "Cena neuvedena"}
                    </p>
                    {oldPrice != null && (
                      <p style={{ color: "#91a8ba", textDecoration: "line-through" }}>
                        Původně {oldPrice} Kč
                      </p>
                    )}
                    {packageSize && <p>Balení: {packageSize}</p>}
                    {validUntil && <p>Platnost do: {validUntil}</p>}
                  </article>
                );
              })}
            </div>
          </>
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
