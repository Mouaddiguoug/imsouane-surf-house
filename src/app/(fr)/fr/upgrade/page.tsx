import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, PhotoCard } from "@/components/sections/Cards";
import { Faq } from "@/components/sections/Faq";
import { ClosingHero, PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Figures, Steps } from "@/components/sections/lists";
import { BookButton } from "@/components/ui/BookButton";
import { Button } from "@/components/ui/links";
import { Body, Kicker, Lead, Note, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Personnaliser votre séjour — Imsouane Surf House",
  description:
    "Déjà réservé chez nous ou sur une autre plateforme ? Gardez votre réservation et ajoutez coaching surf, yoga, dîners Surfuel ou transfert aéroport.",
};

export default function UpgradePage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/up-hero.webp",
          alt: "Des planches prêtes à la maison",
          mobileSrc: "/img/up-hero-m.webp",
          ratio: 1.561,
          mobileRatio: 0.9375,
        }}
        eyebrow="Déjà réservé ?"
        title={
          <>
            Personnalisez
            <br />
            <i>votre séjour.</i>
          </>
        }
        lead="Pour les hôtes séjournant à Imsouane Surf House, quel que soit leur canal de réservation."
      >
        <Button
          href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27ai%20d%C3%A9j%C3%A0%20une%20r%C3%A9servation%20et%20je%20souhaite%20ajouter%20des%20exp%C3%A9riences%20%C3%A0%20mon%20s%C3%A9jour."
          data-portal-fallback
        >
          Personnaliser mon séjour
        </Button>
      </PageHero>
      <Separator />
      <Section labelledBy="h-p" flush>
        <SectionHeading
          kick="Le principe"
          title={
            <>
              Votre réservation reste
              <br />
              exactement la même.
            </>
          }
          titleId="h-p"
        >
          <Lead>
            Ce service est réservé aux hôtes qui séjournent à Imsouane Surf House, qu'ils aient
            réservé chez nous ou sur une autre plateforme. Gardez votre réservation, ajoutez les
            expériences de votre choix et ne payez que les extras.
          </Lead>
        </SectionHeading>
        <Figures
          inset
          columns={3}
          items={[
            { value: "Tout", text: "canal — chez nous ou sur une autre plateforme" },
            { value: "0", text: "changement sur votre réservation" },
            { value: "Seuls", text: "les extras que vous ajoutez" },
          ]}
        />
      </Section>
      <Separator />
      <Section labelledBy="h-c" flush>
        <SectionHeading
          kick="Ce que vous pouvez ajouter"
          title="Quatre façons d'enrichir votre séjour"
          titleId="h-c"
        />
        <CardGrid columns={4}>
          <PhotoCard
            image={{
              src: "/img/ocean.webp",
              alt: "Un coach guide une débutante souriante dans l'eau",
            }}
            title="Surf Academy"
          >
            Coaching en groupe avec un coach pour quatre surfeurs au maximum, coaching privé,
            surfskate, location de planche et de combinaison.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/up-yoga.webp", alt: "Yoga sur le toit-terrasse" }}
            title="Feel Light"
          >
            Des cours de yoga à la maison : mobilité, équilibre, respiration et récupération.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/up-food.webp", alt: "Un tajine partagé à table" }}
            title="Surfuel"
          >
            Des dîners à la table partagée, faits maison avec des produits locaux et de saison.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/up-arrive.webp", alt: "La porte ouverte de la maison" }}
            title="Getting Here"
          >
            Des transferts aéroport, organisés avec un chauffeur de confiance et réglés directement
            au chauffeur.
          </PhotoCard>
        </CardGrid>
        <Note centered>
          Les expériences disponibles à vos dates, et leurs prix, sont confirmés avec vous avant
          tout ajout. Le service du soir est prévu à partir du 15 janvier 2027, sous réserve de
          confirmation.
        </Note>
      </Section>
      <Separator />
      <Section labelledBy="h-s" flush>
        <SectionHeading kick="Comment ça marche" title="Quatre étapes simples" titleId="h-s" />
        <Steps
          items={[
            {
              number: "1",
              title: "Dites-nous",
              text: "Où et quand vous avez réservé, et à quel nom.",
            },
            {
              number: "2",
              title: "Choisissez",
              text: "Les expériences souhaitées, parmi celles disponibles à vos dates.",
            },
            {
              number: "3",
              title: "Confirmez",
              text: "Nous confirmons la disponibilité et le prix avec vous avant tout ajout.",
            },
            {
              number: "4",
              title: "Profitez",
              text: "Vos extras sont prêts à votre arrivée — votre réservation reste inchangée.",
            },
          ]}
        />
      </Section>
      <Separator />
      <Section labelledBy="h-v" flush>
        <div className="two">
          <div>
            <Kicker>Votre parcours personnalisé</Kicker>
            <h2 className="h2 rv" id="h-v">
              Bientôt, votre espace
              <br />
              pour personnaliser votre séjour
            </h2>
            <Body>
              Notre Customer Portal vous permettra de retrouver votre réservation, de voir les
              expériences disponibles à vos dates et de les confirmer en ligne. En attendant son
              ouverture, la maison prépare votre séjour avec vous, personnellement, sur WhatsApp.
            </Body>
            <div className="acts rv" style={{ justifyContent: "flex-start" }}>
              <Button
                href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27ai%20d%C3%A9j%C3%A0%20une%20r%C3%A9servation%20et%20je%20souhaite%20ajouter%20des%20exp%C3%A9riences%20%C3%A0%20mon%20s%C3%A9jour."
                arrow
                data-portal-fallback
              >
                Personnaliser mon séjour
              </Button>
            </div>
          </div>
          <div className="panel rv" data-portal-placeholder>
            <p className="chip">Customer Portal en préparation</p>
            <ul>
              <li>
                <b>Votre réservation</b>
                <span>dates et chambre</span>
              </li>
              <li>
                <b>Expériences à vos dates</b>
                <span>Surf Academy, Feel Light, Surfuel, Getting Here</span>
              </li>
              <li>
                <b>Votre sélection</b>
                <span>ce que vous ajoutez, et son prix</span>
              </li>
              <li>
                <b>Confirmation</b>
                <span>avant tout paiement</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>
      <Separator />
      <Faq
        kick="Bon à savoir"
        title="Avant de venir"
        items={[
          {
            question: "Qui peut personnaliser son séjour ?",
            answer:
              "Les hôtes qui séjournent à Imsouane Surf House, quel que soit leur canal de réservation : notre site ou une autre plateforme.",
          },
          {
            question: "Est-ce que cela modifie ma réservation ?",
            answer:
              "Non. Votre réservation reste exactement la même. Vous ajoutez seulement des extras.",
          },
          {
            question: "Que puis-je ajouter ?",
            answer:
              "Coaching et location avec la Surf Academy, yoga Feel Light, dîners Surfuel et transferts aéroport — selon les disponibilités à vos dates.",
          },
          {
            question: "Quand connaîtrai-je le prix ?",
            answer:
              "Avant tout ajout. Nous confirmons d'abord avec vous la disponibilité et le prix de chaque extra.",
          },
          {
            question: "Le transfert aéroport se règle-t-il à la maison ?",
            answer: "Non. C'est une option réglée directement au chauffeur.",
          },
        ]}
      />
      <Separator />
      <ClosingHero
        image={{
          src: "/img/bay.webp",
          alt: "Vue aérienne de la baie d'Imsouane et de ses vagues",
          mobileSrc: "/img/bay-m.webp",
          ratio: 1.4971,
          mobileRatio: 0.8977,
        }}
        eyebrow="Déjà réservé ?"
        title={
          <>
            Personnalisez
            <br />
            votre séjour
          </>
        }
        lead="Parlez-nous de votre réservation. La maison vous répond sur WhatsApp."
      >
        <Button
          href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27ai%20d%C3%A9j%C3%A0%20une%20r%C3%A9servation%20et%20je%20souhaite%20ajouter%20des%20exp%C3%A9riences%20%C3%A0%20mon%20s%C3%A9jour."
          data-portal-fallback
        >
          Personnaliser mon séjour
        </Button>
        <BookButton variant="text">Pas encore réservé ? Réserver</BookButton>
      </ClosingHero>
      <MobileBookBar href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27ai%20d%C3%A9j%C3%A0%20une%20r%C3%A9servation%20et%20je%20souhaite%20ajouter%20des%20exp%C3%A9riences%20%C3%A0%20mon%20s%C3%A9jour.">
        Personnaliser mon séjour
      </MobileBookBar>
    </>
  );
}
