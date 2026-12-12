import { useEffect, useId, useRef, useState } from "react";
import { LifeBuoy, X } from "lucide-react";
import { brandPhone, type Brand } from "@/config/brands";
import { TACO_PRIVACY_PATH } from "@/lib/brand/taco-privacy";
import type { TacoLanguage } from "@/lib/brand/taco-public";

const copy = {
  fr: {
    open: "Aide",
    close: "Fermer l’aide",
    title: "Besoin d’aide ?",
    call: "Appeler",
    support: "Assistance",
    faq: "Questions fréquentes",
    privacy: "Confidentialité",
  },
  en: {
    open: "Help",
    close: "Close help",
    title: "Need help?",
    call: "Call",
    support: "Support",
    faq: "Frequently asked questions",
    privacy: "Privacy",
  },
  es: {
    open: "Ayuda",
    close: "Cerrar la ayuda",
    title: "¿Necesita ayuda?",
    call: "Llamar",
    support: "Ayuda",
    faq: "Preguntas frecuentes",
    privacy: "Privacidad",
  },
} as const;

/**
 * Discreet help bubble, bottom right. On phones it sits in a slot the Taco dock keeps free on its right,
 * so it never covers page content or a dock link; on desktop it floats in the corner and the shell
 * reserves bottom padding so it never covers the footer at the end of a page.
 */
export function TacoHelpBubble({ brand, lang }: { brand: Brand; lang: TacoLanguage }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const t = copy[lang];
  const phone = brandPhone(brand);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      lang={lang}
      data-help-bubble=""
      className="fixed bottom-1 right-2 z-[56] flex flex-col items-end gap-2 lg:bottom-5 lg:right-5"
    >
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-label={t.title}
          className="w-64 max-w-[calc(100vw-1.5rem)] rounded-lg border border-border bg-background p-4 text-sm shadow-lg"
        >
          <p className="font-display text-base uppercase">{t.title}</p>
          <ul className="mt-2 grid gap-2">
            <li>
              <a className="underline" href={`tel:${phone.e164}`}>
                {t.call} {phone.display}
              </a>
            </li>
            <li>
              <a className="underline" href="/support">
                {t.support}
              </a>
            </li>
            <li>
              <a className="underline" href="/faq">
                {t.faq}
              </a>
            </li>
            <li>
              <a className="underline" href={TACO_PRIVACY_PATH}>
                {t.privacy}
              </a>
            </li>
          </ul>
        </div>
      )}
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        aria-label={open ? t.close : t.open}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-md focus-ppp lg:h-11 lg:w-11"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <LifeBuoy className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
