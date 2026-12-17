import type { Locale } from "@/lib/i18n";

type LinkItem = { label: string; href: string };

type SiteText = {
  navLabel: string;
  otherLanguage: { short: string; long: string };
  alreadyBooked: LinkItem;
  book: string;
  close: string;
  booking: {
    title: string;
    options: { name: string; text: string; action: string; href: string }[];
  };
  footer: {
    place: string;
    legal: string;
    columns: { title: string; links: LinkItem[] }[];
  };
};

/** Text of the shared header, footer and booking dialog. */
export const site: Record<Locale, SiteText> = {
  en: {
    navLabel: "Main",
    otherLanguage: { short: "FR", long: "Français" },
    alreadyBooked: { label: "Already booked?", href: "/upgrade" },
    book: "Book your stay",
    close: "Close",
    booking: {
      title: "How would you like to stay?",
      options: [
        {
          name: "Original Stays",
          text: "Your room, your dates, with or without surfing. Private double room for two from €50 per night · breakfast included · 2-night minimum.",
          action: "Check availability →",
          href: "https://imsouane-surf-house.bookinglayer.com/en/product/custom-surf-stay-semi-flexible",
        },
        {
          name: "SurfRevive",
          text: "Seven nights with our Academy. From €590 per person in a shared dorm. Classic Longboard upgrade for intermediates: +€100.",
          action: "Save your spot →",
          href: "https://imsouane-surf-house.bookinglayer.com/en/product/the-foundation-surf-roots-and-reset",
        },
      ],
    },
    footer: {
      place: "Imsouane, Morocco · since 2012",
      legal: "© Imsouane Surf House · MASTER DESIGN B++ · private prototype, not published",
      columns: [
        {
          title: "Imsouane",
          links: [
            { label: "The Bay", href: "/imsouane#bays-waves" },
            { label: "The Village", href: "/imsouane#village-life" },
            { label: "Getting Here", href: "/imsouane#getting-here" },
          ],
        },
        {
          title: "Surf",
          links: [
            { label: "Surf Academy", href: "/academy" },
            { label: "SurfRevive", href: "/surfrevive" },
            { label: "The Foundation", href: "/the-foundation" },
            { label: "Feel Light", href: "/feel-light" },
          ],
        },
        {
          title: "House",
          links: [
            { label: "Original Stays", href: "/original-stays" },
            { label: "Surfuel", href: "/surfuel" },
            { label: "Soul Life", href: "/soul-life" },
            { label: "Upgrade your stay", href: "/upgrade" },
          ],
        },
      ],
    },
  },
  fr: {
    navLabel: "Navigation principale",
    otherLanguage: { short: "EN", long: "English" },
    alreadyBooked: { label: "Déjà réservé ?", href: "/fr/upgrade" },
    book: "Réserver",
    close: "Fermer",
    booking: {
      title: "Comment souhaitez-vous séjourner ?",
      options: [
        {
          name: "Original Stays",
          text: "Votre chambre, vos dates, avec ou sans surf. Chambre double privée pour deux à partir de 50 € la nuit · petit-déjeuner inclus · 2 nuits minimum.",
          action: "Voir les disponibilités →",
          href: "https://imsouane-surf-house.bookinglayer.com/fr/product/custom-surf-stay-semi-flexible",
        },
        {
          name: "SurfRevive",
          text: "Sept nuits avec notre Academy. À partir de 590 € par personne en dortoir. Option Classic Longboard pour intermédiaires : +100 €.",
          action: "Réserver ma place →",
          href: "https://imsouane-surf-house.bookinglayer.com/fr/product/the-foundation-surf-roots-and-reset",
        },
      ],
    },
    footer: {
      place: "Imsouane, Maroc · depuis 2012",
      legal: "© Imsouane Surf House · MASTER DESIGN B++ · prototype privé, non publié",
      columns: [
        {
          title: "Imsouane",
          links: [
            { label: "La baie", href: "/fr/imsouane#bays-waves" },
            { label: "Le village", href: "/fr/imsouane#village-life" },
            { label: "Venir à Imsouane", href: "/fr/imsouane#getting-here" },
          ],
        },
        {
          title: "Surf",
          links: [
            { label: "Surf Academy", href: "/fr/academy" },
            { label: "SurfRevive", href: "/fr/surfrevive" },
            { label: "The Foundation", href: "/fr/the-foundation" },
            { label: "Feel Light", href: "/fr/feel-light" },
          ],
        },
        {
          title: "House",
          links: [
            { label: "Original Stays", href: "/fr/original-stays" },
            { label: "Surfuel", href: "/fr/surfuel" },
            { label: "Soul Life", href: "/fr/soul-life" },
            { label: "Personnaliser votre séjour", href: "/fr/upgrade" },
          ],
        },
      ],
    },
  },
};
