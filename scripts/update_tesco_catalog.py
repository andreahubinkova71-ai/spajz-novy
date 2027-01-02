
import json
import time
import base64
from pathlib import Path
from datetime import datetime, timezone
from urllib.parse import quote

import requests

API = "https://xapi.tesco.com/"

HEADERS = {
    "User-Agent": "Mozilla/5.0",
    "Accept": "application/json",
    "Content-Type": "application/json",
    "region": "CZ",
    "language": "cs-CZ",
    "x-apikey": "TvOSZJHlEk0pjniDGQFAc9Q59WGAR4dA",
}

TAXONOMY_QUERY = """
query Taxonomy($storeId: ID, $includeInspirationEvents: Boolean = false) {
  taxonomy(storeId: $storeId, includeInspirationEvents: $includeInspirationEvents) {
    name
  }
}
"""

PRODUCTS_QUERY = """
query GetCategoryProducts($page: Int = 1, $count: Int, $sortBy: String, $offset: Int, $facet: ID) {
  category(page: $page, count: $count, sortBy: $sortBy, offset: $offset, facet: $facet) {
    pageInformation: info {
      total
      count
      offset
    }
    results {
      node {
        ... on ProductInterface {
          id
          title
          departmentName
          sellers(type: TOP, limit: 1) {
            results {
              price {
                actual
                unitPrice
                unitOfMeasure
              }
            }
          }
        }
      }
    }
  }
}
"""

def request_data(payload):
    response = requests.post(
        API,
        json=payload,
        headers=HEADERS,
        timeout=45
    )
    response.raise_for_status()
    data = response.json()

    if "data" not in data:
        raise RuntimeError("Tesco nevrátilo produktová data.")

    return data["data"]


def main():
    data = request_data({
        "operationName": "Taxonomy",
        "query": TAXONOMY_QUERY
    })

    categories = data.get("taxonomy", [])
    products = {}
    failed_categories = []

    for category in categories:
        category_name = category.get("name", "")

        if not category_name or category_name == "Výběr týdne":
            continue

        page = 1

        while True:
            facet = "b;" + base64.b64encode(
                quote(category_name).encode()
            ).decode()

            payload = {
                "operationName": "GetCategoryProducts",
                "query": PRODUCTS_QUERY,
                "variables": {
                    "count": 48,
                    "page": page,
                    "facet": facet
                }
            }

            result = None

            for attempt in range(3):
                try:
                    result = request_data(payload).get("category")
                    break
                except Exception as error:
                    print("Chyba:", category_name, error)
                    time.sleep(3 * (attempt + 1))

            if not result:
                failed_categories.append(category_name)
                break

            info = result.get("pageInformation") or {}

            for entry in result.get("results") or []:
                item = entry.get("node") or {}
                sellers = (item.get("sellers") or {}).get("results") or []

                price = {}
                if sellers:
                    price = sellers[0].get("price") or {}

                product_id = str(item.get("id") or "")

                if not product_id:
                    continue

                products[product_id] = {
                    "id": product_id,
                    "store": "Tesco",
                    "name": item.get("title") or "",
                    "category": item.get("departmentName") or category_name,
                    "price": price.get("actual"),
                    "unit_price": price.get("unitPrice"),
                    "unit_type": price.get("unitOfMeasure"),
                    "url": (
                        "https://nakup.itesco.cz/groceries/cs-CZ/products/"
                        + product_id
                    )
                }

            count = int(info.get("count") or 0)
            offset = int(info.get("offset") or 0)
            total = int(info.get("total") or 0)

            if count == 0 or offset + count >= total:
                break

            page += 1
            time.sleep(0.15)

    if not products:
        raise RuntimeError(
            "Katalog je prázdný. Původní data zůstávají zachována."
        )

    output = {
        "store": "Tesco",
        "updated_at": datetime.now(timezone.utc).isoformat(),
        "source": "Tesco online katalog",
        "product_count": len(products),
        "incomplete_categories": failed_categories,
        "products": list(products.values())
    }

    target = Path("public/data/tesco-catalog.json")
    target.parent.mkdir(parents=True, exist_ok=True)

    target.write_text(
        json.dumps(output, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

    print("Staženo produktů:", len(products))
    print("Nedokončených kategorií:", len(failed_categories))


if __name__ == "__main__":
    main()
