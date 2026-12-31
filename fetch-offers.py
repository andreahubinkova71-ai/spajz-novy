
import json
from datetime import datetime, timezone
from pathlib import Path

DATA_FILE = Path("data/offers.json")

def save_offers(offers):
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)

    data = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "offers": offers
    }

    DATA_FILE.write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

if __name__ == "__main__":
    save_offers([])
    print("Spajz: úložiště nabídek je připravené.")
