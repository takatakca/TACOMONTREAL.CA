from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    for lang, title, close in [
        ("fr", "Bienvenue chez Taco Montréal", "Fermer"),
        ("en", "Welcome to Taco Montréal", "Close"),
        ("es", "Bienvenido a Taco Montréal", "Cerrar"),
    ]:
        page = browser.new_page(viewport={"width":390,"height":844}, is_mobile=True, has_touch=True, locale=lang)
        errors = []
        page.on("pageerror", lambda err: errors.append(str(err)))
        page.set_content(Path("index.html").read_text(encoding="utf-8"))
        page.locator("#lang").select_option(lang)
        page.locator("#signup-open").click()
        dialog = page.locator("#signup-preview")
        assert dialog.is_visible()
        assert page.locator("#signup-title").inner_text() == title
        assert page.locator("#signup-close").inner_text() == close
        assert dialog.locator("input").count() == 0
        page.locator("#signup-close").click()
        assert dialog.is_hidden()
        page.locator("#signup-open").click()
        page.locator("#signup-privacy").click()
        assert dialog.is_hidden()
        assert not errors, errors
        page.close()
        print("PASS signup dialog", lang)
    browser.close()
