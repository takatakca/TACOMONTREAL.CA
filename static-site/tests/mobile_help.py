from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width in (320, 390, 430):
        page = browser.new_page(viewport={"width": width, "height": 844}, is_mobile=True, has_touch=True)
        page.set_content(Path("index.html").read_text(encoding="utf-8"))
        help_link = page.locator(".help-bubble")
        assert help_link.evaluate("(e) => getComputedStyle(e).position") == "fixed"
        page.evaluate("""() => {
          const h=document.querySelector('.help-bubble');
          h.hidden=false;
          const r=h.getBoundingClientRect();
          const b=document.createElement('button');
          b.id='collision-test'; b.textContent='Order';
          Object.assign(b.style,{position:'fixed',left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
          document.body.append(b);
          dispatchEvent(new Event('resize'));
        }""")
        assert help_link.is_hidden(), f"collision not hidden at {width}"
        page.locator("#collision-test").evaluate("(e) => e.remove()")
        page.evaluate("window.scrollTo(0,0); dispatchEvent(new Event('resize'))")
        assert help_link.is_visible(), f"help not restored at {width}"
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), f"horizontal overflow at {width}"
        page.close()
        print(f"PASS mobile Chromium {width} px")
    browser.close()
