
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
DATA_FILE = Path("data/offers.json")
HEADERS = {"User-Agent": "Mozilla/5.0 SpajzOfferReader/1.0"}

PRICE_RE = re.compile(r"(?<!\d)(\d{1,3}(?:\s\d{3})*(?:[,.]\d{2}))\s*Kč", re.I)
PACKAGE_RE = re.compile(
    r"\b\d+(?:[,.]\d+)?\s?(?:kg|g|ml|l|ks|kusů|kusy)\b",
    re.I
)


def fetch(url):
    request = Request(url, headers=HEADERS)
    with urlopen(request, timeout=30) as response:
        return response.read()


def find_leaflet(index_url, path_prefix, required_word, label, excluded_words=()):
    soup = BeautifulSoup(fetch(index_url), "html.parser")
    candidates = []

    for link in soup.find_all("a", href=True):
        href = link["href"].lower()

        if path_prefix not in href:
            continue

        if required_word not in href:
            continue

        if any(word in href for word in excluded_words):
            continue

        candidates.append(urljoin(BASE, link["href"]))

    if not candidates:
        raise RuntimeError(
            f"Nepodařilo se najít aktuální leták: {label}."
        )

    return candidates[0]


def extract_offers(url, store, store_type, prefix):
    soup = BeautifulSoup(fetch(url), "html.parser")
    offers = {}

    for link in soup.find_all("a", href=True):
        if "/zbozi/" not in link["href"]:
            continue

        name = " ".join(link.get_text(" ", strip=True).split())
        if len(name) < 3:
            continue

        card = link.find_parent("li") or link.parent
        card_text = " ".join(card.get_text(" ", strip=True).split())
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
            "id": f"{prefix}-{len(offers) + 1}",
            "store": store,
            "store_type": store_type,
            "name": name,
            "price": price,
            "original_price": None,
            "package": package,
            "valid_until": "",
            "source": "TopLetaky",
            "source_url": url
        }

    return list(offers.values())


def main():
    sources = [
        {
            "store": "Albert",
            "store_type": "Hypermarket",
            "index": BASE + "/albert-letak/hypermarket/",
            "path": "/albert-letak/od-",
            "word": "hypermarket",
            "label": "Albert Hypermarket",
            "prefix": "albert-hm"
        },
        {
            "store": "Tesco",
            "store_type": "Hypermarket",
            "index": BASE + "/tesco-letak/hypermarket/",
            "path": "/tesco-letak/od-",
            "word": "hypermarket",
            "label": "Tesco Hypermarket",
            "prefix": "tesco-hm"
        },
        {
            "store": "Tesco",
            "store_type": "Supermarket",
            "index": BASE + "/tesco-letak/supermarket/",
            "path": "/tesco-letak/od-",
            "word": "supermarket",
            "label": "Tesco Supermarket",
            "prefix": "tesco-sm"
        },
        {
            "store": "Lidl",
            "store_type": "Hlavní leták",
            "index": BASE + "/lidl-letak/",
            "path": "/lidl-letak/od-",
            "word": "pondeli",
            "label": "Lidl",
            "prefix": "lidl",
            "exclude": ["hity", "spotrebni"]
        },
                {
            "store": "Kaufland",
            "store_type": "Hlavní leták",
            "index": BASE + "/kaufland-letak/",
            "path": "/kaufland-letak/od-",
            "word": "pondeli",
            "label": "Kaufland",
            "prefix": "kaufland",
            "exclude": ["spotrebni"]
                },
        {
            "store": "Billa",
            "store_type": "Hlavní leták",
            "index": BASE + "/billa-letak/",
            "path": "/billa-letak/od-",
            "word": "soboty",
            "label": "Billa",
            "prefix": "billa"
        }
    ]

    all_offers = []
    source_urls = {}

    for source in sources:
        url = find_leaflet(
            source["index"],
            source["path"],
            source["word"],
            source["label"],
            source.get("exclude", ())
        )

        found = extract_offers(
            url,
            source["store"],
            source["store_type"],
            source["prefix"]
        )

        if len(found) < 20:
            raise RuntimeError(
                f"Načteno pouze {len(found)} nabídek pro "
                f"{source['label']}. Původní data zůstávají zachována."
            )

        all_offers.extend(found)
        source_urls[source["label"]] = url

        print(
            f"Načteno {len(found)} nabídek: {source['label']}."
        )

    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)

    data = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "sources": source_urls,
        "offers": all_offers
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

    print(f"Celkem načteno {len(all_offers)} nabídek.")


if __name__ == "__main__":
    main()
