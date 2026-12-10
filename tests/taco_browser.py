"""Local-only Chromium verification of the built Taco storefront. No merchant calls."""
from pathlib import Path
from urllib.parse import urlsplit
import os
from playwright.sync_api import sync_playwright, expect

BASE = "http://localhost:4173"
WIDTHS = (320, 390, 430)
LANGS = (
    ("fr", "fr-CA", "La commande en ligne n’est pas disponible.", "Tous les jours"),
    ("en", "en-CA", "Online ordering is not available.", "Every day"),
    ("es", "es", "Los pedidos en línea no están disponibles.", "Todos los días"),
)
PAGES = ("/menu", "/locations", "/about", "/support", "/faq", "/phone-order", "/contact")
BLOCKED = ("/order", "/checkout", "/account", "/gift-cards", "/offers", "/rewards")
out = Path("artifacts/taco-browser")
out.mkdir(parents=True, exist_ok=True)

def local_only(route):
    u = urlsplit(route.request.url)
    if u.scheme in ("http", "https") and (u.hostname != "localhost" or u.port != 4173):
        route.abort()
    else:
        route.continue_()

def verify_layout(page, width):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"Horizontal overflow at {width}px"
    header = page.locator("header").first
    dock = page.locator("nav.fixed.bottom-0").first
    expect(header).to_be_visible()
    expect(dock).to_be_visible()
    h, d = header.bounding_box(), dock.bounding_box()
    assert h and d and h["y"] + h["height"] < d["y"], f"Header/dock collision at {width}px"
    main = page.locator("main section[lang]").first
    title = main.locator("h1").first
    expect(title).to_be_visible()
    t = title.bounding_box()
    assert t and t["y"] >= h["y"] + h["height"] - 1, f"Heading under header at {width}px"
    for link in ("/menu", "/locations", "/support"):
        expect(header.locator(f'a[href="{link}"]')).to_be_visible()
        expect(dock.locator(f'a[href="{link}"]')).to_be_visible()
    assert page.locator('a[href*="clover.com"], a[href*="doordash.com"], a[href*="ubereats.com"], a[href*="skipthedishes.com"]').count() == 0
    assert page.locator("main form, main input").count() == 0

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width in WIDTHS:
        context = browser.new_context(viewport={"width": width, "height": 844}, is_mobile=True, has_touch=True)
        context.route("**/*", local_only)
        page = context.new_page()
        page.set_default_timeout(15000)
        for lang, html_lang, notice, hours in LANGS:
            response = page.goto(BASE + "/", wait_until="networkidle")
            assert response and response.status == 200
            page.locator(f'header button[lang="{html_lang}"]').click()
            expect(page.locator("html")).to_have_attribute("lang", html_lang)
            expect(page.locator("main section[lang]").first).to_have_attribute("lang", lang)
            expect(page.locator("main")).to_contain_text(notice)
            expect(page.locator("main")).to_contain_text(hours)
            verify_layout(page, width)
            page.screenshot(path=str(out / f"{width}-{lang}-home.png"), full_page=True)
            # Use an actual visible navigation control and verify persisted language.
            page.locator('header a[href="/locations"]').click()
            expect(page).to_have_url(BASE + "/locations")
            expect(page.locator("main section[lang]").first).to_have_attribute("lang", lang)
            expect(page.locator("main")).to_contain_text(hours)
            expect(page.locator("main")).to_contain_text("6280")
            expect(page.locator("main")).to_contain_text("5839")
            verify_layout(page, width)
            for path in PAGES + BLOCKED:
                response = page.goto(BASE + path, wait_until="domcontentloaded")
                assert response and response.status == 200, f"{path}: unexpected HTTP status"
                expect(page.locator("main section[lang]").first).to_have_attribute("lang", lang)
                verify_layout(page, width)
            print(f"PASS Chromium {width}px {lang}: local navigation, language, 13 pages, no merchant links")
        context.close()
    browser.close()
