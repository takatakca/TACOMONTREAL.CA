# Relève exécutable — TACOMONTREAL — 2026-12-07 15:24

Base 8430fe28, journal 429f8118. CI et tests locaux précédemment documentés, non réexécutés ici. 18/198 prix, 180 références à rapprocher (pas 180 restaurants).
Browser list_tabs retenté : UNKNOWN / Browser access requires the originating browser context. Aucun accès terminal production, aucun HTTP Clover obtenu. Ouvrir Work avec session Coolify autorisée et terminal du conteneur Taco; coffre Muse et registre maître des accès. Ticket Contabo 16240531435.
Référence vérifiée : takatakca/pppmtl src/lib/integration/providers/clover/config.server.ts et api.server.ts. CLOVER_ENV vide = production; CLOVER_API_KEY alias REST. Hosted Checkout exige aussi CLOVER_ECOMM_PRIVATE_KEY et CLOVER_WEBHOOK_SECRET. Ne jamais copier les secrets dans GitHub/Drive.

## Commandes à exécuter dans le conteneur réel (non exécutées ici)

```sh
set +x
python3 - <<'PY'
import os, urllib.request, urllib.error, urllib.parse, json
mid=os.getenv("CLOVER_MERCHANT_ID")
token=os.getenv("CLOVER_API_TOKEN") or os.getenv("CLOVER_API_KEY")
env=os.getenv("CLOVER_ENV","").lower()
if env not in ("","production","live"): raise SystemExit("STOP: CLOVER_ENV not production")
if not mid: raise SystemExit("Missing CLOVER_MERCHANT_ID")
if not token: raise SystemExit("Missing CLOVER_API_TOKEN/CLOVER_API_KEY")
url="https://api.clover.com/v3/merchants/"+urllib.parse.quote(mid,safe="")+"/items?limit=1"
req=urllib.request.Request(url,headers={"Authorization":"Bearer "+token,"Accept":"application/json","User-Agent":"TACOMONTREAL/1.0"})
try:
 with urllib.request.urlopen(req,timeout=15) as res:
  body=json.load(res)
  print("HTTP",res.status,"items",len(body.get("elements",[])))
except urllib.error.HTTPError as e:
 print("HTTP",e.code,"endpoint /v3/merchants/[id]/items")
 print("Inspect error body privately; redact credentials and personal data before logging")
 raise SystemExit(1)
except urllib.error.URLError as e:
 print("Network error:",type(e.reason).__name__)
 raise SystemExit(1)
PY
# PostgreSQL: read-only query, no URL printed
PGDATABASE="$DATABASE_URL" psql -X -v ON_ERROR_STOP=1 -c 'SELECT 1 AS connectivity;'
# SMTP TLS handshake and authentication, no mail sent
python3 - <<'PY'
import os, ssl, smtplib
h=os.environ["SMTP_HOST"]; p=int(os.environ["SMTP_PORT"])
ctx=ssl.create_default_context()
with (smtplib.SMTP_SSL(h,p,context=ctx,timeout=15) if p==465 else smtplib.SMTP(h,p,timeout=15)) as s:
 if p!=465: s.starttls(context=ctx)
 s.login(os.environ["SMTP_USER"],os.environ["SMTP_PASSWORD"])
 print("SMTP TLS/auth OK")
PY
```

These checks require Python3 and psql in the authorized runtime. Do not enable shell tracing. Verify actual merchant routing for both branches before any payment. On2GO master YJ4W50YPJQSQ1 is not proof of branch routing.
Hosted Checkout POST https://api.clover.com/invoicingcheckoutservice/v1/checkouts with X-Clover-Merchant-Id and Bearer CLOVER_ECOMM_PRIVATE_KEY, only after durable PostgreSQL order storage, signed webhook, live inventory repricing, tax and modifier validation. Do not POST an invented cart. Taco is static; implement server route and persistence first. Then use authorized real order, record redacted payment/order/session IDs, webhook and single kitchen print, SMTP receipt and DB persistence. SMTP auth alone is not delivery proof.
Run python3 tools/build.py and git rev-parse HEAD; verify deployed SHA independently. Reconcile master v3 spreadsheet 1TFxZ6e1STsdkwZpFL3kSZqFNeP2KIkp6 against Merchant CSV 1jDQf9i4erWyX4yM9uu-VOdl9gaTbcJWI; no out-of-brand imports, pickup 115%, delivery 120%, no double markup. Official Canva photos, FR/EN/ES popup without invented discount, registered-user suppression, mobile help, Loi 25 Pierre Lévesque FR/EN and functional rights, competitor analysis remain.
No production result or email claimed. Final email only after proof: TERMINÉ — TACOMONTREAL to takatak@muse.ai.
