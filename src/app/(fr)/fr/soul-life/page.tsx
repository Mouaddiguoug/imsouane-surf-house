import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, PhotoCard } from "@/components/sections/Cards";
import { ClosingHero, PageHero } from "@/components/sections/PageHero";
import { ArchivePhoto, ArchiveRow, PhotoArchive } from "@/components/sections/PhotoArchive";
import { PhotoText } from "@/components/sections/PhotoText";
import { Section } from "@/components/sections/Section";
import { SectionHeading, SubHeading } from "@/components/sections/SectionHeading";
import { ValueList } from "@/components/sections/lists";
import { BookButton } from "@/components/ui/BookButton";
import { Photo } from "@/components/ui/Photo";
import { Button, TextLink } from "@/components/ui/links";
import { Body, Kicker, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Soul Life · La vie à Imsouane Surf House depuis 2012",
  description:
    "Soul Life : la vie quotidienne d'Imsouane Surf House depuis 2012. Sunset Tea, Society Sunset, tables partagées, rencontres et philosophie Surf & Soul.",
};

export default function SoulLifePage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/sl-hero.webp",
          alt: "Deux générations partagent le thé marocain dans le jardin de la maison",
          mobileSrc: "/img/sl-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.8,
        }}
        eyebrow={"Soul Life · Surf & Soul"}
        title={
          <>
            La vie est plus belle
            <br />
            <i>ensemble.</i>
          </>
        }
        lead="Une maison sur la baie d'Imsouane, depuis 2012."
        low
      >
        <BookButton>Réserver</BookButton>
      </PageHero>
      <Separator />
      <Section id="our-story" labelledBy="h-lh" flush>
        <PhotoText
          image={{
            src: "/img/gl-board.webp",
            alt: "La façade de la maison, avec un longboard peint contre le mur",
          }}
          kick="Notre histoire"
          title="Une maison plutôt qu'un hôtel."
          titleId="h-lh"
        >
          <Body>
            Notre maison n'est pas simplement un lieu où dormir après une journée de surf. C'est un
            lieu de rencontres, d'échanges, de découvertes et de reconnexion avec soi-même, les
            autres et la nature.
          </Body>
          <Body>Depuis 2012, chaque voyageur contribue à écrire l'histoire de cette maison.</Body>
          <Body>
            D'abord construite comme maison secondaire, la maison a ouvert ses portes aux voyageurs
            en 2012. En 2018, elle a été rénovée aux normes touristiques nationales et
            internationales.
          </Body>
          <p className="rv" style={{ marginTop: 22 }}>
            <TextLink href="/fr/surf-pioneers">Lire notre histoire du surf →</TextLink>
          </p>
        </PhotoText>
      </Section>
      <Section labelledBy="h-yr" flush>
        <div className="mx c">
          <Kicker id="h-yr">Au fil des années</Kicker>
        </div>
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="full">
            <ArchivePhoto src="/img/yr-rooftop.webp" alt="Hôtes et équipe réunis sur le rooftop" />
          </ArchiveRow>
          <ArchiveRow layout="wide-left">
            <ArchivePhoto src="/img/yr-chess.webp" alt="Le salon du rooftop, l'échiquier prêt" />
            <ArchivePhoto
              src="/img/yr-polaroid.webp"
              alt="Un polaroid épinglé sur un mur de la maison"
            />
          </ArchiveRow>
          <ArchiveRow layout="trio">
            <ArchivePhoto src="/img/yr-lounge.webp" alt="Une soirée musique dans le salon" />
            <ArchivePhoto src="/img/yr-crew.webp" alt="Une grande photo de groupe" />
            <ArchivePhoto
              src="/img/yr-breakfast.webp"
              alt="Une longue table de petit-déjeuner sur le rooftop"
            />
          </ArchiveRow>
        </PhotoArchive>
        <SubHeading kick="Souvenirs du rooftop" spacing={56} />
        <PhotoArchive>
          <ArchiveRow layout="wide-left">
            <ArchivePhoto
              src="/img/yr-surfroof.webp"
              alt="Les combinaisons sèchent au soleil, au-dessus de la baie"
            />
            <ArchivePhoto src="/img/yr-oldroof.webp" alt="Des amis sur le rooftop" />
          </ArchiveRow>
        </PhotoArchive>
      </Section>
      <Separator />
      <Section labelledBy="h-lc" flush>
        <PhotoText
          image={{
            src: "/img/sl-garden.webp",
            alt: "Des amis dans le jardin de la maison avec leurs planches",
          }}
          kick="La communauté"
          title="Une famille de maison."
          titleId="h-lc"
          reverse
        >
          <Body>
            Voyageurs, surfeurs et passionnés de l'océan, venus d'horizons différents, se
            rencontrent ici. Certaines amitiés durent bien après le séjour.
          </Body>
          <Body>Nous voulons que chacun puisse être soi-même, et se sentir chez soi.</Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section id="daily-rituals" labelledBy="h-lr" flush>
        <SectionHeading
          kick="Rituels du quotidien"
          title="Chaque jour, chaque semaine."
          titleId="h-lr"
        />
        <div className="two" style={{ marginTop: 56 }}>
          <Photo src="/img/sl-tea.webp" alt="Deux hôtes partagent le thé dans le jardin" />
          <div>
            <p className="tag rv" style={{ color: "var(--clay-t)", fontSize: 13 }}>
              Chaque jour
            </p>
            <h3 className="rv" style={{ fontSize: "clamp(34px,3.2vw,46px)", marginTop: 6 }}>
              Sunset Tea
            </h3>
            <Body>
              Le thé marocain, offert au coucher du soleil. Un rendez-vous quotidien, quand la
              lumière devient dorée.
            </Body>
          </div>
        </div>
        <CardGrid columns={2}>
          <PhotoCard
            image={{
              src: "/img/sl-society.webp",
              alt: "Des amis partagent un moment sur le rooftop au coucher du soleil",
            }}
            tag="Samedi"
            title="Society Sunset"
          >
            Un peu de musique sur le rooftop, des amis et les dernières lueurs sur la baie.
          </PhotoCard>
          <PhotoCard
            image={{
              src: "/img/sr-meal.webp",
              alt: "Des hôtes réunis autour du dîner à la maison",
            }}
            tag="Chaque soir"
            title="La table partagée"
          >
            Des repas qui deviennent des moments de rencontre et de conversation.
          </PhotoCard>
        </CardGrid>
      </Section>
      <Separator />
      <Section labelledBy="h-lm" flush>
        <PhotoText
          image={{ src: "/img/sl-talk.webp", alt: "Des hôtes et l'équipe réunis devant la maison" }}
          kick="Les rencontres"
          title="Le temps de ralentir."
          titleId="h-lm"
        >
          <Body>
            Des conversations dans le jardin, sous le porche, autour d'un thé. La liberté de
            ralentir et de privilégier ce que l'on vit.
          </Body>
          <Body>
            Repartir avec davantage que des souvenirs de vagues : des histoires, des rencontres et
            des émotions.
          </Body>
          <p className="rv" style={{ marginTop: 22 }}>
            <TextLink href="/fr/companion">Your Companion →</TextLink>
          </p>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-ls" flush>
        <SectionHeading
          kick={"Surf & Soul"}
          title="Notre philosophie, en dix mots."
          titleId="h-ls"
        />
        <ValueList
          items={[
            {
              title: "Authenticité",
              text: "Préserver notre identité, nos racines et notre authenticité.",
            },
            { title: "Lien humain", text: "Les rencontres et les échanges entre cultures." },
            {
              title: "Lien à l'océan",
              text: "Une relation respectueuse avec l'océan et la nature.",
            },
            {
              title: "Slow living",
              text: "Prendre le temps de vivre, de respirer et d'apprécier les moments simples.",
            },
            {
              title: "Liberté",
              text: "Respecter le rythme, les envies et la personnalité de chacun.",
            },
            {
              title: "Culture locale",
              text: "Faire découvrir la culture marocaine et amazighe à travers la vie quotidienne.",
            },
            { title: "Communauté", text: "Un sentiment d'appartenance, au-delà du simple séjour." },
            { title: "Bien-être", text: "Un équilibre entre activité, récupération et détente." },
            {
              title: "Hospitalité responsable",
              text: "Soutenir l'économie locale et respecter notre environnement.",
            },
            { title: "Moments partagés", text: "Le partage, au cœur de l'expérience." },
          ]}
        />
      </Section>
      <Separator />
      <Section labelledBy="h-ll" flush>
        <PhotoText
          image={{
            src: "/img/sl-door.webp",
            alt: "Une hôte devant une ancienne porte bleue à Imsouane",
          }}
          kick="Ancrés à Imsouane"
          title="Une identité marocaine et amazighe."
          titleId="h-ll"
          reverse
        >
          <Body>
            Une expérience enracinée dans notre territoire, notre culture et nos valeurs
            d'hospitalité.
          </Body>
          <Body>
            Découvrir Imsouane à travers ses habitants, ses traditions et sa culture, au rythme de
            la vie quotidienne : le village, le port, la baie.
          </Body>
          <p className="rv" style={{ marginTop: 22 }}>
            <TextLink href="/fr#imsouane">La baie et le village →</TextLink>
          </p>
        </PhotoText>
      </Section>
      <Separator />
      <ClosingHero
        image={{
          src: "/img/sl-end.webp",
          alt: "Des amis sourient au coucher du soleil face à l'océan",
          mobileSrc: "/img/sl-end-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9395,
        }}
        eyebrow="Soul Life"
        title="Un endroit où l'on a envie de revenir."
        lead="Venez en hôte. Sentez-vous chez vous."
      >
        <Button href="/fr/original-stays">Voir Original Stays</Button>
        <TextLink href="/fr/surfrevive">Découvrir SurfRevive</TextLink>
      </ClosingHero>
      <MobileBookBar>Réserver</MobileBookBar>
    </>
  );
}
