
import json
import re
import sys
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen
from urllib.parse import urljoin

try:
    from bs4 import BeautifulSoup
except ImportError:
    subprocess.check_call([
        sys.executable, "-m", "pip", "install", "beautifulsoup4"
    ])
    from bs4 import BeautifulSoup


BASE = "https://www.topletaky.cz"
INDEX_URL = BASE + "/albert-letak/hypermarket/"
DATA_FILE = Path("data/offers.json")

HEADERS = {
    "User-Agent": "Mozilla/5.0 SpajzOfferReader/1.0"
}

PRICE_RE = re.compile(r"(\d[\d\s]*[,.]\d{2})\s*Kč", re.I)

PACKAGE_RE = re.compile(
    r"\b\d+(?:[,.]\d+)?\s?(?:kg|g|ml|l|ks|kusů|kusy)\b",
    re.I
)


def fetch(url):
    request = Request(url, headers=HEADERS)
    with urlopen(request, timeout=30) as response:
        return response.read()


def find_leaflet():
    soup = BeautifulSoup(fetch(INDEX_URL), "html.parser")

    candidates = []

    for link in soup.find_all("a", href=True):
        href = link["href"]
        context = " ".join(
            link.parent.get_text(" ", strip=True).split()
        )

        if "/albert-letak/od-" in href:
            full_text = (
                link.get_text(" ", strip=True) + " " + context
            ).lower()

            if "hypermarket" in full_text:
                candidates.append(urljoin(BASE, href))

    if not candidates:
        raise RuntimeError(
            "Nepodařilo se najít aktuální Albert Hypermarket leták."
        )

    return candidates[0]


def extract_offers(url):
    soup = BeautifulSoup(fetch(url), "html.parser")
    offers = {}
    
    for link in soup.find_all("a", href=True):
        if "/zbozi/" not in link["href"]:
            continue

        name = " ".join(link.get_text(" ", strip=True).split())

        if len(name) < 3:
            continue

        card = link.find_parent("li")

        if card is None:
            card = link.parent

        card_text = " ".join(
            card.get_text(" ", strip=True).split()
        )

        prices = PRICE_RE.findall(card_text)

        if not prices:
            continue

        try:
            price = float(
                prices[-1].replace(" ", "").replace(",", ".")
            )
        except ValueError:
            continue

        if price <= 0 or price > 100000:
            continue

        package_match = PACKAGE_RE.search(name)
        package = package_match.group(0) if package_match else ""

        key = (name.casefold(), price)

        offers[key] = {
            "id": f"albert-hm-{len(offers) + 1}",
            "store": "Albert",
            "store_type": "Hypermarket",
            "name": name,
            "price": price,
            "original_price": None,
            "package": package,
            "valid_until": "",
            "source": "TopLetaky"
        }

    return list(offers.values())


def main():
    leaflet_url = find_leaflet()
    offers = extract_offers(leaflet_url)

    if len(offers) < 20:
        raise RuntimeError(
            f"Načteno pouze {len(offers)} nabídek. "
            "Původní data zůstávají zachována."
        )

    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)

    data = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "source": leaflet_url,
        "offers": offers
    }

    DATA_FILE.write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )
    public_file = Path("public/data/offers.json")
    public_file.parent.mkdir(parents=True, exist_ok=True)
    public_file.write_text(
        json.dumps(data, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )
    print(f"Načteno {len(offers)} nabídek Albert Hypermarket.")
    print("Zdroj:", leaflet_url)


if __name__ == "__main__":
    main()
