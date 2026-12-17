import type { Metadata } from "next";
import { Block } from "@/components/detail/Block";
import { Disclosure } from "@/components/detail/Disclosure";
import { RoomCard } from "@/components/detail/RoomCard";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { Quote } from "@/components/sections/Quotes";
import { Section } from "@/components/sections/Section";
import { BreakfastSketch } from "@/components/sketches";
import { Photo } from "@/components/ui/Photo";
import { SmartLink } from "@/components/ui/SmartLink";
import { Button, InlineLink } from "@/components/ui/links";

export const metadata: Metadata = {
  title: "Original Stays — Votre séjour. Votre rythme. — Imsouane Surf House",
  description:
    "Séjours flexibles à Imsouane Surf House : votre chambre, vos dates, petit-déjeuner inclus. Chambre double privée pour deux à partir de 50 € la nuit, 2 nuits minimum.",
};

export default function OriginalStaysPage() {
  return (
    <>
      <div className="hb v2">
        <PageHero
          image={{
            src: "/img/rf-wide.webp",
            alt: "Le rooftop au-dessus de la baie à l'aube, deux hôtes sur des tapis de yoga",
            position: "50% 60%",
            ratio: 1.7787,
            mobileRatio: 1.7787,
          }}
          eyebrow="Original Stays"
          title="Quelques nuits à Imsouane, avec ou sans surf."
          facts="Vos dates selon disponibilité · 2 nuits minimum · Petit-déjeuner inclus"
          price="Chambre double dès 50 € la nuit pour deux"
        >
          <Button
            href="https://imsouane-surf-house.bookinglayer.com/fr/product/custom-surf-stay-semi-flexible"
            arrow
          >
            Voir les disponibilités
          </Button>
          <a className="sec" href="#rooms">
            Voir les chambres
          </a>
        </PageHero>
        <Block id="rooms" kick="Les chambres" title="Choisissez votre chambre." titleId="h-r">
          <div className="rooms">
            <RoomCard
              image={{ src: "/img/os-dorm.webp", alt: "Dortoir partagé, lits superposés en bois" }}
              title="Dortoir partagé"
              text="Un lit dans une chambre partagée. La façon la plus simple de séjourner à la maison."
            />
            <RoomCard
              image={{
                src: "/img/os-double.webp",
                alt: "Chambre double lumineuse ouverte sur un balcon",
              }}
              title="Chambre double"
              text="Une chambre privée pour deux. Dès 50 € la nuit pour deux."
              credit="Fresque de Camille Solignac"
            />
            <RoomCard
              capacity={{ number: "4", label: "Jusqu'à quatre personnes" }}
              title="Chambre quadruple"
              text="Pour des amis ou une famille qui voyagent ensemble."
            />
          </div>
          <Disclosure summary="Bon à savoir sur les chambres">
            <p>
              Le type de chambre se choisit pendant la réservation. Les disponibilités et les prix
              s'affichent en direct au moment de réserver.
            </p>
          </Disclosure>
          <div className="acts2">
            <Button
              href="https://imsouane-surf-house.bookinglayer.com/fr/product/custom-surf-stay-semi-flexible"
              arrow
            >
              Voir les disponibilités
            </Button>
          </div>
        </Block>
        <Section id="rooftop" className="mo" labelledBy="h-rf">
          <div className="split">
            <Photo
              src="/img/rf-friends.webp"
              alt="Quatre amis accoudés au mur du rooftop, souriants, la falaise et l'océan derrière eux"
              className="phv"
              style={{ aspectRatio: "1180/1020", maxWidth: 520 }}
            />
            <div className="txt rv">
              <p className="k2">Votre journée</p>
              <h2 id="h-rf">Votre journée vous appartient.</h2>
              <p>
                Le matin, un café face aux vagues. Ensuite, vous choisissez : la plage, le village,
                un livre sur le rooftop, le thé au coucher du soleil.
              </p>
            </div>
          </div>
        </Section>
        <Block
          id="included"
          kick="Inclus ou à ajouter"
          title="Le petit-déjeuner est compris. Le reste, à votre rythme."
          titleId="h-inc"
        >
          <div className="rv" style={{ maxWidth: 200, margin: "22px auto 0" }}>
            <BreakfastSketch />
          </div>
          <div className="cols2">
            <div className="rv">
              <h3>Inclus</h3>
              <ul>
                <li>Votre chambre, dans la catégorie choisie</li>
                <li>Le petit-déjeuner à la maison chaque matin</li>
                <li>Le Sunset Tea</li>
                <li>L'aide de l'équipe pour organiser vos journées</li>
              </ul>
            </div>
            <div className="rv">
              <h3>À ajouter, selon disponibilité</h3>
              <ul>
                <li>Le dîner Surfuel à la table partagée</li>
                <li>
                  Les cours de surf avec l'Imsouane Surf Academy, un coach pour quatre surfeurs au
                  maximum
                </li>
                <li>Le coaching privé</li>
                <li>Le yoga Feel Light</li>
                <li>La location de matériel de surf et de surfskate</li>
                <li>Le transfert aéroport, réglé directement au chauffeur</li>
              </ul>
            </div>
          </div>
          <p className="note2 rv">
            Cours et locations sont réservés aux hôtes de la maison. Le service du soir est prévu à
            partir du 15 janvier 2027, sous réserve de confirmation.
          </p>
          <p className="note2 rv">
            Déjà réservé, chez nous ou sur une autre plateforme ?{" "}
            <SmartLink href="/fr/upgrade">Ajouter des activités →</SmartLink>
          </p>
        </Block>
        <Section className="mo" label="Matéa · Booking.com">
          <Quote by="Matéa · Booking.com" className="quote rv">
            « Chambre avec salle de bain privée agréable. »
          </Quote>
        </Section>
        <div className="faqw">
          <Faq
            kick="Bon à savoir"
            title="Avant de réserver"
            items={[
              {
                question: "Combien de nuits au minimum ?",
                answer: "Deux nuits. Vous choisissez ensuite vos dates selon les disponibilités.",
              },
              {
                question: "Les repas sont-ils compris ?",
                answer:
                  "Le petit-déjeuner, oui, chaque matin. Le dîner Surfuel est en option et se règle à part ; le service du soir est prévu à partir du 15 janvier 2027, sous réserve de confirmation.",
              },
              {
                question: "Puis-je séjourner sans surfer ?",
                answer:
                  "Oui. Avec Original Stays, les cours de surf et les activités sont en option.",
              },
            ]}
          />
        </div>
        <section className="endc" id="end" aria-labelledby="h-end">
          <h2 id="h-end">Vos dates, votre chambre.</h2>
          <p className="pri">Chambre double dès 50 € la nuit pour deux</p>
          <div className="acts2">
            <Button
              href="https://imsouane-surf-house.bookinglayer.com/fr/product/custom-surf-stay-semi-flexible"
              arrow
            >
              Voir les disponibilités
            </Button>
          </div>
          <p className="small" style={{ marginTop: 22 }}>
            Envie d'une semaine encadrée ?{" "}
            <InlineLink href="/fr/surfrevive">Découvrir SurfRevive →</InlineLink>
          </p>
        </section>
      </div>
      <MobileBookBar
        href="https://imsouane-surf-house.bookinglayer.com/fr/product/custom-surf-stay-semi-flexible"
        note="Chambre double dès 50 € la nuit pour deux"
      >
        Voir les disponibilités
      </MobileBookBar>
    </>
  );
}
