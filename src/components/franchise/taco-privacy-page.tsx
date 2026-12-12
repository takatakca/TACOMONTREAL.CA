import { usePPP } from "@/context/ppp-store";
import { FranchiseShell } from "@/components/franchise/franchise-shell";
import { tacoAnnexCopy, type TacoLanguage } from "@/lib/brand/taco-public";
import {
  tacoPrivacyContact as contact,
  tacoPrivacyCopy,
  TACO_PRIVACY_UPDATED,
} from "@/lib/brand/taco-privacy";

/** Law 25 privacy policy for Taco Montréal: officer, current processing, rights and complaint route. */
export function TacoPrivacyContent({ lang }: { lang: TacoLanguage }) {
  const copy = tacoPrivacyCopy[lang];
  const nav = tacoAnnexCopy[lang];
  const sep = lang === "fr" ? "\u00a0: " : ": ";
  return (
    <section lang={lang} className="mx-auto max-w-3xl px-4 pb-12 pt-32">
      <h1 className="font-display text-3xl uppercase">Taco Montréal — {copy.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        <time dateTime={TACO_PRIVACY_UPDATED}>{copy.updated}</time>
      </p>
      <p className="mt-4">{copy.intro}</p>
      <section aria-labelledby="responsable" className="mt-6 rounded-lg border border-border p-4">
        <h2 id="responsable" className="font-display text-xl uppercase">
          {copy.officerHeading}
        </h2>
        <p className="mt-2 font-semibold">{copy.officerRole}</p>
        <p className="mt-2">{copy.officerContact}</p>
        <dl className="mt-2 grid gap-1">
          <div>
            <dt className="inline">
              {copy.emailLabel}
              {sep}
            </dt>
            <dd className="inline">
              <a className="underline" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="inline">
              {copy.phoneLabel}
              {sep}
            </dt>
            <dd className="inline">
              <a className="underline" href={`tel:${contact.phone.e164}`}>
                {contact.phone.display}
              </a>
            </dd>
          </div>
          <div>
            <dt className="inline">
              {copy.mailLabel}
              {sep}
            </dt>
            <dd className="inline">
              {contact.operator}, {contact.street}, {contact.city} {contact.postalCode}
            </dd>
          </div>
        </dl>
      </section>
      {copy.sections.map((section) => (
        <section
          key={section.id}
          aria-labelledby={`confidentialite-${section.id}`}
          className="mt-6"
        >
          <h2 id={`confidentialite-${section.id}`} className="font-display text-xl uppercase">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-2">
              {paragraph}
            </p>
          ))}
          {section.id === "plainte" && (
            <p className="mt-2">
              <a className="underline" href={contact.cai} rel="noopener">
                {copy.caiLabel}
              </a>
            </p>
          )}
        </section>
      ))}
      <nav className="mt-8 flex flex-wrap gap-4">
        <a href="/">Taco Montréal</a>
        <a href="/locations">{nav.locations}</a>
        <a href="/support">{nav.support}</a>
      </nav>
    </section>
  );
}

export function TacoPrivacyPage() {
  const { lang } = usePPP();
  return (
    <FranchiseShell>
      <TacoPrivacyContent lang={lang} />
    </FranchiseShell>
  );
}
