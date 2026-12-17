import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { ChapterNav, ChapterTitle } from "@/components/sections/Chapters";
import { ClosingNote, PageHero } from "@/components/sections/PageHero";
import {
  ArchiveDate,
  ArchivePhoto,
  ArchiveRow,
  PhotoArchive,
} from "@/components/sections/PhotoArchive";
import { PhotoText } from "@/components/sections/PhotoText";
import { Quote, QuoteGrid } from "@/components/sections/Quotes";
import { Section } from "@/components/sections/Section";
import { SectionHeading, SubHeading } from "@/components/sections/SectionHeading";
import { BookButton } from "@/components/ui/BookButton";
import { Photo } from "@/components/ui/Photo";
import { Button, TextLink } from "@/components/ui/links";
import { Body, CenteredAction, Lead, Separator, StatusNote } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Surf Pioneers · Notre histoire du surf · Imsouane Surf House",
  description:
    "Notre histoire du surf : les débuts du surf à Imsouane, le parcours d'un fondateur, et ce que nous transmettons.",
};

export default function SurfPioneersPage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/gl-hero.webp",
          alt: "Un longboarder sur une longue ligne de la baie d'Imsouane aujourd'hui",
          mobileSrc: "/img/gl-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9404,
        }}
        eyebrow="Imsouane · Les Gens d'Imsouane · Les pionniers du surf"
        title="Notre histoire du surf"
        lead="The wave brings us here. The place makes us want to stay."
        low
      >
        <Button href="#early-days">Lire l'histoire</Button>
      </PageHero>
      <Separator />
      <Section labelledBy="h-pi" flush>
        <SectionHeading
          kick="Les pionniers du surf"
          title="Trois chapitres, une histoire."
          titleId="h-pi"
        >
          <Lead>
            L'histoire du surf à Imsouane appartient d'abord à ceux qui l'ont vécue. Nous la
            racontons en trois chapitres : les premiers jours, le parcours d'un fondateur, et ce que
            nous transmettons.
          </Lead>
        </SectionHeading>
        <ChapterNav
          label="Chapitres"
          chapters={[
            {
              href: "#early-days",
              number: "01",
              title: "Les premiers jours",
              text: "Les premiers surfeurs d'Imsouane.",
            },
            {
              href: "#founders-journey",
              number: "02",
              title: "Le parcours du fondateur",
              text: "Le chemin de Taoufik jusqu'à la maison.",
            },
            {
              href: "#passing-it-on",
              number: "03",
              title: "Transmettre",
              text: "Ce que nous transmettons aux nouvelles générations.",
            },
          ]}
        />
      </Section>
      <Separator />
      <ChapterTitle
        id="early-days"
        number="Chapitre 01"
        title="Les premiers jours"
        text="Racontés par ceux qui les ont vécus."
      />
      <Section label="Les premiers jours" style={{ paddingTop: 24 }}>
        <div className="mx c">
          <Lead>
            Les premiers surfeurs d'Imsouane, pionniers locaux et voyageurs, ont écrit le début de
            cette histoire.
          </Lead>
          <Lead>
            Ce chapitre leur appartient. Nous le rassemblons avec eux, à travers leurs mots, leurs
            souvenirs et leurs photographies, pour qu'il soit raconté par ceux qui l'ont vécu,
            jamais à leur place.
          </Lead>
        </div>
        <SubHeading kick="Nos archives" title="Les premiers albums." spacing={64} />
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="full">
            <ArchivePhoto
              src="/img/ar-wave.webp"
              alt="Une droite déroule dans la baie, les barques de pêche derrière"
            />
          </ArchiveRow>
          <ArchiveRow layout="landscapes">
            <ArchivePhoto
              src="/img/ar-crew.webp"
              alt="Des amis surfeurs sur une terrasse au-dessus de la baie"
            />
            <ArchivePhoto src="/img/ar-car.webp" alt="Une vieille voiture dans la rue du village" />
          </ArchiveRow>
          <ArchiveRow layout="wide-left">
            <ArchivePhoto
              src="/img/ar-harbour.webp"
              alt="Les barques bleues du port, vues d'en haut"
            />
            <ArchivePhoto
              src="/img/ar-trip.webp"
              alt="Des amies en surf trip, pas loin d'Imsouane"
            />
          </ArchiveRow>
          <ArchiveRow layout="full">
            <ArchivePhoto src="/img/ar-lighthouse.webp" alt="Le phare au-dessus de la pointe" />
          </ArchiveRow>
        </PhotoArchive>
        <StatusNote spacing={56}>
          Chapitre en cours. Si vous avez surfé ici dans les premiers temps, ou si vous avez des
          photos et des souvenirs à partager, écrivez-nous.
        </StatusNote>
        <CenteredAction spacing={26}>
          <Button
            href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27ai%20des%20souvenirs%20du%20surf%20%C3%A0%20Imsouane%20dans%20les%20premiers%20temps."
            variant="outline"
            arrow
          >
            Partager un souvenir
          </Button>
        </CenteredAction>
      </Section>
      <Separator />
      <ChapterTitle
        id="founders-journey"
        number="Chapitre 02"
        title="Le parcours du fondateur"
        text="Surfeur d'abord."
      />
      <Section labelledBy="h-fj" flush>
        <PhotoText
          image={{
            src: "/img/sp-founder.webp",
            alt: "Taoufik en combinaison, souriant au bord de l'océan, une planche de surf à côté de lui",
          }}
          kick="Taoufik Aboutaleb"
          title="De la baie de son enfance à sa propre maison."
          titleId="h-fj"
        >
          <Body>
            Enfant, Taoufik a découvert les bonheurs d'Imsouane. Des années plus tard, après une
            carrière d'ingénieur, il a choisi de vivre sa passion au bord de l'océan.
          </Body>
        </PhotoText>
      </Section>
      <Section label="Taoufik Aboutaleb" flush>
        <Quote by="Taoufik Aboutaleb, fondateur" className="fquote rv">
          “Certains bonheurs d’enfance ne s’effacent jamais. Imsouane m’a offert les miens. En
          bâtissant cette maison, j’ai voulu partager ce que ce village avait éveillé en moi et
          retrouver, dans les sourires de ceux que j’accueille, un peu de la joie de mes premières
          années.”
        </Quote>
        <QuoteGrid layout="pair">
          <Quote by="Taoufik, lors d'une interview · traduit de l'anglais">
            “J'aime ce que je fais, et je fais ce que j'aime.”
          </Quote>
          <Quote by="Taoufik, lors d'une interview · traduit de l'anglais">
            “C'est une part de moi que je partage.”
          </Quote>
        </QuoteGrid>
        <SubHeading
          kick="Construire la maison"
          title="Des premières pierres aux premiers hôtes."
          spacing={88}
        />
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="date-right">
            <ArchivePhoto
              src="/img/hs-found.webp"
              alt="Les fondations, au début des travaux"
              caption={false}
            />
            <ArchiveDate year="Avant 2012">Les fondations, au début des travaux</ArchiveDate>
          </ArchiveRow>
          <ArchiveRow layout="date-left">
            <ArchiveDate year="2012">
              La soirée d'inauguration, le premier soir où nous avons accueilli des hôtes
            </ArchiveDate>
            <ArchivePhoto
              src="/img/hs-open.webp"
              alt="La soirée d'inauguration, le premier soir où nous avons accueilli des hôtes"
              caption={false}
            />
          </ArchiveRow>
          <ArchiveRow layout="wide-right">
            <ArchivePhoto src="/img/hs-2013.webp" alt="La maison depuis la rue" year="2013" />
            <ArchivePhoto src="/img/hs-entry.webp" alt="L'entrée et son premier rack à planches" />
          </ArchiveRow>
          <ArchiveRow layout="landscapes">
            <ArchivePhoto
              src="/img/hs-breakfast.webp"
              alt="Le tout premier petit-déjeuner, un prototype avant de le servir aux hôtes"
            />
            <ArchivePhoto
              src="/img/hs-roof.webp"
              alt="Le rooftop, avant la rénovation"
              year="Avant 2018"
            />
          </ArchiveRow>
          <ArchiveRow layout="portraits">
            <ArchivePhoto
              src="/img/wk-wall.webp"
              alt="L'ancien agencement tombe, avec un au revoir sur le mur"
              year="2018"
            />
            <ArchivePhoto
              src="/img/wk-ladder.webp"
              alt="Les travaux commencent en démontant l'ancienne maison"
              year="2018"
            />
          </ArchiveRow>
        </PhotoArchive>
        <p
          className="c rv"
          style={{ marginTop: 32, fontFamily: "var(--serif)", fontSize: 22, color: "var(--deep)" }}
        >
          Le rooftop est toujours l'endroit où la journée commence.{" "}
          <TextLink
            href="/fr/original-stays#rooftop"
            style={{ fontFamily: "var(--sans,inherit)", fontSize: 13, marginLeft: 10 }}
          >
            Voir le rooftop aujourd'hui →
          </TextLink>
        </p>
        <SubHeading kick="L'album de Taoufik" spacing={96} />
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="full">
            <ArchivePhoto
              src="/img/tf-carry.webp"
              alt="Taoufik traverse le village, une planche sous le bras"
            />
          </ArchiveRow>
          <ArchiveRow layout="portraits">
            <ArchivePhoto
              src="/img/tf-long.webp"
              alt="Taoufik et son longboard sur la route du village"
            />
            <ArchivePhoto
              src="/img/tf-shack.webp"
              alt="Taoufik en combinaison, devant une cabane de surf"
            />
          </ArchiveRow>
          <ArchiveRow layout="wide-left">
            <ArchivePhoto
              src="/img/tf-barrel.webp"
              alt="Taoufik au cœur d'une vague, sous le premier logo de la maison"
            />
            <ArchivePhoto src="/img/ar-pov.webp" alt="La vue de Taoufik depuis sa planche" />
          </ArchiveRow>
          <ArchiveRow layout="full">
            <ArchivePhoto
              src="/img/tf-evening.webp"
              alt="Taoufik sur une vague, dans la lumière du soir"
            />
          </ArchiveRow>
          <ArchiveRow layout="trio">
            <ArchivePhoto src="/img/tf-wave.webp" alt="Taoufik sur une longue droite" />
            <ArchivePhoto
              src="/img/tf-bikes.webp"
              alt="Taoufik et des amis, prêts pour une sortie à moto"
            />
            <ArchivePhoto src="/img/tf-friends.webp" alt="Taoufik entouré d'amis" />
          </ArchiveRow>
        </PhotoArchive>
        <p
          className="c rv"
          style={{ marginTop: 32, fontFamily: "var(--serif)", fontSize: 22, color: "var(--deep)" }}
        >
          La baie n'a pas changé. Venez ramer avec nous.{" "}
          <TextLink
            href="/fr/academy"
            style={{ fontFamily: "var(--sans,inherit)", fontSize: 13, marginLeft: 10 }}
          >
            Surfer avec l'Academy →
          </TextLink>
        </p>
      </Section>
      <Section labelledBy="h-lg" flush>
        <PhotoText
          image={{
            src: "/img/hs-logo.webp",
            alt: "Le premier logo d'Imsouane Surf House sur une vague verte, avec la phrase « Une vague parfaite pour votre initiation »",
          }}
          kick="Notre premier logo"
          title="Une planche dans un kaléidoscope."
          titleId="h-lg"
          reverse
        >
          <Body>
            Un jour, Taoufik a regardé une planche de surf à travers un kaléidoscope, le petit jouet
            à lentille. La planche s'est multipliée et a formé des fleurs, encore et encore.
          </Body>
          <Body>
            Il a pris l'une de ces fleurs et l'a coupée en deux. Cette demi-fleur est devenue le
            premier logo de la maison.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <ChapterTitle
        id="passing-it-on"
        number="Chapitre 03"
        title="Transmettre"
        text="Le lien entre notre passé et notre avenir."
      />
      <Section label="Transmettre" style={{ paddingTop: 24 }}>
        <div className="mx c">
          <Lead>
            Ce qui était une passion personnelle est devenu une histoire partagée : la maison, les
            voyageurs qu'elle accueille, les amitiés qui reviennent d'année en année.
          </Lead>
          <Lead>
            Aujourd'hui, nous la transmettons à travers notre Surf Academy, avec autant d'attention
            pour les personnes que pour l'océan.
          </Lead>
        </div>
        <figure className="rv" style={{ maxWidth: 420, margin: "56px auto 0" }}>
          <Photo
            src="/img/tr-daughter.webp"
            alt="La fille de Taoufik debout sur une planche, sur le sable, avec le coach de surf de la maison à l'époque"
            reveal={false}
            style={{ aspectRatio: "4/5" }}
          />
          <figcaption className="note c" style={{ marginTop: 12 }}>
            La fille de Taoufik sur sa planche, avec notre coach de surf de l'époque. Elle apprenait
            déjà.
          </figcaption>
        </figure>
        <QuoteGrid layout="pair">
          <Quote by="Taoufik, lors d'une interview · traduit de l'anglais">
            “Faire pousser une graine, une graine d'amour.”
          </Quote>
          <Quote by="Taoufik, à propos des volontaires · traduit de l'anglais">
            “Nous leur faisons confiance dès le début, et ils nous font confiance.”
          </Quote>
        </QuoteGrid>
        <div className="acts rv" style={{ justifyContent: "center", marginTop: 40 }}>
          <Button href="/fr/academy" variant="outline" arrow>
            Imsouane Surf Academy
          </Button>
          <TextLink href="/fr/companion">Your Companion</TextLink>
        </div>
      </Section>
      <Separator />
      <ClosingNote
        kick="Notre histoire du surf"
        title={
          <>
            Venez écrire
            <br />
            <i>le prochain chapitre avec nous.</i>
          </>
        }
      >
        <BookButton arrow>Réserver</BookButton>
        <TextLink href="/fr/imsouane#the-people">Imsouane</TextLink>
      </ClosingNote>
      <MobileBookBar>Réserver</MobileBookBar>
    </>
  );
}
