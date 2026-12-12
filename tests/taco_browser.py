"""Local-only Chromium verification of the built Taco storefront. No merchant calls."""
from pathlib import Path
from urllib.parse import urlsplit
from taco_http import BLOCKED, PAGES, revision, verify
from playwright.sync_api import sync_playwright, expect

BASE = "http://localhost:4173"
WIDTHS = (320, 390, 430)
LANGS = (
    ("fr", "fr-CA", "La commande en ligne n’est pas disponible.", "Tous les jours"),
    ("en", "en-CA", "Online ordering is not available.", "Every day"),
    ("es", "es", "Los pedidos en línea no están disponibles.", "Todos los días"),
)
HELP_LABEL = {"fr": "Aide", "en": "Help", "es": "Ayuda"}
BUBBLE_OVERLAPS = """() => {
  const root = document.querySelector('[data-help-bubble]');
  const own = root.querySelector('button').getBoundingClientRect();
  const hits = r => r.width > 0 && r.height > 0 && !(r.right <= own.left || r.left >= own.right || r.bottom <= own.top || r.top >= own.bottom);
  // On phones the bubble sits in the dock's reserved right slot: the dock bar may hold it, its links may not,
  // and page content passing under the dock is hidden by the dock itself, not by the bubble.
  const dock = document.querySelector('nav.fixed.bottom-0');
  const d = dock && dock.getClientRects().length ? dock.getBoundingClientRect() : null;
  const underDock = (e, r) => d && !dock.contains(e)
    && Math.max(r.left, own.left) >= d.left && Math.min(r.right, own.right) <= d.right
    && Math.max(r.top, own.top) >= d.top && Math.min(r.bottom, own.bottom) <= d.bottom;
  const covered = () => [...document.querySelectorAll('a, button, input, select, textarea, header')]
    .filter(e => !root.contains(e) && e.getClientRects().length)
    .filter(e => { const r = e.getBoundingClientRect(); return hits(r) && !underDock(e, r); })
    .map(e => e.tagName + ' ' + (e.getAttribute('href') || e.getAttribute('aria-label') || e.textContent.trim().slice(0, 30)));
  const top = covered();
  window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
  const bottom = covered();
  window.scrollTo({ top: 0, behavior: 'instant' });
  return { top, bottom };
}"""
verify(revision())
out = Path("artifacts/taco-browser")
out.mkdir(parents=True, exist_ok=True)

third_party = []

def local_only(route):
    u = urlsplit(route.request.url)
    if u.scheme in ("http", "https") and (u.hostname != "localhost" or u.port != 4173):
        third_party.append(route.request.url)  # Law 25: the Taco pages must not contact any third party.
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

def verify_help_bubble(page, width):
    # The discreet bubble never covers a control or the header, at the top or the end of a page.
    expect(page.locator("[data-help-bubble] > button")).to_be_visible()
    found = page.evaluate(BUBBLE_OVERLAPS)
    assert not found["top"] and not found["bottom"], f"Help bubble covers controls at {width}px: {found}"

def verify_help_dialog(page, lang, width):
    bubble = page.locator("[data-help-bubble] > button")
    expect(bubble).to_have_attribute("aria-label", HELP_LABEL[lang])
    bubble.click()
    dialog = page.locator("[data-help-bubble] [role=dialog]")
    expect(dialog).to_be_visible()
    for href in ("tel:+14509994999", "/support", "/faq", "/confidentialite"):
        expect(dialog.locator(f'a[href="{href}"]')).to_be_visible()
    box = dialog.bounding_box()
    assert box and box["x"] >= 0 and box["x"] + box["width"] <= width, f"Help dialog outside viewport at {width}px"
    page.keyboard.press("Escape")
    expect(dialog).to_have_count(0)
    expect(bubble).to_be_focused()
    bubble.click()
    expect(dialog).to_be_visible()
    page.locator("main h1").first.click()
    expect(dialog).to_have_count(0)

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
            verify_help_bubble(page, width)
            verify_help_dialog(page, lang, width)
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
                verify_help_bubble(page, width)
            response = page.goto(BASE + "/privacy", wait_until="networkidle")
            assert response and response.status == 200 and page.url == BASE + "/confidentialite", "/privacy must lead to /confidentialite"
            expect(page.locator("main")).to_contain_text("Pierre Lévesque")
            page.screenshot(path=str(out / f"{width}-{lang}-confidentialite.png"), full_page=True)
            print(f"PASS Chromium {width}px {lang}: local navigation, language, {len(PAGES + BLOCKED) + 1} pages, help bubble, no merchant links")
        context.close()
    # Desktop: no dock, bubble 20 px from the corner, still clear of every control at the top and end of each page.
    context = browser.new_context(viewport={"width": 1280, "height": 800})
    context.route("**/*", local_only)
    page = context.new_page()
    page.set_default_timeout(15000)
    for path in ("/",) + PAGES:
        # Wait for hydration: the dialog below is opened by a real click on the last page.
        response = page.goto(BASE + path, wait_until="networkidle")
        assert response and response.status == 200, f"{path}: unexpected HTTP status"
        verify_help_bubble(page, 1280)
    verify_help_dialog(page, "fr", 1280)
    page.screenshot(path=str(out / "1280-fr-contact.png"), full_page=True)
    print(f"PASS Chromium 1280px: help bubble clear of controls on {len(PAGES) + 1} pages")
    context.close()
    browser.close()
assert not third_party, f"Third-party requests: {sorted(set(third_party))[:10]}"
print("PASS Chromium: no third-party request on any Taco page")
