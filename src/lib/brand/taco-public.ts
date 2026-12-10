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
