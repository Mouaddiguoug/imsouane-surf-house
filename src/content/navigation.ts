import type { Locale } from "@/lib/i18n";

type LinkItem = { label: string; href: string };

export type MenuGroup = {
  id: string;
  trigger: string;
  heading: string;
  tagline: string;
  overview?: LinkItem;
  columns: { title?: LinkItem; links: (LinkItem & { answer: string })[] }[];
  /** Shown on the right until a link is hovered or focused. */
  intro: string;
  conversion?: LinkItem;
};

export type MobileMenu = {
  groups: { heading: string; tagline: string; links: LinkItem[] }[];
  offers: (LinkItem & { note: string })[];
  more: LinkItem[];
};

type Menu = { mega: MenuGroup[]; mobile: MobileMenu };

/** The home page shows the full menu; every other page shows the short one. */
export const navigation: Record<Locale, { home: Menu; inner: Menu }> = {
  en: {
    home: {
      mega: [
        {
          id: "ims",
          trigger: "IMSOUANE",
          heading: "Imsouane",
          tagline: "The Place",
          overview: {
            label: "Explore Imsouane",
            href: "/imsouane",
          },
          columns: [
            {
              title: {
                label: "The Ocean",
                href: "/imsouane#the-ocean",
              },
              links: [
                {
                  label: "Bays & Waves",
                  href: "/imsouane#bays-waves",
                  answer:
                    "The Bay, Cathedral and the Reef: where you paddle out depends on the day and on your level.",
                },
                {
                  label: "Ocean Life",
                  href: "/imsouane#ocean-life",
                  answer: "The coast beyond the breaks, and the wildlife we protect.",
                },
              ],
            },
            {
              title: {
                label: "The Village",
                href: "/imsouane#the-village",
              },
              links: [
                {
                  label: "Village Life",
                  href: "/imsouane#village-life",
                  answer: "Small streets, local food and a rhythm set by the sea.",
                },
                {
                  label: "Getting Here",
                  href: "/imsouane#getting-here",
                  answer:
                    "On the coast road between Agadir and Essaouira. We help you with the last stretch.",
                },
              ],
            },
            {
              title: {
                label: "The People",
                href: "/imsouane#the-people",
              },
              links: [
                {
                  label: "Amazigh Roots",
                  href: "/imsouane#amazigh-roots",
                  answer: "A living Amazigh heritage, shared with care and never staged.",
                },
                {
                  label: "The Fishermen",
                  href: "/imsouane#the-fishermen",
                  answer: "The blue boats of the harbour, and the rods on the rocks.",
                },
                {
                  label: "Surf Pioneers",
                  href: "/surf-pioneers",
                  answer:
                    "Our surf story, from the first surfers of the village to what we pass on.",
                },
              ],
            },
          ],
          intro:
            "A fishing village on Morocco's Atlantic coast, and the long, gentle lines of its bay.",
          conversion: {
            label: "Getting Here",
            href: "/imsouane#getting-here",
          },
        },
        {
          id: "surf",
          trigger: "SURF",
          heading: "Surf",
          tagline: "The Academy",
          overview: {
            label: "Discover the Academy",
            href: "/academy",
          },
          columns: [
            {
              title: {
                label: "Academy",
                href: "/academy",
              },
              links: [
                {
                  label: "The Foundation",
                  href: "/the-foundation",
                  answer: "Nothing to buy: the guides and progress log your coach uses with you.",
                },
                {
                  label: "How We Coach",
                  href: "/academy#method",
                  answer:
                    "Safety first, one coach for four surfers, and a clear cycle from first assessment to final review.",
                },
                {
                  label: "Surfskate & Quiver",
                  href: "/academy",
                  answer:
                    "The right board for your level, chosen with your coach, and surfskates to train your moves on land.",
                },
              ],
            },
            {
              title: {
                label: "Surf Experiences",
                href: "/surfrevive",
              },
              links: [
                {
                  label: "SurfRevive",
                  href: "/surfrevive",
                  answer:
                    "A full week to progress at your level, from Beginner to Intermediate II. From €590.",
                },
                {
                  label: "Classic Longboard",
                  href: "/surfrevive#tracks",
                  answer:
                    "The same week, dedicated to longboarding, with 4 hours of coaching just for you. Intermediate level. From €690.",
                },
                {
                  label: "Upgrade Your Stay",
                  href: "/upgrade",
                  answer:
                    "Already booked, even elsewhere? Add surf lessons, yoga or a dinner to your stay.",
                },
              ],
            },
            {
              title: {
                label: "Feel Light",
                href: "/feel-light",
              },
              links: [
                {
                  label: "Yoga & Movement",
                  href: "/feel-light#yoga",
                  answer:
                    "Yoga in the morning and in the afternoon, to prepare for the ocean or to come back from it.",
                },
                {
                  label: "Mobility & Recovery",
                  href: "/feel-light#recovery",
                  answer:
                    "What yoga gives your surfing: freer movement, better balance, calmer breath, better recovery.",
                },
              ],
            },
          ],
          intro: "Learning with us means safety first, small groups and a clear progression.",
          conversion: {
            label: "SurfRevive · from €590",
            href: "/surfrevive",
          },
        },
        {
          id: "house",
          trigger: "HOUSE",
          heading: "House",
          tagline: "Your Home",
          overview: {
            label: "See our stays",
            href: "/original-stays",
          },
          columns: [
            {
              title: {
                label: "Stay",
                href: "/original-stays",
              },
              links: [
                {
                  label: "Original Stays",
                  href: "/original-stays",
                  answer:
                    "Stay at your own pace: room and breakfast, everything else optional. Double room for two from €50 a night.",
                },
                {
                  label: "Our Rooms",
                  href: "/original-stays#rooms",
                  answer: "Shared dorm, double or quadruple room: choose how you want to sleep.",
                },
                {
                  label: "The Rooftop",
                  href: "/original-stays#rooftop",
                  answer: "The view almost all the way round, the waves at dawn and the sunset.",
                },
              ],
            },
            {
              title: {
                label: "Surfuel",
                href: "/surfuel",
              },
              links: [
                {
                  label: "Morning Fuel",
                  href: "/surfuel#morning-fuel",
                  answer: "A generous breakfast, every morning, with every stay.",
                },
                {
                  label: "Local Roots",
                  href: "/surfuel#local-roots",
                  answer: "Moroccan and Amazigh cooking, the morning catch and the tea ritual.",
                },
                {
                  label: "Around the Table",
                  href: "/surfuel#around-the-table",
                  answer:
                    "Dinner together: part of your half board with SurfRevive, optional with Original Stays.",
                },
              ],
            },
            {
              title: {
                label: "Soul Life",
                href: "/soul-life",
              },
              links: [
                {
                  label: "Our Story",
                  href: "/soul-life#our-story",
                  answer: "From a second home to a house open to travellers since 2012.",
                },
                {
                  label: "Daily Rituals",
                  href: "/soul-life#daily-rituals",
                  answer:
                    "Sunset Tea every day, Society Sunset on Saturdays. In between, time to slow down.",
                },
                {
                  label: "Your Companion",
                  href: "/companion",
                  answer: "Volunteers, the team and the founder: write to us, someone answers.",
                },
              ],
            },
          ],
          intro:
            "Your home in Imsouane: rooms, breakfast and shared tables, with or without surfing.",
          conversion: {
            label: "Original Stays · from €50 / night",
            href: "/original-stays",
          },
        },
      ],
      mobile: {
        groups: [
          {
            heading: "Imsouane",
            tagline: "The Place",
            links: [
              {
                label: "The Ocean",
                href: "/imsouane#the-ocean",
              },
              {
                label: "The Village",
                href: "/imsouane#the-village",
              },
              {
                label: "The People",
                href: "/imsouane#the-people",
              },
            ],
          },
          {
            heading: "Surf",
            tagline: "The Academy",
            links: [
              {
                label: "Academy",
                href: "/academy",
              },
              {
                label: "Surf Experiences",
                href: "/surfrevive",
              },
              {
                label: "Feel Light",
                href: "/feel-light",
              },
            ],
          },
          {
            heading: "House",
            tagline: "Your Home",
            links: [
              {
                label: "Stay",
                href: "/original-stays",
              },
              {
                label: "Surfuel",
                href: "/surfuel",
              },
              {
                label: "Soul Life",
                href: "/soul-life",
              },
            ],
          },
        ],
        offers: [
          {
            label: "Original Stays",
            note: "from €50 / night",
            href: "/original-stays",
          },
          {
            label: "SurfRevive",
            note: "from €590",
            href: "/surfrevive",
          },
        ],
        more: [
          {
            label: "Already booked?",
            href: "/upgrade",
          },
        ],
      },
    },
    inner: {
      mega: [
        {
          id: "ims",
          trigger: "IMSOUANE",
          heading: "Imsouane",
          tagline: "The Place",
          columns: [
            {
              links: [
                {
                  label: "The village and the bay",
                  href: "/imsouane",
                  answer:
                    "A fishing village on the longest right in North Africa, and the life around it.",
                },
                {
                  label: "Getting to Imsouane",
                  href: "/imsouane#getting-here",
                  answer:
                    "By the coast road between Agadir and Essaouira, with an airport transfer on request.",
                },
              ],
            },
          ],
          intro: "The village, the bay and how to get here.",
        },
        {
          id: "surf",
          trigger: "SURF",
          heading: "Surf",
          tagline: "The Academy",
          columns: [
            {
              links: [
                {
                  label: "7-night surf course · SurfRevive",
                  href: "/surfrevive",
                  answer:
                    "Seven nights, 12 hours of surf, 4 students max per coach. From €590 per person.",
                },
                {
                  label: "Surf lessons à la carte",
                  href: "/original-stays#included",
                  answer:
                    "For guests of the house: add surf coaching, yoga or dinners to your stay.",
                },
                {
                  label: "Our method",
                  href: "/academy#method",
                  answer: "How our coaches teach, from the first wave to your own style.",
                },
              ],
            },
          ],
          intro: "A seven-night course, lessons for guests of the house, and the way we coach.",
        },
        {
          id: "house",
          trigger: "HOUSE",
          heading: "House",
          tagline: "Your Home",
          columns: [
            {
              links: [
                {
                  label: "Rooms and dorm",
                  href: "/original-stays#rooms",
                  answer:
                    "Shared dorm, double or quadruple room. 2-night minimum, breakfast included.",
                },
                {
                  label: "Life at the house",
                  href: "/soul-life",
                  answer:
                    "Our story, shared tables, the rooftop and the people who make the house.",
                },
                {
                  label: "Already booked?",
                  href: "/upgrade",
                  answer: "Keep your room and add the activities you want.",
                },
              ],
            },
          ],
          intro: "Rooms, life at the house, and help if you have already booked.",
        },
      ],
      mobile: {
        groups: [
          {
            heading: "Imsouane",
            tagline: "The Place",
            links: [
              {
                label: "The village and the bay",
                href: "/imsouane",
              },
              {
                label: "Getting to Imsouane",
                href: "/imsouane#getting-here",
              },
            ],
          },
          {
            heading: "Surf",
            tagline: "The Academy",
            links: [
              {
                label: "Surf lessons à la carte",
                href: "/original-stays#included",
              },
              {
                label: "Our method",
                href: "/academy#method",
              },
            ],
          },
          {
            heading: "House",
            tagline: "Your Home",
            links: [
              {
                label: "Rooms and dorm",
                href: "/original-stays#rooms",
              },
              {
                label: "Life at the house",
                href: "/soul-life",
              },
            ],
          },
        ],
        offers: [
          {
            label: "Original Stays",
            note: "Double from €50 per night for two",
            href: "/original-stays",
          },
          {
            label: "SurfRevive",
            note: "From €590 per person in a shared dorm",
            href: "/surfrevive",
          },
        ],
        more: [
          {
            label: "Home",
            href: "/",
          },
          {
            label: "Already booked?",
            href: "/upgrade",
          },
        ],
      },
    },
  },
  fr: {
    home: {
      mega: [
        {
          id: "ims",
          trigger: "IMSOUANE",
          heading: "Imsouane",
          tagline: "Le lieu",
          overview: {
            label: "Explorer Imsouane",
            href: "/fr/imsouane",
          },
          columns: [
            {
              title: {
                label: "L'Océan",
                href: "/fr/imsouane#the-ocean",
              },
              links: [
                {
                  label: "Baies et vagues",
                  href: "/fr/imsouane#bays-waves",
                  answer:
                    "The Bay, Cathedral et le Reef : l'endroit où vous allez à l'eau dépend du jour et de votre niveau.",
                },
                {
                  label: "La vie de l'océan",
                  href: "/fr/imsouane#ocean-life",
                  answer: "La côte au-delà des spots, et la faune que nous protégeons.",
                },
              ],
            },
            {
              title: {
                label: "Le Village",
                href: "/fr/imsouane#the-village",
              },
              links: [
                {
                  label: "La vie du village",
                  href: "/fr/imsouane#village-life",
                  answer: "De petites rues, une cuisine locale et un rythme donné par la mer.",
                },
                {
                  label: "Venir à Imsouane",
                  href: "/fr/imsouane#getting-here",
                  answer:
                    "Sur la route côtière entre Agadir et Essaouira. Nous vous aidons pour la dernière partie.",
                },
              ],
            },
            {
              title: {
                label: "Les Gens d'Imsouane",
                href: "/fr/imsouane#the-people",
              },
              links: [
                {
                  label: "Racines amazighes",
                  href: "/fr/imsouane#amazigh-roots",
                  answer: "Un héritage amazigh vivant, partagé avec soin, jamais mis en scène.",
                },
                {
                  label: "Les pêcheurs",
                  href: "/fr/imsouane#the-fishermen",
                  answer: "Les barques bleues du port, et les cannes sur les rochers.",
                },
                {
                  label: "Les pionniers du surf",
                  href: "/fr/surf-pioneers",
                  answer:
                    "Notre histoire du surf, des premiers surfeurs du village à ce que nous transmettons.",
                },
              ],
            },
          ],
          intro:
            "Un village de pêcheurs sur la côte atlantique du Maroc, et les longues lignes douces de sa baie.",
          conversion: {
            label: "Venir à Imsouane",
            href: "/fr/imsouane#getting-here",
          },
        },
        {
          id: "surf",
          trigger: "SURF",
          heading: "Surf",
          tagline: "L'Academy",
          overview: {
            label: "Découvrir l'Academy",
            href: "/fr/academy",
          },
          columns: [
            {
              title: {
                label: "Academy",
                href: "/fr/academy",
              },
              links: [
                {
                  label: "The Foundation",
                  href: "/fr/the-foundation",
                  answer:
                    "Rien à acheter : les guides et le carnet de progression que votre coach utilise avec vous.",
                },
                {
                  label: "Notre méthode",
                  href: "/fr/academy#method",
                  answer:
                    "La sécurité d'abord, un coach pour quatre surfeurs, et un cycle clair, de la première évaluation au bilan final.",
                },
                {
                  label: "Surfskate et matériel",
                  href: "/fr/academy",
                  answer:
                    "La bonne planche pour votre niveau, choisie avec votre coach, et des surfskates pour travailler vos gestes à terre.",
                },
              ],
            },
            {
              title: {
                label: "Expériences surf",
                href: "/fr/surfrevive",
              },
              links: [
                {
                  label: "SurfRevive",
                  href: "/fr/surfrevive",
                  answer:
                    "Une semaine complète pour progresser à votre niveau, de Beginner à Intermediate II. Dès 590 €.",
                },
                {
                  label: "Classic Longboard",
                  href: "/fr/surfrevive#tracks",
                  answer:
                    "La même semaine, consacrée au longboard, avec 4 heures de coaching rien que pour vous. Niveau intermédiaire. Dès 690 €.",
                },
                {
                  label: "Personnaliser votre séjour",
                  href: "/fr/upgrade",
                  answer:
                    "Déjà réservé, même ailleurs ? Ajoutez des cours de surf, du yoga ou un dîner à votre séjour.",
                },
              ],
            },
            {
              title: {
                label: "Feel Light",
                href: "/fr/feel-light",
              },
              links: [
                {
                  label: "Yoga et mouvement",
                  href: "/fr/feel-light#yoga",
                  answer:
                    "Du yoga le matin et l'après-midi, pour se préparer à l'océan ou en revenir.",
                },
                {
                  label: "Mobilité et récupération",
                  href: "/fr/feel-light#recovery",
                  answer:
                    "Ce que le yoga apporte à votre surf : plus de liberté de mouvement, d'équilibre, de calme, et une meilleure récupération.",
                },
              ],
            },
          ],
          intro:
            "Apprendre avec nous, c'est la sécurité d'abord, de petits groupes et une progression claire.",
          conversion: {
            label: "SurfRevive · dès 590 €",
            href: "/fr/surfrevive",
          },
        },
        {
          id: "house",
          trigger: "HOUSE",
          heading: "House",
          tagline: "Votre maison",
          overview: {
            label: "Voir nos séjours",
            href: "/fr/original-stays",
          },
          columns: [
            {
              title: {
                label: "Séjourner",
                href: "/fr/original-stays",
              },
              links: [
                {
                  label: "Original Stays",
                  href: "/fr/original-stays",
                  answer:
                    "Séjourner à votre rythme : chambre et petit-déjeuner, tout le reste en option. Chambre double pour deux dès 50 € la nuit.",
                },
                {
                  label: "Nos chambres",
                  href: "/fr/original-stays#rooms",
                  answer:
                    "Dortoir partagé, chambre double ou quadruple : choisissez votre façon de dormir.",
                },
                {
                  label: "The Rooftop",
                  href: "/fr/original-stays#rooftop",
                  answer:
                    "La vue presque tout autour, les vagues au réveil et le coucher du soleil.",
                },
              ],
            },
            {
              title: {
                label: "Surfuel",
                href: "/fr/surfuel",
              },
              links: [
                {
                  label: "Morning Fuel",
                  href: "/fr/surfuel#morning-fuel",
                  answer: "Un petit-déjeuner généreux, chaque matin, avec chaque séjour.",
                },
                {
                  label: "Local Roots",
                  href: "/fr/surfuel#local-roots",
                  answer:
                    "La cuisine marocaine et amazighe, la pêche du matin et le rituel du thé.",
                },
                {
                  label: "Around the Table",
                  href: "/fr/surfuel#around-the-table",
                  answer:
                    "Le dîner ensemble : inclus dans la demi-pension SurfRevive, en option avec Original Stays.",
                },
              ],
            },
            {
              title: {
                label: "Soul Life",
                href: "/fr/soul-life",
              },
              links: [
                {
                  label: "Notre histoire",
                  href: "/fr/soul-life#our-story",
                  answer: "D'une maison secondaire à une maison ouverte aux voyageurs depuis 2012.",
                },
                {
                  label: "Rituels du quotidien",
                  href: "/fr/soul-life#daily-rituals",
                  answer:
                    "Le Sunset Tea tous les jours, Society Sunset le samedi. Entre les deux, le temps de ralentir.",
                },
                {
                  label: "Your Companion",
                  href: "/fr/companion",
                  answer:
                    "Des volontaires, l'équipe et le fondateur : écrivez-nous, quelqu'un vous répond.",
                },
              ],
            },
          ],
          intro:
            "Votre maison à Imsouane : chambres, petit-déjeuner et tables partagées, avec ou sans surf.",
          conversion: {
            label: "Original Stays · dès 50 € / nuit",
            href: "/fr/original-stays",
          },
        },
      ],
      mobile: {
        groups: [
          {
            heading: "Imsouane",
            tagline: "Le lieu",
            links: [
              {
                label: "L'Océan",
                href: "/fr/imsouane#the-ocean",
              },
              {
                label: "Le Village",
                href: "/fr/imsouane#the-village",
              },
              {
                label: "Les Gens d'Imsouane",
                href: "/fr/imsouane#the-people",
              },
            ],
          },
          {
            heading: "Surf",
            tagline: "L'Academy",
            links: [
              {
                label: "Academy",
                href: "/fr/academy",
              },
              {
                label: "Expériences surf",
                href: "/fr/surfrevive",
              },
              {
                label: "Feel Light",
                href: "/fr/feel-light",
              },
            ],
          },
          {
            heading: "House",
            tagline: "Votre maison",
            links: [
              {
                label: "Séjourner",
                href: "/fr/original-stays",
              },
              {
                label: "Surfuel",
                href: "/fr/surfuel",
              },
              {
                label: "Soul Life",
                href: "/fr/soul-life",
              },
            ],
          },
        ],
        offers: [
          {
            label: "Original Stays",
            note: "dès 50 € / nuit",
            href: "/fr/original-stays",
          },
          {
            label: "SurfRevive",
            note: "dès 590 €",
            href: "/fr/surfrevive",
          },
        ],
        more: [
          {
            label: "Déjà réservé ?",
            href: "/fr/upgrade",
          },
        ],
      },
    },
    inner: {
      mega: [
        {
          id: "ims",
          trigger: "IMSOUANE",
          heading: "Imsouane",
          tagline: "Le lieu",
          columns: [
            {
              links: [
                {
                  label: "Le village et la baie",
                  href: "/fr/imsouane",
                  answer:
                    "Un village de pêcheurs sur la plus longue droite d'Afrique du Nord, et la vie autour.",
                },
                {
                  label: "Venir à Imsouane",
                  href: "/fr/imsouane#getting-here",
                  answer:
                    "Par la route côtière entre Agadir et Essaouira, avec un transfert aéroport sur demande.",
                },
              ],
            },
          ],
          intro: "Le village, la baie et comment venir.",
        },
        {
          id: "surf",
          trigger: "SURF",
          heading: "Surf",
          tagline: "L'Academy",
          columns: [
            {
              links: [
                {
                  label: "Stage de 7 nuits · SurfRevive",
                  href: "/fr/surfrevive",
                  answer:
                    "Sept nuits, 12 h de surf, 4 élèves maximum par coach. Dès 590 € par personne.",
                },
                {
                  label: "Cours à la carte",
                  href: "/fr/original-stays#included",
                  answer:
                    "Pour les hôtes de la maison : ajoutez coaching surf, yoga ou dîners à votre séjour.",
                },
                {
                  label: "Notre méthode",
                  href: "/fr/academy#method",
                  answer:
                    "Comment nos coachs enseignent, de la première vague à votre propre style.",
                },
              ],
            },
          ],
          intro:
            "Un stage de sept nuits, des cours pour les hôtes de la maison et notre façon d'enseigner.",
        },
        {
          id: "house",
          trigger: "HOUSE",
          heading: "House",
          tagline: "Votre maison",
          columns: [
            {
              links: [
                {
                  label: "Chambres et dortoir",
                  href: "/fr/original-stays#rooms",
                  answer:
                    "Dortoir, chambre double ou quadruple. 2 nuits minimum, petit-déjeuner inclus.",
                },
                {
                  label: "Vie à la maison",
                  href: "/fr/soul-life",
                  answer:
                    "Notre histoire, les tables partagées, le rooftop et ceux qui font la maison.",
                },
                {
                  label: "Déjà réservé ?",
                  href: "/fr/upgrade",
                  answer: "Gardez votre chambre et ajoutez les activités souhaitées.",
                },
              ],
            },
          ],
          intro: "Les chambres, la vie à la maison et l'aide si vous avez déjà réservé.",
        },
      ],
      mobile: {
        groups: [
          {
            heading: "Imsouane",
            tagline: "Le lieu",
            links: [
              {
                label: "Le village et la baie",
                href: "/fr/imsouane",
              },
              {
                label: "Venir à Imsouane",
                href: "/fr/imsouane#getting-here",
              },
            ],
          },
          {
            heading: "Surf",
            tagline: "L'Academy",
            links: [
              {
                label: "Cours à la carte",
                href: "/fr/original-stays#included",
              },
              {
                label: "Notre méthode",
                href: "/fr/academy#method",
              },
            ],
          },
          {
            heading: "House",
            tagline: "Votre maison",
            links: [
              {
                label: "Chambres et dortoir",
                href: "/fr/original-stays#rooms",
              },
              {
                label: "Vie à la maison",
                href: "/fr/soul-life",
              },
            ],
          },
        ],
        offers: [
          {
            label: "Original Stays",
            note: "Double dès 50 € la nuit pour deux",
            href: "/fr/original-stays",
          },
          {
            label: "SurfRevive",
            note: "Dès 590 € par personne en dortoir",
            href: "/fr/surfrevive",
          },
        ],
        more: [
          {
            label: "Accueil",
            href: "/fr",
          },
          {
            label: "Déjà réservé ?",
            href: "/fr/upgrade",
          },
        ],
      },
    },
  },
};
