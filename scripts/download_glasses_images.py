"""Download illustrative eyewear catalog imagery for local collection pages.

Run with `python3 scripts/download_glasses_images.py [rayban|lenskart]`.
Files are stored under public/images so Next.js can serve them locally.
"""
import os
import re
import sys
import time
from urllib.parse import urlparse

import requests

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
)
HEADERS = {"User-Agent": UA}
ROOT = os.path.join("public", "images")


def save(session, url, folder):
    os.makedirs(folder, exist_ok=True)
    name = os.path.basename(urlparse(url).path) or "image"
    if not re.search(r"\.(png|jpe?g|webp)$", name, re.I):
        name += ".jpg"
    path = os.path.join(folder, name)
    if os.path.exists(path):
        return False
    try:
        response = session.get(url, timeout=30)
        if response.status_code == 200 and len(response.content) > 500:
            with open(path, "wb") as image_file:
                image_file.write(response.content)
            return True
        print(f"  failed {name}: HTTP {response.status_code}")
    except requests.RequestException as error:
        print(f"  failed {name}: {error}")
    return False


def rayban():
    base = "https://india.ray-ban.com/eyeglasses.html"
    folder = os.path.join(ROOT, "rayban_eyeglasses")
    pattern = re.compile(
        r'https://india\.ray-ban\.com/media/catalog/product/[^\s"\')\]]+?\.(?:png|jpe?g|webp)',
        re.I,
    )
    session = requests.Session()
    session.headers.update(HEADERS)
    seen = set()
    for page in range(1, 40):
        try:
            response = session.get(base, params={"p": page}, timeout=30)
        except requests.RequestException as error:
            print(f"Ray-Ban page {page} failed: {error}")
            break
        if response.status_code != 200:
            print(f"Ray-Ban page {page}: HTTP {response.status_code}")
            break
        urls = [url for url in pattern.findall(response.text) if url not in seen]
        if not urls:
            break
        print(f"Ray-Ban page {page}: {len(urls)} images")
        for url in urls:
            seen.add(url)
            save(session, url, folder)
            time.sleep(0.15)
    print(f"Ray-Ban done: {len(seen)} images -> {folder}")


def lenskart():
    from playwright.sync_api import sync_playwright

    url = "https://www.lenskart.com/contact-lenses"
    folder = os.path.join(ROOT, "lenskart_contact_lenses")
    session = requests.Session()
    session.headers.update({**HEADERS, "Referer": "https://www.lenskart.com/"})
    found = set()

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True)
        context = browser.new_context(
            user_agent=UA, viewport={"width": 1400, "height": 900}
        )
        page = context.new_page()

        def on_response(response):
            image_url = response.url
            if (
                response.request.resource_type == "image"
                and "lenskart" in image_url
                and re.search(r"\.(png|jpe?g|webp)(?:[?#]|$)", image_url, re.I)
            ):
                found.add(image_url)

        page.on("response", on_response)
        page.goto(url, wait_until="domcontentloaded", timeout=60000)
        page.wait_for_timeout(4000)

        last_height, still = 0, 0
        for _ in range(20):
            page.mouse.wheel(0, 3000)
            page.wait_for_timeout(1500)
            height = page.evaluate("document.body.scrollHeight")
            still = still + 1 if height == last_height else 0
            last_height = height
            if still >= 4:
                break

        for source in page.eval_on_selector_all(
            "img",
            "els => els.flatMap(e => [e.currentSrc, e.src, e.getAttribute('data-src')])",
        ):
            if source and source.startswith("http"):
                found.add(source)
        browser.close()

    skip = re.compile(r"(logo|icon|sprite|banner|badge|svg|payment|flag|solution|spray)", re.I)
    product_terms = re.compile(
        r"(contact.?lens|lens.?box|daily|monthly|toric|aqualens|aquacolor|freshlook|"
        r"pure.?vision|acuvue|soflens|optima|iconnect)",
        re.I,
    )
    candidates = [
        image_url
        for image_url in found
        if "static5.lenskart.com" in image_url
        and "/media/catalog/product/" in image_url
        and "1080x1080" in image_url
        and product_terms.search(image_url)
        and not skip.search(image_url)
    ]
    print(f"Lenskart: {len(candidates)} candidate images")
    for image_url in sorted(candidates):
        save(session, image_url, folder)
        time.sleep(0.15)
    print(f"Lenskart done -> {folder}")


if __name__ == "__main__":
    which = sys.argv[1].lower() if len(sys.argv) > 1 else "both"
    if which in ("both", "rayban"):
        rayban()
    if which in ("both", "lenskart"):
        lenskart()
