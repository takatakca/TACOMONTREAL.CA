import type { TacoLanguage } from "@/lib/brand/taco-public";

/**
 * Taco Montréal privacy policy (Québec private-sector act as amended by Law 25).
 * Every statement describes what the site does today: no forms, no accounts, no online orders,
 * no cookies, one local-storage preference key, no third-party request (fonts self-hosted), hosting logs.
 * Update before any new collection.
 */
export const TACO_PRIVACY_PATH = "/confidentialite";
export const TACO_PRIVACY_UPDATED = "2026-12-12";

/** Operator and privacy officer, from COMPANY-INFORMATION.md v3 and the ecosystem directive (officer: Pierre Lévesque). */
export const tacoPrivacyContact = {
  operator: "Quadro Holdings Ltée",
  group: "Groupe TAKATAK",
  officer: "Pierre Lévesque",
  email: "takatak.ca@gmail.com",
  phone: { display: "(450) 999-4999", e164: "+14509994999" },
  street: "5837, rue Jean-Talon Est",
  city: "Montréal (Québec)",
  postalCode: "H1S 1M4",
  cai: "https://www.cai.gouv.qc.ca/",
} as const;

export type TacoPrivacySection = { id: string; heading: string; paragraphs: readonly string[] };

type TacoPrivacyCopy = {
  title: string;
  description: string;
  updated: string;
  intro: string;
  officerHeading: string;
  officerRole: string;
  officerContact: string;
  emailLabel: string;
  phoneLabel: string;
  mailLabel: string;
  sections: readonly TacoPrivacySection[];
  caiLabel: string;
};

const c = tacoPrivacyContact;

export const tacoPrivacyCopy: Record<TacoLanguage, TacoPrivacyCopy> = {
  fr: {
    title: "Politique de confidentialité",
    description:
      "Comment le site Taco Montréal traite les renseignements personnels et comment exercer vos droits (Loi 25, Québec).",
    updated: "Dernière mise à jour : 12 décembre 2026",
    intro: `${c.operator} (${c.group}) exploite le site tacomontreal.ca pour les restaurants Taco Montréal de NDG et de Saint-Léonard. Cette politique explique quels renseignements le site traite et comment exercer vos droits en vertu de la Loi sur la protection des renseignements personnels dans le secteur privé du Québec, modifiée par la Loi 25.`,
    officerHeading: "Responsable de la protection des renseignements personnels",
    officerRole: `${c.officer}, président de ${c.operator}`,
    officerContact:
      "Pour toute question, demande ou plainte concernant vos renseignements personnels, écrivez au responsable :",
    emailLabel: "Courriel",
    phoneLabel: "Téléphone",
    mailLabel: "Courrier",
    sections: [
      {
        id: "collecte",
        heading: "Ce que le site recueille",
        paragraphs: [
          "Le site n’offre actuellement ni formulaire, ni compte client, ni commande ou paiement en ligne. Il ne vous demande aucun renseignement personnel.",
        ],
      },
      {
        id: "technique",
        heading: "Données techniques",
        paragraphs: [
          "Votre navigateur garde en mémoire la langue et la succursale choisies (stockage local, sans témoin) pour conserver vos préférences d’une page à l’autre. Vous pouvez les effacer à tout moment dans les réglages de votre navigateur.",
          "Les polices de caractères et toutes les ressources du site sont servies par notre propre serveur : la consultation du site n’envoie aucune requête à des tiers.",
          "Comme tout site Web, notre hébergement peut consigner des journaux techniques (adresse IP, date et heure, page demandée, navigateur). Ils servent uniquement à la sécurité et au bon fonctionnement du site.",
          "Le site n’utilise aucun témoin publicitaire ni outil de mesure d’audience, et nous ne vendons aucun renseignement personnel.",
        ],
      },
      {
        id: "contact",
        heading: "Si vous nous contactez",
        paragraphs: [
          "Si vous nous appelez ou nous écrivez, nous utilisons vos coordonnées et votre message seulement pour vous répondre. Notre messagerie est fournie par Google : vos messages peuvent donc être conservés à l’extérieur du Québec.",
        ],
      },
      {
        id: "droits",
        heading: "Vos droits",
        paragraphs: [
          "Vous pouvez demander l’accès à vos renseignements personnels, leur rectification, leur communication dans un format technologique structuré et couramment utilisé, la cessation de leur diffusion, ainsi que le retrait de votre consentement.",
          "Adressez votre demande par écrit au responsable ci-dessus. Nous vous répondrons par écrit dans un délai de 30 jours.",
        ],
      },
      {
        id: "plainte",
        heading: "Plainte",
        paragraphs: [
          "Si vous n’êtes pas satisfait de notre réponse, vous pouvez vous adresser à la Commission d’accès à l’information du Québec.",
        ],
      },
      {
        id: "incident",
        heading: "Incident de confidentialité",
        paragraphs: [
          "Si un incident de confidentialité présente un risque de préjudice sérieux, nous aviserons la Commission d’accès à l’information et les personnes concernées.",
        ],
      },
      {
        id: "mises-a-jour",
        heading: "Mises à jour",
        paragraphs: [
          "Avant d’offrir la commande en ligne ou des comptes clients, nous mettrons cette politique à jour. Toute modification sera publiée sur cette page avec sa date.",
        ],
      },
    ],
    caiLabel: "Commission d’accès à l’information du Québec",
  },
  en: {
    title: "Privacy policy",
    description:
      "How the Taco Montréal website handles personal information and how to exercise your rights (Québec Law 25).",
    updated: "Last updated: December 12, 2026",
    intro: `${c.operator} (${c.group}) operates tacomontreal.ca for the Taco Montréal restaurants in NDG and Saint-Léonard. This policy explains what information the site handles and how to exercise your rights under Québec’s Act respecting the protection of personal information in the private sector, as amended by Law 25.`,
    officerHeading: "Person in charge of the protection of personal information",
    officerRole: `${c.officer}, President of ${c.operator}`,
    officerContact:
      "For any question, request or complaint about your personal information, contact the person in charge:",
    emailLabel: "Email",
    phoneLabel: "Phone",
    mailLabel: "Mail",
    sections: [
      {
        id: "collecte",
        heading: "What the site collects",
        paragraphs: [
          "The site currently offers no forms, no customer accounts and no online ordering or payment. It does not ask you for any personal information.",
        ],
      },
      {
        id: "technique",
        heading: "Technical data",
        paragraphs: [
          "Your browser remembers the language and location you choose (local storage, no cookies) to keep your preferences from page to page. You can clear them at any time in your browser settings.",
          "The site’s fonts and all its resources are served by our own server: browsing the site sends no request to third parties.",
          "Like any website, our hosting may keep technical logs (IP address, date and time, requested page, browser). They are used only for the security and proper operation of the site.",
          "The site uses no advertising cookies or audience measurement tools, and we do not sell any personal information.",
        ],
      },
      {
        id: "contact",
        heading: "If you contact us",
        paragraphs: [
          "If you call or write to us, we use your contact details and message only to answer you. Our email service is provided by Google, so your messages may be stored outside Québec.",
        ],
      },
      {
        id: "droits",
        heading: "Your rights",
        paragraphs: [
          "You may request access to your personal information, its correction, its release in a structured, commonly used technological format, the end of its dissemination, and the withdrawal of your consent.",
          "Send your request in writing to the person in charge above. We will answer in writing within 30 days.",
        ],
      },
      {
        id: "plainte",
        heading: "Complaints",
        paragraphs: [
          "If you are not satisfied with our answer, you may contact the Commission d’accès à l’information du Québec.",
        ],
      },
      {
        id: "incident",
        heading: "Confidentiality incidents",
        paragraphs: [
          "If a confidentiality incident presents a risk of serious injury, we will notify the Commission d’accès à l’information and the people concerned.",
        ],
      },
      {
        id: "mises-a-jour",
        heading: "Updates",
        paragraphs: [
          "Before offering online ordering or customer accounts, we will update this policy. Any change will be published on this page with its date.",
        ],
      },
    ],
    caiLabel: "Commission d’accès à l’information du Québec",
  },
  es: {
    title: "Política de privacidad",
    description:
      "Cómo el sitio de Taco Montréal trata la información personal y cómo ejercer sus derechos (Ley 25, Quebec).",
    updated: "Última actualización: 12 de diciembre de 2026",
    intro: `${c.operator} (${c.group}) opera el sitio tacomontreal.ca para los restaurantes Taco Montréal de NDG y Saint-Léonard. Esta política explica qué información trata el sitio y cómo ejercer sus derechos según la ley de Quebec sobre la protección de la información personal en el sector privado, modificada por la Ley 25.`,
    officerHeading: "Responsable de la protección de la información personal",
    officerRole: `${c.officer}, presidente de ${c.operator}`,
    officerContact:
      "Para cualquier pregunta, solicitud o queja sobre su información personal, escriba al responsable:",
    emailLabel: "Correo electrónico",
    phoneLabel: "Teléfono",
    mailLabel: "Correo postal",
    sections: [
      {
        id: "collecte",
        heading: "Lo que recoge el sitio",
        paragraphs: [
          "Actualmente el sitio no ofrece formularios, cuentas de cliente ni pedidos o pagos en línea. No le pide ninguna información personal.",
        ],
      },
      {
        id: "technique",
        heading: "Datos técnicos",
        paragraphs: [
          "Su navegador guarda el idioma y la sucursal que elige (almacenamiento local, sin cookies) para conservar sus preferencias de una página a otra. Puede borrarlos en cualquier momento en la configuración de su navegador.",
          "Las fuentes tipográficas y todos los recursos del sitio se sirven desde nuestro propio servidor: navegar por el sitio no envía ninguna solicitud a terceros.",
          "Como cualquier sitio web, nuestro alojamiento puede registrar datos técnicos (dirección IP, fecha y hora, página solicitada, navegador). Solo se usan para la seguridad y el buen funcionamiento del sitio.",
          "El sitio no usa cookies publicitarias ni herramientas de medición de audiencia, y no vendemos ninguna información personal.",
        ],
      },
      {
        id: "contact",
        heading: "Si nos contacta",
        paragraphs: [
          "Si nos llama o nos escribe, usamos sus datos de contacto y su mensaje solo para responderle. Nuestro correo electrónico lo proporciona Google: sus mensajes pueden conservarse fuera de Quebec.",
        ],
      },
      {
        id: "droits",
        heading: "Sus derechos",
        paragraphs: [
          "Puede solicitar el acceso a su información personal, su rectificación, su entrega en un formato tecnológico estructurado y de uso común, el cese de su difusión y el retiro de su consentimiento.",
          "Envíe su solicitud por escrito al responsable indicado arriba. Le responderemos por escrito en un plazo de 30 días.",
        ],
      },
      {
        id: "plainte",
        heading: "Quejas",
        paragraphs: [
          "Si no está satisfecho con nuestra respuesta, puede dirigirse a la Commission d’accès à l’information du Québec.",
        ],
      },
      {
        id: "incident",
        heading: "Incidentes de confidencialidad",
        paragraphs: [
          "Si un incidente de confidencialidad presenta un riesgo de perjuicio grave, avisaremos a la Commission d’accès à l’information y a las personas afectadas.",
        ],
      },
      {
        id: "mises-a-jour",
        heading: "Actualizaciones",
        paragraphs: [
          "Antes de ofrecer pedidos en línea o cuentas de cliente, actualizaremos esta política. Cualquier cambio se publicará en esta página con su fecha.",
        ],
      },
    ],
    caiLabel: "Commission d’accès à l’information du Québec",
  },
};

/** French canonical metadata on the single /confidentialite URL, indexable like the other informational pages. */
export function tacoPrivacyHead(origin: string) {
  const copy = tacoPrivacyCopy.fr;
  const title = "Taco Montréal — " + copy.title;
  const url = origin + TACO_PRIVACY_PATH;
  return {
    meta: [
      { title },
      { name: "description", content: copy.description },
      { property: "og:title", content: title },
      { property: "og:description", content: copy.description },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
