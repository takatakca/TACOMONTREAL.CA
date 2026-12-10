import type { Brand } from "@/config/brands";
import { tacoPublicCopy, tacoPublicFacts, type TacoLanguage } from "@/lib/brand/taco-public";

/** Informational storefront until the official catalogue and merchant integrations are certified. */
export function TacoPendingStore({ brand, lang }: { brand: Brand; lang: TacoLanguage }) {
  const copy = tacoPublicCopy[lang];
  const facts = tacoPublicFacts(brand, lang);
  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 pt-32 sm:px-6" lang={lang}>
      <h1 className="font-display text-4xl uppercase sm:text-6xl">{brand.name}</h1>
      <p className="mt-2 text-xl">{copy.title}</p>
      <p className="mt-4 max-w-2xl">{facts.description}</p>
      <div className="mt-6 border border-border bg-card p-4" role="status">
        <p>{copy.pending}</p>
        <p className="mt-2">{copy.contact}</p>
        <a className="mt-3 inline-block underline" href={`tel:${facts.phone.e164}`}>{facts.phone.display}</a>
      </div>
      <h2 className="mt-8 font-display text-2xl">{copy.locations}</h2>
      <ul className="mt-3 grid gap-4 sm:grid-cols-2">
        {facts.locations.map(k => <li key={k.id} className="border border-border p-4"><h3>{k.label}</h3><p>{k.address}</p><p>{k.hours}</p></li>)}
      </ul>
      <nav className="mt-6 flex gap-4"><a href="/locations">{copy.locations}</a><a href="/support">{copy.support}</a><a href="/about">{copy.about}</a></nav>
    </section>
  );
}
