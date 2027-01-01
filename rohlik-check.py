
import asyncio
import os
import sys

from rohlik_api import RohlikAPI, SITES


async def main():
    session = os.environ.get("ROHLIK_SESSION")

    if not session:
        print("CHYBA: Chybí bezpečně uložená relace ROHLIK_SESSION.")
        sys.exit(1)

    client = RohlikAPI.from_session_cookie(
        session,
        base_url=SITES["cz"].base_url,
    )

    try:
        async with client:
            results = await client.products.search("mléko", limit=5)

            if not results or not results.results:
                print("Rohlík nevrátil žádné produkty.")
                sys.exit(1)

            print("Spojení s Rohlíkem funguje!")
            print("Ukázka nalezených produktů:")

            for product in results.results:
                print(f"{product.name} – {product.price} Kč")

    except Exception as error:
        print(f"Kontrola se nezdařila: {type(error).__name__}")
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())
