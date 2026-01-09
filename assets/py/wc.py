import requests
from bs4 import BeautifulSoup
import os
import json
from urllib.parse import urljoin, urlparse

BASE_URL = "https://discoverylandco.com/our-worlds"
IMAGE_DIR = "our_worlds"
JSON_FILE = "our_worlds.json"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
}

os.makedirs(IMAGE_DIR, exist_ok=True)

response = requests.get(BASE_URL, headers=HEADERS)
response.raise_for_status()
soup = BeautifulSoup(response.text, "html.parser")

cards = soup.find_all("a", class_="block")

data = []
img_id = 1

for card in cards:
    img = card.find("img")
    h2 = card.find("h2")
    h3 = card.find("h3")

    if not img or not img.get("src"):
        continue

    img_url = urljoin(BASE_URL, img["src"])

    try:
        img_response = requests.get(img_url, headers=HEADERS)
        img_response.raise_for_status()

        parsed = urlparse(img_url)
        filename = os.path.basename(parsed.path)

        img_path = os.path.join(IMAGE_DIR, filename)
        with open(img_path, "wb") as f:
            f.write(img_response.content)

        data.append({
            "id": str(img_id),
            "img": f"../{IMAGE_DIR}/{filename}",
            "h2": h2.get_text(strip=True) if h2 else "",
            "h3": h3.get_text(strip=True) if h3 else ""
        })

        print(f"[OK] {filename}")
        img_id += 1

    except Exception as e:
        print(f"[FAILED] {img_url} → {e}")

output = {"our_worlds": data}

with open(JSON_FILE, "w", encoding="utf-8") as jf:
    json.dump(output, jf, indent=4, ensure_ascii=False)

print(f"\n✅ Done!")
print(f"📁 Images saved to `{IMAGE_DIR}/`")
print(f"📄 Metadata saved to `{JSON_FILE}`")
