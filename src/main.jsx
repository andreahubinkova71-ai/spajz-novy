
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

const emptyForm = {
  store: "Tesco",
  name: "",
  price: "",
  originalPrice: "",
  packageSize: "",
  validUntil: "",
};

function App() {
  const [active, setActive] = useState("home");
  const [offers, setOffers] = useState([]);
  const [selectedStore, setSelectedStore] = useState("Všechny");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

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

        const saved = JSON.parse(
          localStorage.getItem("spajz-manual-offers") || "[]"
        );

        if (!cancelled) {
          setOffers([...saved, ...data.offers]);
          setUpdatedAt(data.updated_at);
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

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  }

  function addOffer(event) {
    event.preventDefault();

    const newOffer = {
      id: Date.now(),
      store: form.store,
      name: form.name.trim(),
      price: Number(form.price),
      original_price: form.originalPrice
        ? Number(form.originalPrice)
        : null,
      package: form.packageSize.trim(),
      valid_until: form.validUntil,
    };

    const saved = JSON.parse(
      localStorage.getItem("spajz-manual-offers") || "[]"
    );

    const updated = [newOffer, ...saved];

    localStorage.setItem("spajz-manual-offers", JSON.stringify(updated));

    setOffers((previous) => [newOffer, ...previous]);
    setForm(emptyForm);
    setShowForm(false);
    setSelectedStore("Všechny");
    setMessage("Nabídka byla uložena.");
  }

  function deleteOffer(id) {
    const saved = JSON.parse(
      localStorage.getItem("spajz-manual-offers") || "[]"
    );

    const updated = saved.filter((offer) => offer.id !== id);

    localStorage.setItem("spajz-manual-offers", JSON.stringify(updated));
    setOffers((previous) => previous.filter((offer) => offer.id !== id));
    setMessage("Nabídka byla odstraněna.");
  }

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

            <button
              onClick={() => {
                setShowForm(!showForm);
                setMessage("");
              }}
              style={{
                width: "100%",
                padding: 15,
                borderRadius: 16,
                background: "#5595c8",
                color: "white",
                fontWeight: "bold",
                margin: "12px 0",
              }}
            >
              {showForm ? "Zavřít formulář" : "+ Přidat akční nabídku"}
            </button>

            {showForm && (
              <form
                onSubmit={addOffer}
                style={{
                  background: "white",
                  borderRadius: 20,
                  padding: 18,
                  display: "grid",
                  gap: 12,
                  boxShadow: "0 4px 15px #718ca012",
                }}
              >
                <h2 style={{ color: "#34536d", fontSize: 19, margin: 0 }}>
                  Nová akční nabídka
                </h2>

                <label>Obchod</label>
                <select
                  name="store"
                  value={form.store}
                  onChange={handleChange}
                  style={fieldStyle}
                >
                  {stores.filter((s) => s !== "Všechny").map((store) => (
                    <option key={store} value={store}>{store}</option>
                  ))}
                </select>

                <label>Název výrobku</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Např. Mléko polotučné"
                  required
                  style={fieldStyle}
                />

                <label>Akční cena v Kč</label>
                <input
                  name="price"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Např. 19,90"
                  required
                  style={fieldStyle}
                />

                <label>Původní cena v Kč</label>
                <input
                  name="originalPrice"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.originalPrice}
                  onChange={handleChange}
                  placeholder="Nepovinné"
                  style={fieldStyle}
                />

                <label>Gramáž nebo velikost balení</label>
                <input
                  name="packageSize"
                  value={form.packageSize}
                  onChange={handleChange}
                  placeholder="Např. 1 litr nebo 500 g"
                  style={fieldStyle}
                />

                <label>Platnost akce do</label>
                <input
                  name="validUntil"
                  type="date"
                  value={form.validUntil}
                  onChange={handleChange}
                  style={fieldStyle}
                />

                <button
                  type="submit"
                  style={{
                    padding: 14,
                    borderRadius: 14,
                    background: "#5595c8",
                    color: "white",
                    fontWeight: "bold",
                  }}
                >
                  Uložit nabídku
                </button>
              </form>
            )}

            {message && (
              <p style={{ color: "#5595c8", fontWeight: "bold" }}>
                {message}
              </p>
            )}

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
                  Přidej nabídku ručně nebo později připojíme ověřené zdroje letáků.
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

                    {offer.id && (
                      <button
                        onClick={() => deleteOffer(offer.id)}
                        style={{
                          color: "#b36b75",
                          background: "#fff1f2",
                          borderRadius: 12,
                          padding: "9px 13px",
                          marginTop: 8,
                        }}
                      >
                        Odstranit nabídku
                      </button>
                    )}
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

const fieldStyle = {
  width: "100%",
  padding: 13,
  border: "1px solid #dce6ee",
  borderRadius: 12,
  background: "#f9fbfd",
  color: "#34536d",
  font: "inherit",
};

createRoot(document.getElementById("root")).render(<App />);
