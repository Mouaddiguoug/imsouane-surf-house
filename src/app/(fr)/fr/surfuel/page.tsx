import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, PhotoCard } from "@/components/sections/Cards";
import { ClosingNote, PageHero } from "@/components/sections/PageHero";
import { PhotoText } from "@/components/sections/PhotoText";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Principles, ValueList } from "@/components/sections/lists";
import { BookButton } from "@/components/ui/BookButton";
import { TextLink } from "@/components/ui/links";
import { Body, Note, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Surfuel · Good food. Good energy. · Imsouane Surf House",
  description:
    "Surfuel, la cuisine d'Imsouane Surf House : des produits frais, locaux et de saison, le petit-déjeuner à la maison, les tables partagées, Harbour to Table et Couscous Night.",
};

export default function SurfuelPage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/sf-hero.webp",
          alt: "Des mains préparent des légumes frais et du poisson pour un tajine",
          mobileSrc: "/img/sf-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9404,
        }}
        eyebrow="Surfuel"
        title={
          <>
            Bien manger.
            <br />
            <i>Bonne énergie.</i>
          </>
        }
        lead="Une cuisine fraîche, locale et de saison, à une table partagée."
      >
        <BookButton>Réserver</BookButton>
      </PageHero>
      <Separator />
      <Section labelledBy="h-sp" flush>
        <PhotoText
          image={{ src: "/img/up-food.webp", alt: "Un tajine aux petits pois partagé à table" }}
          kick="Notre philosophie culinaire"
          title="Simple, frais, généreux."
          titleId="h-sp"
        >
          <Body>
            Surfuel est notre vision de l'alimentation et de la convivialité à Imsouane Surf House.
            Inspirée de la cuisine marocaine, de nos racines amazighes, du bassin méditerranéen et
            du mode de vie des surfeurs, notre cuisine privilégie la simplicité, la fraîcheur, la
            générosité et le goût.
          </Body>
          <Body>
            Nous souhaitons proposer une cuisine authentique, équilibrée et gourmande, préparée avec
            soin, qui rassemble les voyageurs autour d'une même table.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-se" flush>
        <SectionHeading kick="Nos engagements" title="Frais, local et de saison." titleId="h-se" />
        <ValueList
          items={[
            { title: "Des ingrédients frais", text: "Nous privilégions les ingrédients frais." },
            {
              title: "Le local d'abord",
              text: "Les producteurs et commerçants locaux, lorsque c'est possible.",
            },
            { title: "De saison", text: "Notre cuisine suit les produits de saison." },
            {
              title: "Des repas équilibrés",
              text: "Des repas variés, adaptés aux journées actives.",
            },
            { title: "Fait maison", text: "Les préparations maison, d'abord." },
            {
              title: "Racines marocaines",
              text: "Les traditions culinaires marocaines et amazighes.",
            },
            {
              title: "Influence méditerranéenne",
              text: "Légumes, légumineuses, céréales, fruits et huile d'olive.",
            },
            {
              title: "Préférences alimentaires",
              text: "Les régimes signalés à l'avance sont pris en compte.",
            },
            {
              title: "Une cuisine responsable",
              text: "Moins de gaspillage, des ingrédients utilisés avec soin.",
            },
            { title: "Le repas partagé", text: "Chaque repas, un moment de convivialité." },
          ]}
        />
      </Section>
      <Separator />
      <Section id="morning-fuel" labelledBy="h-sb" flush>
        <PhotoText
          image={{
            src: "/img/sf-breakfast.webp",
            alt: "Le petit-déjeuner à la maison : œufs, pain et thé à la menthe",
          }}
          kick="Morning Fuel"
          title="Le petit-déjeuner Surfuel."
          titleId="h-sb"
          reverse
        >
          <Body>
            Un petit-déjeuner généreux et varié pour bien commencer la journée, avant l'océan ou
            avant une matinée tranquille.
          </Body>
          <Body>
            Le petit-déjeuner est inclus chaque matin avec Original Stays et avec SurfRevive.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section id="around-the-table" labelledBy="h-st" flush>
        <PhotoText
          image={{ src: "/img/sf-table.webp", alt: "Des hôtes partagent le dîner à la maison" }}
          kick="Around the Table"
          title="Bien plus qu'un repas."
          titleId="h-st"
        >
          <Body>
            Une table qui rassemble les voyageurs, fait naître les conversations et porte l'esprit
            de la maison.
          </Body>
          <Body>
            Avec SurfRevive, le dîner fait partie de votre demi-pension. Avec Original Stays, le
            dîner à la table partagée est en option, à régler séparément.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-sr" flush>
        <SectionHeading
          kick="Le rythme de la cuisine"
          title="Trois moments dans la semaine."
          titleId="h-sr"
        />
        <CardGrid columns={3}>
          <PhotoCard
            image={{
              src: "/img/harbour.webp",
              alt: "Des barques de pêche bleues dans le port d'Imsouane",
            }}
            tag="Mercredi · en option"
            title="Harbour to Table"
          >
            La pêche du matin, choisie avec le chef.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/couscous.webp", alt: "Un couscous traditionnel aux légumes" }}
            tag="Vendredi"
            title="Couscous Night"
          >
            Un grand plat au milieu de la table : le couscous traditionnel du vendredi.
          </PhotoCard>
          <PhotoCard
            image={{
              src: "/img/sr-meal.webp",
              alt: "Des hôtes réunis autour du dîner à la maison",
            }}
            tag="Dimanche"
            title="Dîner local du dimanche"
          >
            Un dîner consacré à la découverte de notre patrimoine culinaire local.
          </PhotoCard>
        </CardGrid>
        <Note centered>
          Dans SurfRevive, les dîners thématiques font partie des sept dîners ; ils ne s'y ajoutent
          pas.
        </Note>
      </Section>
      <Separator />
      <Section id="local-roots" labelledBy="h-sm" flush>
        <PhotoText
          image={{ src: "/img/sf-tajine.webp", alt: "Un tajine cuit sur les braises en cuisine" }}
          kick="Local Roots"
          title="Le goût d'Imsouane."
          titleId="h-sm"
          reverse
        >
          <Body>
            Notre cuisine valorise les traditions culinaires marocaines et amazighes, et soutient
            les ressources, les savoir-faire et l'économie de notre territoire.
          </Body>
          <Body>
            Le thé est un symbole d'accueil, de générosité et de partage : le rituel du thé marocain
            accompagne chaque journée à la maison.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-sa" flush>
        <SectionHeading
          kick="Alimentation et surf"
          title="De l'énergie pour les journées actives."
          titleId="h-sa"
        />
        <Principles
          columns={3}
          items={[
            {
              title: "Recharger",
              text: "Une cuisine pensée pour accompagner les journées de surf et d'activité physique.",
            },
            {
              title: "Récupérer",
              text: "Des repas qui accompagnent la récupération et les moments de détente.",
            },
            {
              title: "Se régaler",
              text: "Le plaisir d'abord : une cuisine généreuse et pleine de goût.",
            },
          ]}
        />
        <div className="panel rv" style={{ maxWidth: 760, margin: "64px auto 0" }}>
          <p className="kick">Ce qui est inclus</p>
          <ul>
            <li>
              <span>Original Stays</span>
              <b style={{ fontWeight: 500 }}>Petit-déjeuner inclus · dîner en option</b>
            </li>
            <li>
              <span>SurfRevive</span>
              <b style={{ fontWeight: 500 }}>
                Demi-pension incluse : 7 petits-déjeuners et 7 dîners
              </b>
            </li>
          </ul>
          <Note>
            Le service du soir est prévu à partir du 15 janvier 2027, sous réserve de confirmation.
          </Note>
        </div>
      </Section>
      <ClosingNote
        title="Venez avec l'appétit."
        lead="Le petit-déjeuner avec chaque séjour. Le dîner à la table partagée avec SurfRevive, ou en option."
      >
        <BookButton arrow>Réserver</BookButton>
        <TextLink href="/fr/soul-life">Soul Life</TextLink>
      </ClosingNote>
      <MobileBookBar>Réserver</MobileBookBar>
    </>
  );
}
