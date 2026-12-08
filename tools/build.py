#!/usr/bin/env python3
"""Génère index.html à partir de data/menu.json et data/site.json. Aucun framework, aucune base de données. Signé Taktak."""
import json, html, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
menu = json.loads((root/"data/menu.json").read_text(encoding="utf-8"))
site = json.loads((root/"data/site.json").read_text(encoding="utf-8"))
e = html.escape
audit = json.loads((root/"data/clover-brand-audit.json").read_text(encoding="utf-8"))
groups = {g["id"]: g for g in audit["modifierGroups"]}

def options(i):
    sections = []
    for gid in i.get("modifierGroupIds", []):
        g = groups[gid]
        choices = []
        for m in g["modifiers"]:
            if m["available"]:
                choices.append(f'<label style="display:block"><input type="checkbox" value="{e(m["id"])}"> {e(m["name"])}</label>')
        sections.append(f'<fieldset data-min="{g["min"]}" data-max="{g["max"]}"><legend>{e(g["name"])} ({g["min"]}–{g["max"]})</legend>' + "".join(choices) + '</fieldset>')
    if not sections:
        return ""
    return '<details><summary>Options / Opciones</summary><p>Préparation uniquement : choix non transmis à Clover / Preview only: choices not sent to Clover / Vista previa: opciones no enviadas a Clover.</p><form class="option-preview">' + "".join(sections) + '<button type="submit">Vérifier / Check / Verificar</button><p role="status"></p></form></details>'

def price(cents):
    return f"{cents // 100},{cents % 100:02d} $"

def prices(i):
    base = i["basePriceCents"]
    delivery = (base * 120 + 50) // 100
    pickup = (base * 115 + 50) // 100
    if (delivery, pickup) != (i["deliveryPriceCents"], i["pickupPriceCents"]):
        raise ValueError("Inconsistent channel prices: " + i["id"])
    return f'<p>Livraison / Delivery / Entrega : {price(delivery)} · Ramassage / Pickup / Recogida : {price(pickup)}</p>'

cards = "\n".join(f'<li><h3>{e(i["nom"])}</h3><p>{e(i["description"].split(". ")[0].rstrip("."))}.</p>{prices(i)}{options(i)}</li>' for i in menu["items"])
locs = "\n".join(f'<li><strong>{e(l["nom"])}</strong><br>{e(l["adresse"])}<br>{e(l["ville"])} {e(l["code_postal"])}<br>{e(site["heures"])}</li>' for l in site["emplacements"])
ld = {"@context":"https://schema.org","@type":"Restaurant","name":site["marque"],"url":site["url"],
      "telephone":site["telephone"],"email":site["courriel"],"servesCuisine":["Mexicain","Tacos","Burritos"],
      "department":[{"@type":"Restaurant","name":site["marque"]+" – "+l["nom"],"telephone":site["telephone"],
        "openingHours":"Mo-Su 11:00-23:00", "address":{"@type":"PostalAddress","streetAddress":l["adresse"],"addressLocality":l["ville"],"addressRegion":"QC","postalCode":l["code_postal"],"addressCountry":"CA"}} for l in site["emplacements"]]}
page = f"""<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(site["marque"])} — Tacos, burritos et nachos à Montréal</title>
<meta name="description" content="{e(site["marque"])} : tacos, burritos, quesadillas et nachos à NDG et Saint-Léonard. Commandez en ligne.">
<link rel="canonical" href="{site["url"]}/">
<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>
<style>
:root{{--bg:#fffaf0;--ink:#1d1d1f;--muted:#5b5b60;--accent:#b4231f;--card:#fff}}
@media(prefers-color-scheme:dark){{:root{{--bg:#141416;--ink:#f2f2f4;--muted:#a8a8b0;--accent:#ff6b5e;--card:#1f1f23}}}}
*{{box-sizing:border-box}}body{{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}}
header,main,footer{{max-width:880px;margin:0 auto;padding:20px}}
h1{{font-size:2.2rem;margin:.2em 0}}.lead{{color:var(--muted)}}
.btn{{display:inline-block;padding:14px 26px;border-radius:999px;background:var(--accent);color:#fff;text-decoration:none;font-weight:700}}
.btn:focus-visible,a:focus-visible{{outline:3px solid var(--ink);outline-offset:2px}}
ul.grid{{list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}}
ul.grid li{{background:var(--card);border-radius:12px;padding:14px 16px;box-shadow:0 1px 3px rgba(0,0,0,.1)}}
h2{{margin-top:2em}}h3{{margin:0 0 4px;font-size:1.05rem}}ul.grid p{{margin:0;color:var(--muted);font-size:.95rem}}
.help-bubble{{position:fixed;right:16px;bottom:16px;z-index:10;max-width:calc(100% - 32px);padding:10px 16px;border-radius:999px;background:var(--card);border:1px solid var(--accent);color:var(--ink);box-shadow:0 2px 8px #0002}}
body{{padding-bottom:80px}}
@media(max-width:600px){{.help-bubble{{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom, 0px));max-width:calc(100% - 24px)}}.help-wrap{{margin:0}}body{{padding-bottom:calc(88px + env(safe-area-inset-bottom, 0px))}}.help-bubble[hidden]{{display:none}}}}
footer{{color:var(--muted);font-size:.9rem;border-top:1px solid rgba(127,127,127,.3);margin-top:3em}}
</style>
</head>
<body>
<header>
<label for="lang">Langue / Language / Idioma</label> <select id="lang"><option value="fr">Français</option><option value="en">English</option><option value="es">Español</option></select>
<h1>{e(site["marque"])}</h1>
<p class="lead" data-i="lead">Tacos, burritos, quesadillas et nachos. Montréal.</p>
<p><a class="btn" href="{site["commande_url"]}" data-i="order">Voir le menu et commander</a></p>
</header>
<main>
<h2 data-i="menu">Nos classiques mexicains</h2>
<ul class="grid">
{cards}
</ul>
<p><a href="{site["commande_url"]}" data-i="full">Menu complet et prix à jour : page de commande</a></p>
<h2 data-i="locations">Nos restaurants</h2>
<ul class="grid">
{locs}
</ul>
<p>Téléphone : <a href="tel:{site["telephone_tel"]}">{e(site["telephone"])}</a> · Courriel : <a href="mailto:{site["courriel"]}">{e(site["courriel"])}</a></p>
<section id="privacy" aria-labelledby="privacy-title">
<h2 id="privacy-title" data-i="privacyLink">Confidentialité</h2>
<div lang="fr"><h3>Politique de confidentialité — Français</h3><p>Responsable de la protection des renseignements personnels : Pierre Lévesque. Pour toute demande concernant vos renseignements, communiquez avec nous à <a href="mailto:{e(site["courriel"])}">{e(site["courriel"])}</a>.</p><p>Ce site vitrine mémorise votre préférence linguistique dans votre navigateur. Les liens de commande vous dirigent vers un service externe qui applique ses propres conditions. Vous pouvez demander accès, rectification, suppression ou retrait du consentement par courriel. La suppression demeure assujettie aux obligations légales de conservation.</p></div>
<div lang="en"><h3>Privacy notice — English</h3><p>Privacy officer: Pierre Lévesque. Contact <a href="mailto:{e(site["courriel"])}">{e(site["courriel"])}</a> for personal information requests.</p><p>This informational site stores your language preference in your browser. Ordering links lead to an external service with its own terms. You may request access, correction, deletion or withdrawal of consent by email. Deletion remains subject to legal retention requirements.</p></div>
<div lang="es"><h3>Aviso de privacidad — Español</h3><p>Responsable: Pierre Lévesque. Solicitudes de acceso, rectificación, eliminación o retiro del consentimiento: <a href="mailto:{e(site["courriel"])}">{e(site["courriel"])}</a>. Este sitio guarda la preferencia de idioma; los pedidos se realizan en un servicio externo.</p></div>
</section>
</main>
<footer>
<p><a href="#privacy" data-i="privacyLink">Confidentialité</a></p>
<p>{e(site["nom_public"])}. Mentions légales : {e(site["entite_legale"])}, NEQ {site["neq"]}.</p>
<p><button type="button" id="signup-open" data-i="signup">Inscription</button></p>
</footer>
<p class="help-wrap"><a class="help-bubble" data-i="help" href="tel:{site["telephone_tel"]}">Besoin d’aide ?</a></p>
<script>const words={{"fr":{{"lead":"Tacos, burritos, quesadillas et nachos. Montréal.","order":"Voir le menu et commander","menu":"Nos classiques mexicains","locations":"Nos restaurants","full":"Menu complet et prix à jour : page de commande","signup":"Inscription","privacyLink":"Confidentialité","help":"Besoin d’aide ?"}},"en":{{"lead":"Tacos, burritos, quesadillas and nachos. Montréal.","order":"View menu and order","menu":"Mexican classics","locations":"Our restaurants","full":"Full menu and current prices: ordering page","signup":"Register","privacyLink":"Privacy","help":"Need help?"}},"es":{{"lead":"Tacos, burritos, quesadillas y nachos. Montreal.","order":"Ver menú y pedir","menu":"Clásicos mexicanos","locations":"Nuestros restaurantes","full":"Menú completo y precios actuales: página de pedidos","signup":"Registro","privacyLink":"Privacidad","help":"¿Necesitas ayuda?"}}}};const sel=document.getElementById("lang");function apply(v){{if(!words[v])v="fr";sel.value=v;document.documentElement.lang=v;document.querySelectorAll("[data-i]").forEach(el=>el.textContent=words[v][el.dataset.i]);}}let saved;try{{saved=localStorage.getItem("taco-language")}}catch(e){{}}apply(saved||navigator.language.slice(0,2));sel.addEventListener("change",()=>{{apply(sel.value);try{{localStorage.setItem("taco-language",sel.value)}}catch(e){{}}}});</script>
<script>document.querySelectorAll(".option-preview").forEach(form=>{{form.addEventListener("submit",event=>{{event.preventDefault();let valid=true;form.querySelectorAll("fieldset").forEach(g=>{{const n=g.querySelectorAll("input:checked").length;const ok=n>=Number(g.dataset.min)&&n<=Number(g.dataset.max);g.style.borderColor=ok?"":"#b4231f";valid=valid&&ok;}});const messages={{fr:["Choix valides. Non transmis.","Vérifiez les limites de sélection."],en:["Valid choices. Not submitted.","Check selection limits."],es:["Opciones válidas. No enviadas.","Comprueba los límites de selección."]}};form.querySelector("[role=status]").textContent=(messages[document.documentElement.lang]||messages.fr)[valid?0:1];}});}});</script>
<script>const help=document.querySelector(".help-bubble");function avoidOverlap(){{if(!matchMedia("(max-width:600px)").matches){{help.hidden=false;return;}}help.hidden=false;const h=help.getBoundingClientRect();help.hidden=[...document.querySelectorAll("a[href],button,input,select")].some(el=>{{if(el===help||!el.getClientRects().length)return false;const r=el.getBoundingClientRect();return r.left<h.right+8&&r.right>h.left-8&&r.top<h.bottom+8&&r.bottom>h.top-8;}});}}addEventListener("scroll",avoidOverlap,{{passive:true}});addEventListener("resize",avoidOverlap);document.getElementById("lang").addEventListener("change",avoidOverlap);document.addEventListener("toggle",avoidOverlap,true);avoidOverlap();</script>
<dialog id="signup-preview" aria-labelledby="signup-title"><h2 id="signup-title"></h2><p id="signup-copy"></p><p id="signup-status"></p><a href="#privacy" id="signup-privacy"></a><form method="dialog"><button id="signup-close"></button></form></dialog>
<script>
const signupWords={{fr:["Bienvenue chez Taco Montréal","Inscription nouveau client","Les inscriptions ne sont pas encore ouvertes. Aucun rabais annoncé.","Confidentialité","Fermer"],en:["Welcome to Taco Montréal","New customer registration","Registration is not open yet. No discount is advertised.","Privacy","Close"],es:["Bienvenido a Taco Montréal","Registro de nuevos clientes","El registro aún no está abierto. No se anuncia ningún descuento.","Privacidad","Cerrar"]}};
const signup=document.getElementById("signup-preview");
function signupTranslate(){{const t=signupWords[document.documentElement.lang]||signupWords.fr;["signup-title","signup-copy","signup-status","signup-privacy","signup-close"].forEach((id,i)=>document.getElementById(id).textContent=t[i]);}}
signupTranslate();document.getElementById("lang").addEventListener("change",signupTranslate);
document.getElementById("signup-privacy").addEventListener("click",()=>signup.close());
document.getElementById("signup-open").addEventListener("click",()=>{{signupTranslate();signup.showModal();}});
</script>
</body>
</html>
"""
(root/"index.html").write_text(page,encoding="utf-8")
print("index.html écrit")
