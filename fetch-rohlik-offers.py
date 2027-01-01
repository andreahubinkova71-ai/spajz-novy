import asyncio
import json
import os
import sys
from datetime import datetime, timezone
from pathlib import Path

from rohlik_api import RohlikAPI, SITES


SEARCH_TERMS = [
    # Mléčné výrobky
    "mléko", "máslo", "eidam", "gouda", "mozzarella",
    "bílý jogurt", "ovocný jogurt", "řecký jogurt",
    "tvaroh", "cottage", "zakysaná smetana", "smetana",
    "sýr", "lučina", "termix", "pudink",

    # Maso a uzeniny
    "kuřecí prsa", "kuřecí maso", "krůtí maso",
    "mleté maso", "vepřové maso", "hovězí maso",
    "šunka", "salám", "párky", "klobása", "slanina",

    # Ovoce
    "banány", "jablka", "hrušky", "pomeranče",
    "mandarinky", "jahody", "hroznové víno",
    "citrony", "borůvky", "kiwi",

    # Zelenina
    "brambory", "mrkev", "rajčata", "okurka",
    "paprika", "cibule", "česnek", "brokolice",
    "květák", "salát", "cuketa",

    # Přílohy a pečení
    "rýže", "těstoviny", "špagety", "hladká mouka",
    "polohrubá mouka", "cukr", "strouhanka",
    "ovesné vločky", "kuskus", "bulgur",

    # Pečivo
    "toastový chléb", "chléb", "rohlíky", "housky",
    "tortilla", "bageta",

    # Ostatní
    "vejce", "slunečnicový olej", "olivový olej",
    "kečup", "hořčice", "majonéza", "med",
    "marmeláda", "kakao", "káva", "čaj",
    "džus", "minerální voda", "sušenky", "čokoláda",
]


def product_to_offer(product):
    try:
        price_text = str(product.price)
        price_text = (
            price_text
            .replace("Kč", "")
            .replace("\xa0", "")
            .replace(" ", "")
            .replace(",", ".")
            .strip()
        )
        price = float(price_text)
    except (TypeError, ValueError):
        return None

    if price <= 0:
        return None

    return {
        "id": f"rohlik-{product.id}",
        "store": "Rohlík.cz",
        "store_type": "Online",
        "name": str(product.name or "").strip(),
        "brand": getattr(product, "brand", None),
        "price": price,
        "original_price": None,
        "package": str(getattr(product, "amount", None) or ""),
        "valid_until": "",
        "source": "Rohlík.cz",
        "source_url": "https://www.rohlik.cz/",
    }


async def main():
    session = os.environ.get("ROHLIK_SESSION")

    if not session:
        print("CHYBA: Chybí secret ROHLIK_SESSION.")
        sys.exit(1)

    client = RohlikAPI.from_session_cookie(
        session,
        base_url=SITES["cz"].base_url,
    )

    offers_by_id = {}

    print("=== NAČÍTÁNÍ PRODUKTŮ ROHLÍKU ===")

    try:
        async with client:

            # Běžné ceny produktů
            for term in SEARCH_TERMS:
                results = await client.products.search(term, limit=8)

                if results and results.results:
                    for product in results.results:
                        offer = product_to_offer(product)

                        if offer and offer["name"]:
                            offers_by_id[offer["id"]] = offer

                count = (
                    len(results.results)
                    if results and results.results
                    else 0
                )

                print(
                    f"Vyhledáno: {term} – "
                    f"nalezeno {count} produktů"
                )

                await asyncio.sleep(1)

            # Skutečné akční nabídky Rohlíku
            print("=== NAČÍTÁNÍ SKUTEČNÝCH SLEV ===")

            try:
                for page in range(5):
                    sales = await client.products.get_week_sales(
                        page=page,
                        size=60,
                    )

                    if not sales:
                        break

                    for product in sales:
                        if (
                            not product.id
                            or not product.name
                            or not product.on_sale
                            or product.price is None
                            or product.original_price is None
                        ):
                            continue

                        try:
                            sale_price = float(product.price)
                            original_price = float(
                                product.original_price
                            )
                        except (TypeError, ValueError):
                            continue

                        if (
                            sale_price <= 0
                            or original_price <= sale_price
                        ):
                            continue

                        offer = {
                            "id": f"rohlik-{product.id}",
                            "store": "Rohlík.cz",
                            "store_type": "Online",
                            "name": str(product.name).strip(),
                            "brand": product.brand,
                            "price": sale_price,
                            "original_price": original_price,
                            "package": str(product.amount or ""),
                            "valid_until": (
                                product.sale_valid_till or ""
                            ),
                            "source": "Rohlík.cz – Akce týdne",
                            "source_url": "https://www.rohlik.cz/",
                        }

                        offers_by_id[offer["id"]] = offer

                    print(
                        f"Akční nabídky – stránka {page + 1}: "
                        f"{len(sales)} produktů"
                    )

                    if len(sales) < 60:
                        break

            except Exception as error:
                print(
                    "Akční nabídky se nepodařilo načíst: "
                    f"{type(error).__name__}"
                )

    except Exception as error:
        print(
            "Načítání Rohlíku selhalo: "
            f"{type(error).__name__}"
        )
        sys.exit(1)

    offers = list(offers_by_id.values())

    if len(offers) < 5:
        print(
            "Načteno příliš málo produktů. "
            "Stará data zůstávají zachována."
        )
        sys.exit(1)

    data = {
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "source": "Rohlík.cz",
        "offers": offers,
    }

    for path in [
        Path("data/rohlik-offers.json"),
        Path("public/data/rohlik-offers.json"),
    ]:
        path.parent.mkdir(parents=True, exist_ok=True)

        path.write_text(
            json.dumps(data, ensure_ascii=False, indent=2),
            encoding="utf-8",
        )

    sale_count = sum(
        1 for offer in offers
        if offer.get("original_price") is not None
    )

    print(f"Uloženo celkem {len(offers)} produktů.")
    print(f"Z toho skutečných akčních nabídek: {sale_count}.")


if __name__ == "__main__":
    asyncio.run(main())
