import { useBrand } from "@/context/brand";
import { usePPP } from "@/context/ppp-store";
import { FranchiseShell } from "@/components/franchise/franchise-shell";
import { tacoAnnexCopy, tacoPublicFacts, type TacoAnnex, type TacoLanguage } from "@/lib/brand/taco-public";
import type { Brand } from "@/config/brands";

export function TacoAnnexContent({ page, brand, lang }: { page: TacoAnnex; brand: Brand; lang: TacoLanguage }) {
  const copy = tacoAnnexCopy[lang];
  const facts = tacoPublicFacts(brand, lang);
  const locations = page === "about" || page === "locations" || page === "faq" || page === "contact";
  const phone = page === "locations" || page === "support" || page === "phone" || page === "contact";
  const notice = page === "account" ? copy.accountNotice : page === "gift" ? copy.giftNotice : page === "checkout" ? copy.checkoutNotice : page === "offers" ? copy.offersNotice : page === "rewards" ? copy.rewardsNotice : null;
  return <section lang={lang} className="mx-auto max-w-3xl px-4 pb-12 pt-32">
    <h1 className="font-display text-3xl uppercase">Taco Montréal — {copy[page]}</h1>
    {page === "about" && <p>{facts.description}</p>}
    {locations && <ul className="mt-4 grid gap-4">{facts.locations.map(k => <li key={k.id}><h2>{k.label}</h2><p>{k.address}</p><p>{k.hours}</p></li>)}</ul>}
    {page === "support" && <><p>{copy.tracking}</p><p>{copy.marketplace}</p></>}
    {(page === "phone" || page === "contact") && <p>{copy.call}</p>}
    {page === "faq" && <><h2>{copy.checkout}</h2><p>{copy.checkoutNotice}</p><h2>{copy.account}</h2><p>{copy.accountNotice}</p></>}
    {notice && <p role="status">{notice}</p>}
    {phone && <p><a href={`tel:${facts.phone.e164}`}>{facts.phone.display}</a></p>}
    {page === "contact" && brand.email && <p><a href={`mailto:${brand.email}`}>{brand.email}</a></p>}
    <nav className="mt-6 flex flex-wrap gap-4"><a href="/">{brand.name}</a><a href="/locations">{copy.locations}</a><a href="/support">{copy.support}</a></nav>
  </section>;
}

export function TacoAnnexPage({ page }: { page: TacoAnnex }) {
  const brand = useBrand();
  const { lang } = usePPP();
  return <FranchiseShell><TacoAnnexContent page={page} brand={brand} lang={lang} /></FranchiseShell>;
}
