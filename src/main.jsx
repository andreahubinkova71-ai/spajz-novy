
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

const emptyShoppingForm = {
  name: "",
  quantity: "1",
  packageSize: "",
  price: "",
  store: "",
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

  const [shoppingList, setShoppingList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("spajz-shopping-list") || "[]");
    } catch {
      return [];
    }
  });

  const [shoppingForm, setShoppingForm] = useState(emptyShoppingForm);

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
        if (!cancelled) setError(err.message);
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

    localStorage.setItem(
      "spajz-manual-offers",
      JSON.stringify(saved.filter((offer) => offer.id !== id))
    );

    setOffers((previous) => previous.filter((offer) => offer.id !== id));
    setMessage("Nabídka byla odstraněna.");
  }

  function saveShoppingList(updated) {
    setShoppingList(updated);
    localStorage.setItem("spajz-shopping-list", JSON.stringify(updated));
  }

  function addShoppingItem(event) {
    event.preventDefault();

    const item = {
      id: Date.now(),
      name: shoppingForm.name.trim(),
      quantity: Number(shoppingForm.quantity),
      packageSize: shoppingForm.packageSize.trim(),
      price: Number(shoppingForm.price),
      store: shoppingForm.store.trim(),
      checked: false,
    };

    saveShoppingList([item, ...shoppingList]);
    setShoppingForm(emptyShoppingForm);
  }

  function addOfferToShopping(offer) {
    const item = {
      id: Date.now(),
      name: offer.name || offer.product || offer.nazev || "Produkt",
      quantity: 1,
      packageSize: offer.package || offer.baleni || offer.gramaz || "",
      price: Number(
        String(offer.price ?? offer.cena ?? 0).replace(",", ".")
      ),
      store: offer.store || offer.obchod || "",
      checked: false,
    };

    saveShoppingList([item, ...shoppingList]);
    setMessage("Výrobek byl přidán do nákupního seznamu.");
    setActive("shopping");
  }

  function toggleShoppingItem(id) {
    saveShoppingList(
      shoppingList.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  }

  function deleteShoppingItem(id) {
    saveShoppingList(shoppingList.filter((item) => item.id !== id));
  }

  const filteredOffers =
    selectedStore === "Všechny"
      ? offers
      : offers.filter(
          (offer) =>
            (offer.store || offer.obchod || "").toLowerCase() ===
            selectedStore.toLowerCase()
        );

  const total = shoppingList.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const boughtTotal = shoppingList
    .filter((item) => item.checked)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);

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
              style={primaryButton}
            >
              {showForm ? "Zavřít formulář" : "+ Přidat akční nabídku"}
            </button>

            {showForm && (
              <form onSubmit={addOffer} style={formStyle}>
                <h2 style={formTitle}>Nová akční nabídka</h2>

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

                <button type="submit" style={primaryButton}>
                  Uložit nabídku
                </button>
              </form>
            )}

            {message && (
              <p style={{ color: "#5595c8", fontWeight: "bold" }}>
                {message}
              </p>
            )}

            <div style={filterStyle}>
              {stores.map((store) => (
                <button
                  key={store}
                  onClick={() => setSelectedStore(store)}
                  style={{
                    ...filterButton,
                    background:
                      selectedStore === store ? "#5595c8" : "#ffffff",
                    color:
                      selectedStore === store ? "#ffffff" : "#456078",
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
              {filteredOffers.map((offer, index) => (
                <article key={offer.id || index} style={cardStyle}>
                  <small style={{ color: "#5595c8", fontWeight: "bold" }}>
                    {offer.store || offer.obchod || "Obchod neuveden"}
                  </small>

                  <h2 style={formTitle}>
                    {offer.name || offer.product || offer.nazev || "Produkt"}
                  </h2>

                  <p
                    style={{
                      fontSize: 20,
                      fontWeight: "bold",
                      color: "#34536d",
                    }}
                  >
                    {offer.price ?? offer.cena ?? "Cena neuvedena"} Kč
                  </p>

                  {(offer.original_price ?? offer.puvodni_cena) != null && (
                    <p style={mutedText}>
                      Původně {offer.original_price ?? offer.puvodni_cena} Kč
                    </p>
                  )}

                  {(offer.package || offer.baleni || offer.gramaz) && (
                    <p>
                      Balení: {offer.package || offer.baleni || offer.gramaz}
                    </p>
                  )}

                  {(offer.valid_until || offer.platnost_do) && (
                    <p>Platnost do: {offer.valid_until || offer.platnost_do}</p>
                  )}

                  {offer.id && (
                    <button
                      onClick={() => deleteOffer(offer.id)}
                      style={deleteButton}
                    >
                      Odstranit nabídku
                    </button>
                  )}

                  <button
                    onClick={() => addOfferToShopping(offer)}
                    style={primaryButton}
                  >
                    + Přidat do nákupu
                  </button>
                </article>
              ))}
            </div>
          </>
        )}

        {active === "shopping" && (
          <>
            <section style={summaryStyle}>
              <p style={mutedText}>Celková cena nákupního seznamu</p>
              <h2
                style={{
                  color: "#34536d",
                  fontSize: 28,
                  margin: "5px 0",
                }}
              >
                {total.toFixed(2)} Kč
              </h2>
              <p style={mutedText}>Nakoupeno: {boughtTotal.toFixed(2)} Kč</p>
              <p style={mutedText}>
                Zbývá: {(total - boughtTotal).toFixed(2)} Kč
              </p>
            </section>

            {message && (
              <p style={{ color: "#5595c8", fontWeight: "bold" }}>
                {message}
              </p>
            )}

            <form onSubmit={addShoppingItem} style={formStyle}>
              <h2 style={formTitle}>Přidat do nákupu</h2>

              <label>Název potraviny</label>
              <input
                value={shoppingForm.name}
                onChange={(e) =>
                  setShoppingForm({
                    ...shoppingForm,
                    name: e.target.value,
                  })
                }
                placeholder="Např. Mléko"
                required
                style={fieldStyle}
              />

              <label>Počet balení</label>
              <input
                type="number"
                min="1"
                step="1"
                value={shoppingForm.quantity}
                onChange={(e) =>
                  setShoppingForm({
                    ...shoppingForm,
                    quantity: e.target.value,
                  })
                }
                required
                style={fieldStyle}
              />

              <label>Velikost jednoho balení</label>
              <input
                value={shoppingForm.packageSize}
                onChange={(e) =>
                  setShoppingForm({
                    ...shoppingForm,
                    packageSize: e.target.value,
                  })
                }
                placeholder="Např. 1 litr nebo 500 g"
                style={fieldStyle}
              />

              <label>Cena za celé jedno balení v Kč</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={shoppingForm.price}
                onChange={(e) =>
                  setShoppingForm({
                    ...shoppingForm,
                    price: e.target.value,
                  })
                }
                placeholder="Např. 24,90"
                required
                style={fieldStyle}
              />

              <label>Obchod (nepovinné)</label>
              <select
                value={shoppingForm.store}
                onChange={(e) =>
                  setShoppingForm({
                    ...shoppingForm,
                    store: e.target.value,
                  })
                }
                style={fieldStyle}
              >
                <option value="">Bez výběru</option>
                {stores.filter((s) => s !== "Všechny").map((store) => (
                  <option key={store} value={store}>{store}</option>
                ))}
              </select>

              <button type="submit" style={primaryButton}>
                + Přidat položku
              </button>
            </form>

            <h2 className="section-title">Co potřebuješ koupit?</h2>

            {shoppingList.length === 0 && (
              <section className="placeholder">
                <div className="placeholder-icon">🧺</div>
                <h2>Seznam je zatím prázdný.</h2>
                <p>Přidej první potravinu pomocí formuláře výše.</p>
              </section>
            )}

            <div style={{ display: "grid", gap: 10 }}>
              {shoppingList.map((item) => (
                <article
                  key={item.id}
                  style={{
                    ...cardStyle,
                    opacity: item.checked ? 0.6 : 1,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={item.checked}
                      onChange={() => toggleShoppingItem(item.id)}
                      style={{
                        width: 21,
                        height: 21,
                        marginTop: 4,
                      }}
                    />

                    <div style={{ flex: 1 }}>
                      <h3
                        style={{
                          margin: "0 0 7px",
                          color: "#34536d",
                          textDecoration: item.checked
                            ? "line-through"
                            : "none",
                        }}
                      >
                        {item.name}
                      </h3>

                      <p style={mutedText}>
                        {item.quantity} × {item.packageSize || "balení"}
                      </p>

                      {item.store && (
                        <p style={mutedText}>Obchod: {item.store}</p>
                      )}

                      <strong style={{ color: "#34536d" }}>
                        {(item.quantity * item.price).toFixed(2)} Kč
                      </strong>
                    </div>

                    <button
                      onClick={() => deleteShoppingItem(item.id)}
                      style={deleteButton}
                    >
                      Smazat
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {active !== "home" &&
          active !== "offers" &&
          active !== "shopping" && (
            <section className="placeholder">
              <div className="placeholder-icon">
                {sections.find((item) => item.id === active)?.icon}
              </div>
              <h2>{titles[active]}</h2>
              <p>Tuhle část teď společně vytvoříme.</p>
              <button
                className="back-button"
                onClick={() => setActive("home")}
              >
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

const primaryButton = {
  width: "100%",
  padding: 14,
  borderRadius: 14,
  background: "#5595c8",
  color: "white",
  fontWeight: "bold",
  margin: "12px 0",
};

const formStyle = {
  background: "white",
  borderRadius: 20,
  padding: 18,
  display: "grid",
  gap: 12,
  boxShadow: "0 4px 15px #718ca012",
  margin: "15px 0",
};

const formTitle = {
  color: "#34536d",
  fontSize: 19,
};

const fieldStyle = {
  width: "100%",
  padding: 13,
  border: "1px solid #dce6ee",
  borderRadius: 12,
  background: "#f9fbfd",
  color: "#34536d",
  font: "inherit",
};

const filterStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
  margin: "18px 0",
};

const filterButton = {
  padding: "10px 14px",
  borderRadius: 18,
  border: "1px solid #dceeff",
  fontWeight: "bold",
  fontSize: 12,
};

const cardStyle = {
  background: "#ffffff",
  borderRadius: 20,
  padding: 18,
  boxShadow: "0 4px 15px #718ca012",
};

const summaryStyle = {
  background: "linear-gradient(135deg, #dceeff, #edf5fc)",
  padding: 20,
  borderRadius: 20,
  marginBottom: 15,
};

const mutedText = {
  color: "#8299ab",
  fontSize: 13,
};

const deleteButton = {
  color: "#b36b75",
  background: "#fff1f2",
  borderRadius: 12,
  padding: "9px 13px",
};

createRoot(document.getElementById("root")).render(<App />);
