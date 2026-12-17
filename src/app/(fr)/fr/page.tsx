import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { LandCards } from "@/components/home/LandCards";
import { StayOffer } from "@/components/home/StayOffer";
import { WeekTrack } from "@/components/home/WeekTrack";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { Faq } from "@/components/sections/Faq";
import { Quote, QuoteGrid } from "@/components/sections/Quotes";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Figures } from "@/components/sections/lists";
import { Photo } from "@/components/ui/Photo";
import { SmartLink } from "@/components/ui/SmartLink";
import { Button, TextLink } from "@/components/ui/links";
import { Kicker, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Imsouane Surf House — Une maison façonnée par l'océan (proposition B++)",
  description:
    "Une surf house sur la baie d'Imsouane, au Maroc, depuis 2012 : SurfRevive, notre programme de sept nuits avec l'Imsouane Surf Academy, et Original Stays, des chambres flexibles avec petit-déjeuner.",
};

export default function HomePage() {
  return (
    <>
      <div className="hb">
        <HomeHero
          image={{
            src: "/img/hero-p04.webp",
            alt: "La baie d'Imsouane",
            mobileSrc: "/img/hero-p04-m.webp",
          }}
          title={
            <>
              Une maison façonnée
              <br />
              <i>par l'océan.</i>
            </>
          }
          tagline={"Surf & Soul · Imsouane, Maroc · Depuis 2012"}
        >
          <Button href="#choose">Choisir mon séjour</Button>
        </HomeHero>
        <section className="sect" id="choose" data-mb-start aria-labelledby="h-ch">
          <div className="mx c">
            <p className="kick">Deux façons de séjourner</p>
            <h2 className="h2" id="h-ch">
              Choisissez votre séjour.
            </h2>
          </div>
          <div className="hb-two">
            <StayOffer
              id="os"
              name="Original Stays"
              tag="Chambres et dortoir"
              summary="2 nuits min. · Petit-déjeuner inclus · Surf en option"
              price="Double dès 50 € la nuit pour deux"
              points={[
                "Vos dates, votre rythme",
                "Dortoir, chambre double ou quadruple",
                "Surf, yoga et dîner en option",
              ]}
              action={{
                label: "Voir les disponibilités",
                href: "https://imsouane-surf-house.bookinglayer.com/fr/product/custom-surf-stay-semi-flexible",
              }}
              more={{ label: "Voir les chambres", href: "/fr/original-stays#rooms" }}
            />
            <StayOffer
              id="sr"
              name="SurfRevive"
              tag="Sept nuits avec l'Academy"
              summary="7 nuits · 12 h de surf · Demi-pension"
              price="Dès 590 € par personne · 7 nuits en dortoir"
              extra="Classic Longboard · Intermédiaires · +100 €/pers."
              points={[
                "Arrivée samedi ou dimanche",
                "Débutants et intermédiaires",
                "4 élèves maximum par coach",
                "Coaching : 6 séances collectives de 2 h, ou 4 collectives et 2 individuelles avec Classic Longboard",
              ]}
              action={{
                label: "Réserver ma place",
                href: "https://imsouane-surf-house.bookinglayer.com/fr/product/the-foundation-surf-roots-and-reset",
              }}
              more={{ label: "Voir le stage", href: "/fr/surfrevive" }}
            >
              <span className="lbt">Classic Longboard · Intermédiaires · +100 €/pers. · </span>
              <SmartLink href="/fr/surfrevive#tracks">Comparer les parcours →</SmartLink>
            </StayOffer>
          </div>
          <p className="hb-booked">
            <SmartLink className="svc" href="/fr/upgrade">
              Déjà réservé ? Ajouter des activités
            </SmartLink>
          </p>
        </section>
        <Separator />
        <Section id="academy" className="ac" labelledBy="h-ac" flush>
          <Photo
            src="/img/academy.webp"
            alt="Des élèves observent les vagues avec leur coach depuis la dune au-dessus de la baie"
            mobileSrc="/img/academy-m.webp"
            position="50% 50%"
            className="big"
          />
          <div className="head mx c">
            <Kicker>Imsouane Surf Academy</Kicker>
            <h2 className="h2 rv" id="h-ac">
              <SmartLink href="/fr/academy">
                Apprendre l'océan.
                <br />
                Comprendre la vague.
                <br />
                Trouver son flow.
              </SmartLink>
            </h2>
          </div>
          <Figures
            items={[
              { value: "1:4", text: "Un coach pour quatre surfeurs, jamais plus" },
              { value: "3", text: "Niveaux, de la première vague au style fluide" },
              { value: "5", text: "Conditions vérifiées avant chaque séance" },
              { value: "3", text: "Environnements d'entraînement : océan, Surf Lab, surfskate" },
            ]}
          />
          <LandCards
            items={[
              {
                image: {
                  src: "/img/ocean.webp",
                  alt: "Un coach guide une débutante souriante dans l'eau",
                },
                title: "Ocean Training",
                text: "Des séances encadrées dans l'eau, au bon spot pour votre niveau.",
              },
              {
                image: {
                  src: "/img/surflab.webp",
                  alt: "Des débutants travaillent leur take-off sur la plage avec un coach",
                },
                title: "Surf Lab",
                text: "La technique à terre : posture, timing et lecture des vagues.",
              },
              {
                image: {
                  src: "/img/surfskate.webp",
                  alt: "Une élève ride un surfskate avec ses protections",
                },
                title: "Surfskate",
                text: "Équilibre et fluidité, répétés jusqu'à devenir naturels.",
              },
            ]}
          />
          <p className="c" style={{ marginTop: 44 }}>
            <TextLink href="/fr/academy#method">Notre méthode&nbsp;→</TextLink>
          </p>
        </Section>
        <Separator />
        <WeekTrack
          kick="Le rythme de la maison"
          title="Une semaine à la maison"
          labels={{
            track: "Une semaine à la maison — faites glisser pour voir la suite",
            previous: "Moment précédent de la semaine",
            next: "Moment suivant de la semaine",
          }}
          moments={[
            {
              image: {
                src: "/img/tea.webp",
                alt: "Deux générations partagent le thé à la menthe dans le jardin",
              },
              day: "Chaque jour",
              title: "Sunset Tea",
              text: "Le thé à la menthe quand la lumière devient dorée.",
            },
            {
              image: {
                src: "/img/harbour.webp",
                alt: "Des barques de pêche bleues dans le port d'Imsouane",
              },
              day: "Mercredi",
              title: "From the Harbour to the Table",
              text: "La pêche du matin, choisie avec le chef.",
            },
            {
              image: { src: "/img/couscous.webp", alt: "Un couscous traditionnel aux légumes" },
              day: "Vendredi",
              title: "Couscous Night",
              text: "Un grand plat au milieu de la table.",
            },
            {
              image: {
                src: "/img/sunset.webp",
                alt: "Des amis sourient au coucher du soleil face à l'océan",
              },
              day: "Samedi",
              title: "Society Sunset",
              text: "Un peu de musique sur le rooftop, des amis et les dernières lueurs sur la baie.",
            },
          ]}
        />
        <Separator />
        <Section id="life" labelledBy="h-lf" flush>
          <div className="mx c">
            <h2 className="kick rv" id="h-lf">
              La vie à la maison
            </h2>
          </div>
          <div className="hb-life" style={{ marginTop: 28 }}>
            <Photo
              src="/img/sl-society.webp"
              alt="Des amis partagent un moment sur le rooftop au coucher du soleil"
            />
            <Photo src="/img/imsouane.webp" alt="La falaise et la baie d'Imsouane" className="t" />
          </div>
          <div className="hb-q rv">
            <p className="q">
              La maison nous rassemble.
              <br />
              <i>L'océan nous apprend.</i>
            </p>
            <p className="by">Taoufik Aboutaleb, fondateur</p>
            <div className="acts">
              <TextLink href="/fr/soul-life">La vie à la maison →</TextLink>
              <TextLink href="/fr/imsouane">Le village et la baie →</TextLink>
            </div>
          </div>
        </Section>
        <Separator />
        <Section labelledBy="h-tr" flush>
          <div className="mx c">
            <h2 className="kick rv" id="h-tr">
              Pourquoi nos hôtes reviennent
            </h2>
          </div>
          <QuoteGrid layout="reviews">
            <Quote by="Katline T. · Google">
              « L'équipe est très attentionnée, toujours disponible et aux petits soins. »
            </Quote>
            <Quote by="Emilie · Booking.com">
              « Nos enfants s'y sont sentis comme à la maison. »
            </Quote>
          </QuoteGrid>
          <p className="hb-score rv">
            Superhost Airbnb · 4,6 / 5 de moyenne sur plus de 500 avis · Airbnb, décembre 2026
          </p>
        </Section>
        <Separator />
        <Faq
          kick="Bon à savoir"
          title="Avant de venir"
          items={[
            {
              question: "Les repas sont-ils compris ?",
              answer:
                "Le petit-déjeuner est toujours inclus. SurfRevive comprend aussi le dîner (demi-pension) ; avec Original Stays, le dîner est en option. Le service du soir est prévu à partir du 15 janvier 2027, sous réserve de préparation.",
            },
            {
              question: "Quand arriver, et comment venir ?",
              answer: (
                <>
                  SurfRevive : arrivée le samedi ou le dimanche, pour 7 nuits. Original Stays : vos
                  dates, 2 nuits minimum. Un transfert aéroport est proposé en option, à régler
                  directement au chauffeur.{" "}
                  <SmartLink href="/fr/imsouane#getting-here">Venir à Imsouane</SmartLink>
                </>
              ),
            },
            {
              question: "Comment vérifier les disponibilités et réserver ?",
              answer:
                "Avec « Réserver », dans le menu ou, sur téléphone, en bas de l'écran : les prix et les disponibilités s'affichent en direct sur notre page de réservation.",
            },
          ]}
        />
        <Section id="book" labelledBy="h-rc" style={{ paddingTop: 24 }}>
          <SectionHeading
            title="Quand vous voulez."
            titleId="h-rc"
            titleStyle={{ fontSize: "clamp(30px,3.2vw,44px)" }}
          />
          <div className="hb-recap rv">
            <SmartLink href="https://imsouane-surf-house.bookinglayer.com/fr/product/custom-surf-stay-semi-flexible">
              <b>Original Stays</b>
              <span>Voir les disponibilités →</span>
            </SmartLink>
            <SmartLink href="https://imsouane-surf-house.bookinglayer.com/fr/product/the-foundation-surf-roots-and-reset">
              <b>SurfRevive</b>
              <span>Réserver ma place →</span>
            </SmartLink>
          </div>
          <p className="c rv" style={{ marginTop: 14, fontSize: 15 }}>
            Une autre question ? La maison vous répond.{" "}
            <TextLink href="https://wa.me/212688144646">Écrire à la maison (WhatsApp)</TextLink>
          </p>
        </Section>
      </div>
      <MobileBookBar>Réserver</MobileBookBar>
    </>
  );
}
