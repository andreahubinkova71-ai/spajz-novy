import json
from pathlib import Path

DATA_FILE = Path("data/offers.json")


def load_offers():
    if not DATA_FILE.exists():
        return {"updated_at": None, "offers": []}

    return json.loads(DATA_FILE.read_text(encoding="utf-8"))


def main():
    data = load_offers()

    print("Spajz – kontrola úložiště")
    print("Počet uložených nabídek:", len(data["offers"]))
    print("Poslední aktualizace:", data["updated_at"])
    print("Žádné nabídky nebyly změněny.")


if __name__ == "__main__":
    main()
