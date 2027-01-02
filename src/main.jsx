import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { createWorker } from "tesseract.js";
import { recipes as recipesPart1 } from "./recipes-1";
import { recipes as recipesPart2 } from "./recipes-2";
import "./style.css";

const allRecipes = [...recipesPart1, ...recipesPart2].map((recipe, index) => ({
  ...recipe,
  id: index + 1,
}));

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

const sections = [
  { id: "home", icon: "⌂", label: "Přehled" },
  { id: "offers", icon: "🛍️", label: "Akce" },
  { id: "plan", icon: "🍲", label: "Jídelníček" },
  { id: "shopping", icon: "🧺", label: "Nákup" },
  { id: "pantry", icon: "🥫", label: "Zásoby" },
];

const stores = ["Všechny", "Tesco", "Albert", "Lidl", "Kaufland", "Billa", "Rohlík.cz"];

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

function readLocalArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function normalizeStore(value) {
  return String(value || "").trim().toLocaleLowerCase("cs");
}
const weekDays = [
  "Pondělí",
  "Úterý",
  "Středa",
  "Čtvrtek",
  "Pátek",
  "Sobota",
  "Neděle",
];

const mealTypes = [
  "Snídaně",
  "Dopolední svačina",
  "Oběd",
  "Odpolední svačina",
  "Studená večeře",
  "Teplá večeře",
];
function App() {
  const [active, setActive] = useState("home");
  const [mealPlan, setMealPlan] = useState(() => {
  try {
    return JSON.parse(
      localStorage.getItem("spajz-meal-plan") || "{}"
    );
  } catch {
    return {};
  }
});

useEffect(() => {
  localStorage.setItem(
    "spajz-meal-plan",
    JSON.stringify(mealPlan)
  );
}, [mealPlan]);

function updateMeal(day, meal, value) {
  setMealPlan((previous) => ({
    ...previous,
    [day]: {
      ...(previous[day] || {}),
      [meal]: value,
    },
  }));
}
const [adults, setAdults] = useState(() =>
  Number(localStorage.getItem("spajz-adults") ?? 1)
);

const [children, setChildren] = useState(() =>
  Number(localStorage.getItem("spajz-children") ?? 0)
);

const [childPortion, setChildPortion] = useState(() =>
  Number(localStorage.getItem("spajz-child-portion") ?? 0.5)
);

const totalPortions = adults + children * childPortion;
  useEffect(() => {
  localStorage.setItem("spajz-adults", String(adults));
  localStorage.setItem("spajz-children", String(children));
  localStorage.setItem("spajz-child-portion", String(childPortion));
}, [adults, children, childPortion]);
  const [offers, setOffers] = useState([]);
  const [tescoCatalog, setTescoCatalog] = useState([]);
  const [selectedStore, setSelectedStore] = useState("Všechny");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [updatedAt, setUpdatedAt] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const [shoppingList, setShoppingList] = useState(() =>
    readLocalArray("spajz-shopping-list")
  );
  const [shoppingStore, setShoppingStore] = useState(
  () => localStorage.getItem("spajz-shopping-store") || "Tesco"
);
  const [shoppingForm, setShoppingForm] = useState(emptyShoppingForm);

  const [pdfStore, setPdfStore] = useState("Tesco");
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState("");
  const [pdfOffers, setPdfOffers] = useState([]);
  const [pdfFileName, setPdfFileName] = useState("");
  useEffect(() => {
  let cancelled = false;

  async function loadTescoCatalog() {
    try {
      const response = await fetch(
        `${import.meta.env.BASE_URL}data/tesco-catalog.json`
      );

      if (!response.ok) {
        throw new Error("Katalog Tesco se nepodařilo načíst.");
      }

      const data = await response.json();

      if (!cancelled) {
        setTescoCatalog(
          Array.isArray(data.products) ? data.products : []
        );
      }
    } catch (err) {
      console.error(err);
    }
  }

  loadTescoCatalog();

  return () => {
    cancelled = true;
  };
}, []);


  useEffect(() => {
    if (active !== "offers" && active !== "shopping") return;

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

        let rohlikOffers = [];

        try {
          const rohlikResponse = await fetch(
            `${import.meta.env.BASE_URL}data/rohlik-offers.json`
          );

          if (rohlikResponse.ok) {
            const rohlikData = await rohlikResponse.json();

            if (Array.isArray(rohlikData.offers)) {
              rohlikOffers = rohlikData.offers;
            }
          }
        } catch {
          // Rohlík je samostatný zdroj. Ostatní obchody fungují dál.
        }

        const saved = readLocalArray("spajz-manual-offers");

        if (!cancelled) {
          setOffers([...saved, ...data.offers, ...rohlikOffers]);
          setUpdatedAt(data.updated_at || null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Nabídky se nepodařilo načíst.");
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

    const updated = [
      newOffer,
      ...readLocalArray("spajz-manual-offers"),
    ];

    localStorage.setItem(
      "spajz-manual-offers",
      JSON.stringify(updated)
    );

    setOffers((previous) => [newOffer, ...previous]);
    setForm(emptyForm);
    setShowForm(false);
    setSelectedStore("Všechny");
    setMessage("Nabídka byla uložena.");
  }

  function deleteOffer(id) {
    const saved = readLocalArray("spajz-manual-offers");

    localStorage.setItem(
      "spajz-manual-offers",
      JSON.stringify(saved.filter((offer) => offer.id !== id))
    );

    setOffers((previous) =>
      previous.filter((offer) => offer.id !== id)
    );

    setMessage("Nabídka byla odstraněna.");
  }

  function saveShoppingList(updated) {
    setShoppingList(updated);
    localStorage.setItem(
      "spajz-shopping-list",
      JSON.stringify(updated)
    );
  }
  function addSelectedRecipesToShopping() {
  const totals = new Map();

  const normalize = (value) =>
    String(value || "")
      .toLocaleLowerCase("cs")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();

  function parsePackage(value) {
    const match = String(value || "").match(
      /(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|ks|kusů|kus)?/i
    );

    if (!match) return null;

    let amount = Number(match[1].replace(",", "."));
    let unit = (match[2] || "").toLowerCase();

    if (unit === "kg") {
      amount *= 1000;
      unit = "g";
    }
    if (unit === "l") {
      amount *= 1000;
      unit = "ml";
    }
    if (unit === "kus" || unit === "kusů") unit = "ks";

    return { amount, unit };
  }

  Object.values(mealPlan).forEach((day) => {
    Object.values(day || {}).forEach((recipeName) => {
      if (!recipeName) return;

      const recipe = allRecipes.find(
        (item) => item.name === recipeName
      );
      if (!recipe) return;

      const multiplier =
        totalPortions / (Number(recipe.servings) || 1);

      (recipe.ingredients || []).forEach((ingredient) => {
        const name = String(ingredient.name || "").trim();
        const unit = String(ingredient.unit || "").trim();
        const amount = Number(ingredient.amount) || 0;

        if (!name || amount <= 0) return;

        const key = normalize(name) + "|" + normalize(unit);

        const current = totals.get(key) || {
          name,
          unit,
          amount: 0,
        };

        current.amount += amount * multiplier;
        totals.set(key, current);
      });
    });
  });

  if (totals.size === 0) {
    setMessage("Nejdřív vyber alespoň jeden recept v jídelníčku.");
    return;
  }

      const storeOffers =
    normalize(shoppingStore) === "tesco"
      ? tescoCatalog.map((product) => {
          const name = String(product.name || "");
          const normalizedName = normalize(name);
          const packageMatch = name.match(
            /(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|ks|kus)\b/i
          );

          let packageSize = packageMatch ? packageMatch[0] : "";

          if (
            !packageSize &&
            normalizedName === "organic banany" &&
            normalize(product.category) === "bio"
          ) {
            packageSize = "1 ks (cca 180 g)";
          }

          if (
            !packageSize &&
            normalizedName === "cesnek" &&
            normalize(product.category) === "zelenina"
          ) {
            packageSize = "1 hlavička";
          }

          return {
            ...product,
            store: "Tesco",
            package: packageSize,
          };
        })
      : offers.filter(
          (offer) =>
            normalize(offer.store || offer.obchod) ===
            normalize(shoppingStore)
        );

  const generatedItems = [...totals.values()].map((item, index) => {
        const ingredientName = normalize(item.name);

    
    const matches = storeOffers.filter((offer) => {
  const productName = normalize(
    offer.name || offer.product || offer.nazev
  );
  const category = normalize(offer.category || "");

  const hasWord = (text, word) =>
    new RegExp(`(^|\\s)${word}($|\\s)`).test(text);

  // Máslo – pouze skutečné máslo, ne fazole ani pomazánky.
  if (ingredientName === "maslo") {
    return (
      hasWord(productName, "maslo") &&
      !/fazol|arasid|pomazank|rostlinny|margarin/.test(productName) &&
      /maslo|margarin/.test(category)
    );
  }

  // Chléb – ne mouka, směsi na pečení ani jiné výrobky.
  if (ingredientName === "chleb") {
    return (
      hasWord(productName, "chleb") &&
      !/mouka|mouky|sm[eě]s|krutony|strouhank|knedlik/.test(productName) &&
      /pecivo|chleb/.test(category)
    );
  }

  // Toastový chléb – pouze toastový výrobek.
  if (ingredientName.includes("toast")) {
    return (
      productName.includes("toast") &&
      /pecivo/.test(category) &&
      !/pomazank|chips|susenk/.test(productName)
    );
  }

  // Pomazánkové máslo.
  if (ingredientName.includes("pomazankove maslo")) {
    return (
      productName.includes("pomazankove") &&
      productName.includes("maslo")
    );
  }

  // Arašídové máslo.
  if (ingredientName.includes("arasidove maslo")) {
    return (
      productName.includes("arasidove") &&
      productName.includes("maslo")
    );
  }

  // Tvaroh – měkký polotučný.
  if (ingredientName.includes("tvaroh")) {
    return (
      productName.includes("tvaroh") &&
      productName.includes("polotucny") &&
      !/tvarohovy syr|syrovy/.test(productName) &&
      category.includes("syry a tvarohy")
    );
  }

  // Eidam – skutečný sýr, ne rostlinná náhražka.
  if (ingredientName.includes("eidam")) {
    return (
      productName.includes("eidam") &&
      category.includes("syry a tvarohy") &&
      !/violife|rostlinny|rostlinne|vegan|plant/.test(productName)
    );
  }

  // Banány – čerstvé ovoce.
  if (ingredientName.includes("banan")) {
    return (
      productName.includes("banan") &&
      /ovoce|zelenina|bio/.test(category) &&
      !/jogurt|dezert|zmrzlina|susenk|tycink|detska strava/.test(productName)
    );
  }

  // Passata – pasírovaná rajčata.
  if (ingredientName.includes("passata") || ingredientName.includes("pasata")) {
    return (
      /pasirovana rajcata|omacka z pasirovanych rajcat/.test(productName) &&
      !/protlak|ke[cč]up|ryba|tunak|makrela|sardink/.test(productName)
    );
  }

  // Kakao – kakaový prášek, ne sladkosti s kakaem.
  if (ingredientName === "kakao") {
    return (
      hasWord(productName, "kakao") &&
      !/dezert|croissant|oplatk|susenk|pomazank|tycink|cokolad/.test(productName) &&
      /kakao|kav|caj|peceni/.test(category)
    );
  }

       // Pažitka – pouze samotná bylinka, ne sýrové pomazánky.
  if (ingredientName.includes("pazitka")) {
    return (
      productName.includes("pazitka") &&
      category.includes("bylinky")
    );
  }

  // Cottage – pouze skutečný cottage sýr, ne cottage pomazánky.
  if (ingredientName.includes("cottage")) {
    return (
      productName.includes("cottage") &&
      category.includes("syry a tvarohy") &&
      !/pomazank|tunak|losos|paprick|zeleninou|repa/.test(productName)
    );
  } 
  // Obecné hledání: všechna slova suroviny musí být v názvu.
  const words = ingredientName.split(/\s+/).filter(Boolean);

  return words.every((word) => productName.includes(word));
});

      const suitableOffers = matches
    .map((offer) => {
      const productName = normalize(
        offer.name || offer.product || offer.nazev
      );

      const ingredientName = normalize(item.name);
      const originalUnit = normalize(item.unit);
      let requiredUnit = originalUnit;
      let requiredAmount = Number(item.amount) || 0;

      if (requiredUnit === "kg") {
        requiredUnit = "g";
        requiredAmount *= 1000;
      }
      if (requiredUnit === "l") {
        requiredUnit = "ml";
        requiredAmount *= 1000;
      }
      if (["kus", "kusů"].includes(requiredUnit)) {
        requiredUnit = "ks";
      }

      const price = Number(
        String(offer.price ?? offer.cena ?? 0).replace(",", ".")
      );

      if (!price || !requiredAmount) return null;

      const pack = parsePackage(
        offer.package || offer.baleni || offer.gramaz
      );

      // Vážení eidamu: cena je za kilogram.
      if (
        ingredientName.includes("eidam") &&
        productName.includes("eidam 30%") &&
        requiredUnit === "g"
      ) {
        const unitPrice = Number(offer.unit_price) || price;
        return {
          offer,
          pack: { amount: requiredAmount, unit: "g" },
          price: unitPrice * requiredAmount / 1000,
          quantity: 1,
        };
      }

      // Volné banány: orientačně jeden kus = 180 g.
      if (
        ingredientName.includes("banan") &&
        productName === "organic banany"
      ) {
        const unitPrice = 49.9;
        const grams = requiredUnit === "ks"
          ? requiredAmount * 180
          : requiredUnit === "g"
            ? requiredAmount
            : 0;

        if (!grams) return null;

        return {
          offer,
          pack: { amount: grams, unit: "g" },
          price: unitPrice * grams / 1000,
          quantity: 1,
        };
      }

      // Volný česnek: orientačně jedna hlavička = 5 stroužků.
      if (
        ingredientName.includes("cesnek") &&
        productName === "cesnek"
      ) {
        const heads = originalUnit.includes("strouzek")
          ? Math.ceil(requiredAmount / 5)
          : requiredUnit === "ks"
            ? Math.ceil(requiredAmount)
            : 0;

        if (!heads) return null;

        return {
          offer,
          pack: { amount: heads, unit: "hlavička" },
          price: price * heads,
          quantity: 1,
        };
      }

                  // Volně vážené potraviny – cena podle kilogramu nebo litru.
      if (
        !pack &&
        (
          (normalize(offer.unit_type) === "kg" && requiredUnit === "g") ||
          (normalize(offer.unit_type) === "l" && requiredUnit === "ml")
        )
      ) {
        const unitPrice = Number(offer.unit_price) || price;

        return {
          offer,
          pack: { amount: requiredAmount, unit: requiredUnit },
          price: unitPrice * requiredAmount / 1000,
          quantity: 1,
        };
      }

      // Zboží prodávané po kusech – například okurka.
      if (
        !pack &&
        normalize(offer.unit_type) === "kus" &&
        requiredUnit === "ks"
      ) {
        const unitPrice = Number(offer.unit_price) || price;

        return {
          offer,
          pack: { amount: 1, unit: "ks" },
          price: unitPrice,
          quantity: Math.ceil(requiredAmount),
        };
      }

      if (!pack || !pack.amount) return null;

      // U passaty bereme 1 g přibližně jako 1 ml.
      if (
        (ingredientName.includes("passata") ||
          ingredientName.includes("pasata")) &&
        ["g", "ml"].includes(pack.unit) &&
        ["g", "ml"].includes(requiredUnit)
      ) {
        pack.unit = requiredUnit;
      }

      if (pack.unit !== requiredUnit) return null;

      return {
        offer,
        pack,
        price,
        quantity: Math.ceil(requiredAmount / pack.amount),
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.price / a.pack.amount - b.price / b.pack.amount);

    const best = suitableOffers[0];

    if (!best) {
      return {
        id: Date.now() + index,
        name: item.name,
        quantity: 0,
        packageSize: `${Number(item.amount.toFixed(2))} ${item.unit} potřeba`,
        price: 0,
        store: shoppingStore,
        checked: false,
        source: "meal-plan",
        available: false,
      };
    }

    return {
      id: Date.now() + index,
      name: item.name,
      quantity: best.quantity,
      packageSize: ingredientName.includes("banan")
  ? `${best.pack.amount} g (cca ${Math.ceil(best.pack.amount / 180)} ks)`
  : best.offer.package || best.offer.baleni || best.offer.gramaz || `${best.pack.amount} ${best.pack.unit}`,
      price: best.price,
      store: shoppingStore,
      checked: false,
      source: "meal-plan",
      available: true,
    };
  });

  const manualItems = shoppingList.filter(
    (item) => item.source !== "meal-plan"
  );

  saveShoppingList([...manualItems, ...generatedItems]);

  const missing = generatedItems.filter((item) => !item.available).length;

  setMessage(
    `Přidáno ${generatedItems.length} surovin. Nenalezeno v ${shoppingStore}: ${missing}.`
  );
}
  function addShoppingItem(event) {
    event.preventDefault();

    const item = {
      id: Date.now(),
      name: shoppingForm.name.trim(),
      quantity: Math.max(1, Number(shoppingForm.quantity) || 1),
      packageSize: shoppingForm.packageSize.trim(),
      price: Number(shoppingForm.price) || 0,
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
      packageSize:
        offer.package || offer.baleni || offer.gramaz || "",
      price:
        Number(
          String(offer.price ?? offer.cena ?? 0).replace(",", ".")
        ) || 0,
      store: offer.store || offer.obchod || "",
      checked: false,
    };

    saveShoppingList([item, ...shoppingList]);
    setMessage("Položka byla přidána do nákupního seznamu.");
  }

  function toggleShoppingItem(id) {
    saveShoppingList(
      shoppingList.map((item) =>
        item.id === id
          ? { ...item, checked: !item.checked }
          : item
      )
    );
  }

  function deleteShoppingItem(id) {
    saveShoppingList(
      shoppingList.filter((item) => item.id !== id)
    );
  }

  async function readPdf(file) {
    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer),
    }).promise;

    const allLines = [];

    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      const rows = new Map();

      for (const item of content.items) {
        if (!item.str || !item.str.trim()) continue;

        const y = Math.round(item.transform[5] / 3) * 3;
        const x = item.transform[4];

        if (!rows.has(y)) rows.set(y, []);

        rows.get(y).push({
          x,
          text: item.str.trim(),
        });
      }

      const sortedRows = [...rows.entries()].sort(
        (a, b) => b[0] - a[0]
      );

      for (const [, parts] of sortedRows) {
        const sortedParts = parts.sort((a, b) => a.x - b.x);
        let block = [];
        let previousX = null;

        for (const part of sortedParts) {
          if (
            previousX !== null &&
            part.x - previousX > 55 &&
            block.length
          ) {
            const text = block
              .map((entry) => entry.text)
              .join(" ")
              .replace(/\s+/g, " ")
              .trim();

            if (text) allLines.push(text);
            block = [];
          }

          block.push(part);
          previousX = part.x;
        }

        const text = block
          .map((entry) => entry.text)
          .join(" ")
          .replace(/\s+/g, " ")
          .trim();

        if (text) allLines.push(text);
      }
    }

    return allLines;
  }

  async function readPdfWithOcr(file) {
    const buffer = await file.arrayBuffer();

    const pdf = await pdfjsLib.getDocument({
      data: new Uint8Array(buffer),
    }).promise;

    const worker = await createWorker("ces");
    const allLines = [];

    try {
      for (
        let pageNumber = 1;
        pageNumber <= pdf.numPages;
        pageNumber++
      ) {
        setMessage(
          `OCR čte stránku ${pageNumber} z ${pdf.numPages}…`
        );

        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Nepodařilo se vytvořit plátno pro OCR.");
        }

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
          canvasContext: context,
          viewport,
        }).promise;

        const result = await worker.recognize(canvas);

        allLines.push(
          ...(result.data.text || "")
            .split(/\n/)
            .map((line) => line.trim())
            .filter(Boolean)
        );

        canvas.width = 0;
        canvas.height = 0;
      }
    } finally {
      await worker.terminate();
    }

    return allLines;
  }

  function parsePdfLines(lines, store) {
    const found = [];
    const seen = new Set();

    function cleanText(value) {
      return value
        .replace(/https?:\/\/\S+/gi, " ")
        .replace(/www\.\S+/gi, " ")
        .replace(/\b(?:Kč|CZK)\b/gi, " ")
        .replace(
          /\b(?:sleva|ušetříte|akce týdne|super cena|platnost do)\b/gi,
          " "
        )
        .replace(/\s+/g, " ")
        .replace(/^[\s|:;,.–—-]+|[\s|:;,.–—-]+$/g, "")
        .trim();
    }

    for (const rawLine of lines) {
      const line = String(rawLine || "")
        .replace(/\s+/g, " ")
        .trim();

      if (!line || line.length > 180) continue;

      const priceMatches = [
        ...line.matchAll(/(?:^|\s)(\d{1,4}[,.]\d{2})(?=\s|$)/g),
      ];

      if (!priceMatches.length) continue;

      const priceMatch = priceMatches[priceMatches.length - 1];
      const price = Number(priceMatch[1].replace(",", "."));

      if (
        !Number.isFinite(price) ||
        price <= 0 ||
        price > 100000
      ) {
        continue;
      }

      let beforePrice = line.slice(0, priceMatch.index).trim();
      let afterPrice = line
        .slice(priceMatch.index + priceMatch[0].length)
        .trim();

      beforePrice = beforePrice.replace(/\b\d{1,3}\s?%/g, " ");

      afterPrice = afterPrice.replace(
        /\b(?:Kč\s?\/\s?(?:kg|l|100\s?g|100\s?ml)|od|jen)\b/gi,
        " "
      );

      const packageMatch = line.match(
        /\b\d+(?:[,.]\d+)?\s?(?:kg|g|ml|l|ks|kusů|kusy)\b/i
      );

      const packageSize = packageMatch
        ? packageMatch[0].replace(/\s+/g, " ")
        : "";

      let name = cleanText(beforePrice);

      if (name.length < 3) {
        name = cleanText(afterPrice);
      }

      if (packageMatch) {
        name = cleanText(name.replace(packageMatch[0], " "));
      }

      if (
        name.length < 3 ||
        name.length > 90 ||
        !/[a-zá-ž]/i.test(name)
      ) {
        continue;
      }

      if (
        /^(?:platnost|www|sleva|ušetříte|akce|nabídka|od|do)\b/i.test(name) ||
        /\b(?:platnost|www\.|ušetříte|akce týdne|leták|strana)\b/i.test(name) ||
        /^\d+[\s./-]*\d*$/.test(name)
      ) {
        continue;
      }

      const key = name.toLocaleLowerCase("cs") + "|" + price;

      if (seen.has(key)) continue;
      seen.add(key);

      found.push({
        id: `${Date.now()}-${found.length}`,
        store,
        name,
        price,
        original_price: null,
        package: packageSize,
        valid_until: "",
      });
    }

    return found;
  }

  async function handlePdfUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setPdfError("");
    setPdfOffers([]);
    setPdfFileName(file.name);
    setMessage("");

    if (
      file.type !== "application/pdf" &&
      !file.name.toLowerCase().endsWith(".pdf")
    ) {
      setPdfError("Vyber prosím soubor PDF.");
      event.target.value = "";
      return;
    }

    setPdfLoading(true);

    try {
      setMessage("Nejdřív zkouším přečíst text PDF…");

      let lines = await readPdf(file);
      let found = parsePdfLines(lines, pdfStore);

      if (found.length === 0) {
        setMessage("Text se nepodařilo rozpoznat. Spouštím OCR…");
        lines = await readPdfWithOcr(file);
        found = parsePdfLines(lines, pdfStore);
      }

      if (found.length === 0) {
        setPdfError(
          "Ani pomocí OCR se nepodařilo rozpoznat nabídky. Zkusíme ještě upravit rozpoznávání tohoto letáku."
        );
        setMessage("");
      } else {
        setPdfOffers(found);
        setMessage(
          `Nalezeno přibližně ${found.length} možných nabídek. Zkontroluj je před uložením.`
        );
      }
    } catch (err) {
      console.error(err);

      setPdfError(
        "PDF se nepodařilo přečíst. U naskenovaného letáku může selhat stažení OCR jazykových dat."
      );

      setMessage("");
    } finally {
      setPdfLoading(false);
      event.target.value = "";
    }
  }

  function updatePdfOffer(id, field, value) {
    setPdfOffers((previous) =>
      previous.map((offer) =>
        offer.id === id
          ? { ...offer, [field]: value }
          : offer
      )
    );
  }

  function removePdfOffer(id) {
    setPdfOffers((previous) =>
      previous.filter((offer) => offer.id !== id)
    );
  }

  function savePdfOffers() {
    const validOffers = pdfOffers
      .filter(
        (offer) =>
          offer.name.trim() && Number(offer.price) > 0
      )
      .map((offer) => ({
        ...offer,
        id: `${Date.now()}-${Math.random()}`,
        price: Number(offer.price),
      }));

    if (!validOffers.length) {
      setPdfError("Není tu žádná platná nabídka k uložení.");
      return;
    }

    const updated = [
      ...validOffers,
      ...readLocalArray("spajz-manual-offers"),
    ];

    localStorage.setItem(
      "spajz-manual-offers",
      JSON.stringify(updated)
    );

    setOffers((previous) => [...validOffers, ...previous]);
    setPdfOffers([]);
    setPdfFileName("");
    setPdfError("");
    setMessage(
      `Uloženo ${validOffers.length} nabídek z letáku.`
    );
    setSelectedStore("Všechny");
  }

  // Jediné místo, kde se filtrují nabídky podle obchodu.
  const filteredOffers =
    selectedStore === "Všechny"
      ? offers
      : offers.filter((offer) => {
          const storeName = normalizeStore(
            offer.store || offer.obchod
          );

          return storeName === normalizeStore(selectedStore);
        });

  const total = shoppingList.reduce(
    (sum, item) =>
      sum +
      (Number(item.price) || 0) *
        (Number(item.quantity) || 0),
    0
  );

  const boughtTotal = shoppingList
    .filter((item) => item.checked)
    .reduce(
      (sum, item) =>
        sum +
        (Number(item.price) || 0) *
          (Number(item.quantity) || 0),
      0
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
        <div className="brand">
          Spajz<span>.</span>
        </div>
        <div className="tagline">MOJE CHYTRÁ KUCHYNĚ</div>
      </header>

      <main className="content">
        <p className="eyebrow">
          CHYTŘE NAKOUPENO. DOBŘE UVAŘENO.
        </p>

        <h1>{titles[active]}</h1>

        {active === "home" && (
          <>
            <section className="welcome">
              <div className="welcome-icon">🩵</div>
              <h2>Všechno pro tvoji kuchyni na jednom místě.</h2>
              <p>
                Plánuj jídla, sleduj akce a měj nákupy pod kontrolou.
              </p>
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
                  {stores
                    .filter((s) => s !== "Všechny")
                    .map((store) => (
                      <option key={store} value={store}>
                        {store}
                      </option>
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

            <section style={formStyle}>
              <h2 style={formTitle}>📄 Nahrát leták v PDF</h2>

              <p style={mutedText}>
                Vyber PDF letáku z telefonu. Spajz zkusí rozpoznat
                výrobky a ceny.
              </p>

              <label>Obchod z letáku</label>

              <select
                value={pdfStore}
                onChange={(e) => setPdfStore(e.target.value)}
                style={fieldStyle}
              >
                {stores
                  .filter((s) => s !== "Všechny")
                  .map((store) => (
                    <option key={store} value={store}>
                      {store}
                    </option>
                  ))}
              </select>

              <label
                htmlFor="pdf-upload"
                style={{
                  ...primaryButton,
                  display: "block",
                  textAlign: "center",
                  boxSizing: "border-box",
                  cursor: "pointer",
                }}
              >
                Vybrat PDF z telefonu
              </label>

              <input
                id="pdf-upload"
                type="file"
                accept="application/pdf,.pdf"
                onChange={handlePdfUpload}
                style={{ display: "none" }}
              />

              {pdfLoading && <p>Čtu leták, chvilku strpení…</p>}

              {pdfFileName && (
                <p style={mutedText}>Soubor: {pdfFileName}</p>
              )}

              {pdfError && (
                <p style={{ color: "#b36b75", fontWeight: "bold" }}>
                  {pdfError}
                </p>
              )}

              {pdfOffers.length > 0 && (
                <>
                  <h3 style={formTitle}>
                    Zkontroluj rozpoznané nabídky
                  </h3>

                  <p style={mutedText}>
                    Údaje mohou být nepřesné. Před uložením oprav
                    názvy a ceny.
                  </p>

                  <div style={{ display: "grid", gap: 12 }}>
                    {pdfOffers.map((offer) => (
                      <article
                        key={offer.id}
                        style={{
                          ...cardStyle,
                          border: "1px solid #dceeff",
                        }}
                      >
                        <label>Název výrobku</label>
                        <input
                          value={offer.name}
                          onChange={(e) =>
                            updatePdfOffer(
                              offer.id,
                              "name",
                              e.target.value
                            )
                          }
                          style={fieldStyle}
                        />

                        <label>Cena v Kč</label>
                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={offer.price}
                          onChange={(e) =>
                            updatePdfOffer(
                              offer.id,
                              "price",
                              e.target.value
                            )
                          }
                          style={fieldStyle}
                        />

                        <label>Balení</label>
                        <input
                          value={offer.package}
                          onChange={(e) =>
                            updatePdfOffer(
                              offer.id,
                              "package",
                              e.target.value
                            )
                          }
                          style={fieldStyle}
                        />

                        <button
                          type="button"
                          onClick={() => removePdfOffer(offer.id)}
                          style={deleteButton}
                        >
                          Odebrat tuto nabídku
                        </button>
                      </article>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={savePdfOffers}
                    style={primaryButton}
                  >
                    Uložit zkontrolované nabídky
                  </button>
                </>
              )}
            </section>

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

            <p>
              Vybraný obchod: {selectedStore} | Zobrazeno nabídek:{" "}
              {filteredOffers.length}
            </p>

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
                <p>Přidej nabídku ručně nebo nahraj PDF letáku.</p>
              </section>
            )}

            <div style={{ display: "grid", gap: 12 }}>
              {filteredOffers.map((offer, index) => (
                <article
                  key={`${normalizeStore(offer.store || offer.obchod)}-${offer.id || offer.name || offer.product || offer.nazev || "nabidka"}-${index}`}
                  style={cardStyle}
                >
                  <small
                    style={{ color: "#5595c8", fontWeight: "bold" }}
                  >
                    {offer.store || offer.obchod || "Obchod neuveden"}
                  </small>

                  <h2 style={formTitle}>
                    {offer.name ||
                      offer.product ||
                      offer.nazev ||
                      "Produkt"}
                  </h2>

                  <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: 10,
    flexWrap: "wrap",
    margin: "12px 0",
  }}
>
  {(offer.original_price ?? offer.puvodni_cena) != null && (
    <span style={{
      background: "#e5f5e9",
      color: "#238344",
      padding: "4px 8px",
      borderRadius: 6,
      fontSize: 12,
      fontWeight: "bold",
    }}>
      SLEVA
    </span>
  )}

  <strong style={{
    fontSize: 23,
    color: "#238344",
  }}>
    {offer.price != null || offer.cena != null
  ? Number(String(offer.price ?? offer.cena).replace(",", ".")).toFixed(2).replace(".", ",")
  : "Cena neuvedena"} Kč
  </strong>

  {(offer.original_price ?? offer.puvodni_cena) != null && (
    <span style={{
      color: "#888",
      textDecoration: "line-through",
      fontSize: 14,
    }}>
      {Number(String(offer.original_price ?? offer.puvodni_cena).replace(",", ".")).toFixed(2).replace(".", ",")} Kč
    </span>
  )}
</div>

{(offer.package || offer.baleni || offer.gramaz) && (
  <p>
    Balení: {offer.package || offer.baleni || offer.gramaz}
  </p>
)}

{(offer.valid_until || offer.platnost_do) && (
  <p style={mutedText}>
    Platnost do: {new Date(
      offer.valid_until || offer.platnost_do
    ).toLocaleDateString("cs-CZ")}
  </p>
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
              <p style={mutedText}>
                Celková cena nákupního seznamu
              </p>

              <h2
                style={{
                  color: "#34536d",
                  fontSize: 28,
                  margin: "5px 0",
                }}
              >
                {total.toFixed(2)} Kč
              </h2>

              <p style={mutedText}>
                Nakoupeno: {boughtTotal.toFixed(2)} Kč
              </p>

              <p style={mutedText}>
                Zbývá: {(total - boughtTotal).toFixed(2)} Kč
              </p>
            </section>

            {message && (
              <p style={{ color: "#5595c8", fontWeight: "bold" }}>
                {message}
              </p>
            )}

<label style={{ fontWeight: "bold", display: "block", marginBottom: 8 }}>
  🛒 Nakoupit v jednom obchodě
</label>

<select
  value={shoppingStore}
  onChange={(e) => {
    setShoppingStore(e.target.value);
    localStorage.setItem("spajz-shopping-store", e.target.value);
  }}
  style={fieldStyle}
>
  {stores
    .filter((store) => store !== "Všechny")
    .map((store) => (
      <option key={store} value={store}>
        {store}
      </option>
    ))}
</select>

<button
  type="button"
  onClick={addSelectedRecipesToShopping}
  style={primaryButton}
>
  🧾 Vytvořit seznam z jídelníčku
</button>        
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
                {stores
                  .filter((s) => s !== "Všechny")
                  .map((store) => (
                    <option key={store} value={store}>
                      {store}
                    </option>
                  ))}
              </select>

              <button type="submit" style={primaryButton}>
                + Přidat položku
              </button>
            </form>

            <h2 className="section-title">
              Co potřebuješ koupit?
            </h2>

            {shoppingList.length === 0 && (
              <section className="placeholder">
                <div className="placeholder-icon">🧺</div>
                <h2>Seznam je zatím prázdný.</h2>
                <p>
                  Přidej první potravinu pomocí formuláře výše.
                </p>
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
                      checked={!!item.checked}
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

                      {item.available === false ? (
  <p style={{ color: "#c0392b", fontWeight: "bold" }}>
    ❌ Nenalezeno v obchodě {shoppingStore}
    <br />
    Potřeba: {item.packageSize}
  </p>
) : (
  <>
    <p style={mutedText}>
      {item.quantity} × {item.packageSize || "balení"}
    </p>

    {item.store && (
      <p style={mutedText}>
        Obchod: {item.store}
      </p>
    )}

    <strong style={{ color: "#34536d" }}>
      {(item.quantity * item.price).toFixed(2)} Kč
    </strong>
  </>
)}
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
{active === "plan" && (
  <section style={{
    background: "#ffffff",
    padding: 18,
    borderRadius: 16,
    marginTop: 16,
  }}>
    <h2>Pro koho vaříme?</h2>

    <div style={{ marginBottom: 22 }}>
      <strong>Počet dospělých</strong>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        marginTop: 10,
      }}>
        <button
          onClick={() => setAdults(Math.max(0, adults - 1))}
          style={primaryButton}
        >−</button>

        <strong style={{ fontSize: 22 }}>{adults}</strong>

        <button
          onClick={() => setAdults(adults + 1)}
          style={primaryButton}
        >+</button>
      </div>
    </div>

    <div style={{ marginBottom: 22 }}>
      <strong>Počet dětí</strong>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: 18,
        marginTop: 10,
      }}>
        <button
          onClick={() => setChildren(Math.max(0, children - 1))}
          style={primaryButton}
        >−</button>

        <strong style={{ fontSize: 22 }}>{children}</strong>

        <button
          onClick={() => setChildren(children + 1)}
          style={primaryButton}
        >+</button>
      </div>
    </div>

    <div style={{ marginBottom: 18 }}>
      <strong>Velikost dětské porce</strong>

      <select
        value={childPortion}
        onChange={(e) => setChildPortion(Number(e.target.value))}
        style={fieldStyle}
      >
        <option value="0.5">½ dospělé porce</option>
        <option value="0.75">¾ dospělé porce</option>
        <option value="1">Celá dospělá porce</option>
      </select>
    </div>

        <div style={{
      background: "#eaf5f2",
      padding: 14,
      borderRadius: 12,
    }}>
      <strong>
        Celkem porcí: {totalPortions.toLocaleString("cs-CZ")}
      </strong>
    </div>

    <h2 style={{ marginTop: 28 }}>Týdenní jídelníček</h2>

    {weekDays.map((day) => (
      <div
        key={day}
        style={{
          background: "#f5f8fa",
          padding: 14,
          borderRadius: 12,
          marginBottom: 16,
        }}
      >
        <h3 style={{ color: "#34536d" }}>{day}</h3>

        {mealTypes.map((meal) => {
  const matchingRecipes = allRecipes.filter(
    (recipe) => recipe.category === meal
  );

  const selectedRecipe = matchingRecipes.find(
    (recipe) => recipe.name === mealPlan[day]?.[meal]
  );

  return (
    <div key={meal} style={{ marginBottom: 12 }}>
      <label style={{ fontWeight: "bold" }}>
        {meal}
      </label>

      <select
        value={mealPlan[day]?.[meal] || ""}
        onChange={(e) =>
          updateMeal(day, meal, e.target.value)
        }
        style={fieldStyle}
      >
        <option value="">
          Vyber recept ({matchingRecipes.length})
        </option>

        {matchingRecipes.map((recipe) => (
          <option key={recipe.id} value={recipe.name}>
            {recipe.name} · {recipe.time} min
          </option>
        ))}
      </select>

      {selectedRecipe && (
        <div style={{
          marginTop: 10,
          padding: 12,
          borderRadius: 12,
          background: "#ffffff",
          border: "1px solid #dce6ee",
        }}>
          <strong>{selectedRecipe.name}</strong>

          <p>
            Čas přípravy: {selectedRecipe.time} minut
          </p>

          <strong>Suroviny na 1 porci:</strong>
          <ul>
            {selectedRecipe.ingredients.map((ingredient, index) => (
              <li key={index}>
                {ingredient.name} – {ingredient.amount} {ingredient.unit}
              </li>
            ))}
          </ul>

          <strong>Postup:</strong>
          <ol>
            {selectedRecipe.steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>

          <p>
            Počet porcí pro domácnost: {totalPortions}
          </p>
        </div>
      )}
    </div>
  );
})}
      </div>
    ))}
  </section>
)}
        {active !== "home" &&
          active !== "offers" &&
          active !== "shopping" &&
active !== "plan" && (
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
            className={
              active === item.id ? "nav-item active" : "nav-item"
            }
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
