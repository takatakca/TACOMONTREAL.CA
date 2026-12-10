import { KITCHENS, brandPhone, hoursText, type Brand, type Kitchen } from "@/config/brands";

export type TacoLanguage = "fr" | "en" | "es";

export const tacoDescriptionEs = "Taco Montréal prepara tacos, burritos, quesadillas y nachos en NDG y Saint-Léonard.";

export function tacoHours(kitchen: Kitchen, lang: TacoLanguage): string {
  if (lang !== "es") return hoursText(kitchen, lang);
  if (!kitchen.hours) return "Horario: llámenos";
  return `Todos los días, de ${kitchen.hours.opens} a ${kitchen.hours.closes}`;
}

export const tacoPublicCopy = {
  fr: { title: "Cuisine mexicaine à Montréal", pending: "Le menu et les prix sont en cours de vérification. La commande en ligne n’est pas disponible.", contact: "Contactez-nous pour confirmer les disponibilités.", locations: "Succursales", support: "Assistance", about: "À propos" },
  en: { title: "Mexican food in Montréal", pending: "The menu and prices are being verified. Online ordering is not available.", contact: "Contact us to confirm availability.", locations: "Locations", support: "Support", about: "About" },
  es: { title: "Comida mexicana en Montréal", pending: "El menú y los precios se están verificando. Los pedidos en línea no están disponibles.", contact: "Contáctanos para confirmar la disponibilidad.", locations: "Sucursales", support: "Ayuda", about: "Acerca de" },
} as const;

export function tacoPublicFacts(brand: Brand, lang: TacoLanguage) {
  return {
    description: lang === "es" ? tacoDescriptionEs : brand.description[lang],
    phone: brandPhone(brand),
    locations: brand.kitchens.filter(({ kitchen }) => kitchen === "ndg" || kitchen === "st-leonard").map(({ kitchen }) => {
      const k = KITCHENS[kitchen];
      return { id: kitchen, label: lang === "fr" ? k.labelFr : k.labelEn, address: `${k.street}, ${k.city}, ${k.postalCode}`, hours: tacoHours(k, lang) };
    }),
  };
}

export const tacoAnnexCopy = {
  fr: { about: "À propos", locations: "Succursales", support: "Assistance", phone: "Téléphone", faq: "Questions fréquentes", account: "Compte client", gift: "Cartes-cadeaux", checkout: "Commande en ligne", offers: "Offres", rewards: "Récompenses", contact: "Contact", tracking: "Le suivi en ligne n’est pas encore disponible.", marketplace: "Pour les commandes sur une plateforme de livraison, utilisez l’assistance de cette plateforme.", call: "Appelez pour confirmer les possibilités de commande, les prix et la disponibilité.", accountNotice: "Les comptes clients ne sont pas encore disponibles.", giftNotice: "Les cartes-cadeaux ne sont pas disponibles actuellement.", checkoutNotice: "La commande en ligne n’est pas encore disponible.", offersNotice: "Aucune offre n’est actuellement publiée.", rewardsNotice: "Le programme de récompenses n’est pas encore disponible." },
  en: { about: "About", locations: "Locations", support: "Support", phone: "Phone", faq: "Frequently asked questions", account: "Customer account", gift: "Gift cards", checkout: "Online ordering", offers: "Offers", rewards: "Rewards", contact: "Contact", tracking: "Online order tracking is not yet available.", marketplace: "For marketplace orders, use the app’s support.", call: "Call to confirm ordering options, prices and availability.", accountNotice: "Customer accounts are not yet available.", giftNotice: "Gift cards are not currently available.", checkoutNotice: "Online ordering is not yet available.", offersNotice: "No offers are currently published.", rewardsNotice: "The rewards program is not yet available." },
  es: { about: "Acerca de", locations: "Sucursales", support: "Ayuda", phone: "Teléfono", faq: "Preguntas frecuentes", account: "Cuenta de cliente", gift: "Tarjetas de regalo", checkout: "Pedidos en línea", offers: "Ofertas", rewards: "Recompensas", contact: "Contacto", tracking: "El seguimiento en línea aún no está disponible.", marketplace: "Para pedidos de plataformas de entrega, use la ayuda de la aplicación.", call: "Llame para confirmar las opciones de pedido, los precios y la disponibilidad.", accountNotice: "Las cuentas de clientes aún no están disponibles.", giftNotice: "Las tarjetas de regalo no están disponibles actualmente.", checkoutNotice: "Los pedidos en línea aún no están disponibles.", offersNotice: "Actualmente no hay ofertas publicadas.", rewardsNotice: "El programa de recompensas aún no está disponible." },
} as const;

export type TacoAnnex = "about" | "locations" | "support" | "phone" | "faq" | "account" | "gift" | "checkout" | "offers" | "rewards" | "contact";

const annexPaths: Record<TacoAnnex, string> = { about: "/about", locations: "/locations", support: "/support", phone: "/phone-order", faq: "/faq", account: "/account", gift: "/gift-cards", checkout: "/checkout", offers: "/offers", rewards: "/rewards", contact: "/contact" };

/** French canonical metadata: one URL per page, not invented language-specific URLs. */
export function tacoAnnexHead(page: TacoAnnex, origin: string, path = annexPaths[page]) {
  const copy = tacoAnnexCopy.fr;
  const blocked = ["account", "gift", "checkout", "offers", "rewards"].includes(page);
  const description = page === "account" ? copy.accountNotice : page === "gift" ? copy.giftNotice : page === "checkout" ? copy.checkoutNotice : page === "offers" ? copy.offersNotice : page === "rewards" ? copy.rewardsNotice : page === "support" ? copy.tracking : page === "phone" || page === "contact" ? copy.call : "Renseignements sur Taco Montréal, NDG et Saint-Léonard.";
  const title = "Taco Montréal — " + copy[page];
  const url = origin + path;
  return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:url", content: url }, ...(blocked ? [{ name: "robots", content: "noindex" }] : [])], links: [{ rel: "canonical", href: url }] };
}
