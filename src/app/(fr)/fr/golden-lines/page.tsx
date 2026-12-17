import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, TextCard } from "@/components/sections/Cards";
import { Faq } from "@/components/sections/Faq";
import { ClosingHero, PageHero } from "@/components/sections/PageHero";
import { PhotoText } from "@/components/sections/PhotoText";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Steps } from "@/components/sections/lists";
import { Button, TextLink } from "@/components/ui/links";
import {
  Body,
  CenteredAction,
  Kicker,
  Lead,
  Note,
  Separator,
  StatusNote,
} from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Golden Lines · Classic Longboard · Imsouane Surf Academy",
  description:
    "Golden Lines : le longboard classique avec Imsouane Surf Academy, uniquement lors d'éditions ponctuelles dans la baie d'Imsouane.",
};

export default function GoldenLinesPage() {
  return (
    <>
      <p className="archive" role="note">
        Archive · Golden Lines est reporté : la première édition n'est pas encore programmée. Cette
        page est conservée dans les archives du prototype et n'est liée nulle part sur le site.
      </p>
      <PageHero
        image={{
          src: "/img/gl-hero.webp",
          alt: "Un longboarder glisse le long d'une longue ligne dans la baie d'Imsouane",
          mobileSrc: "/img/gl-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9404,
        }}
        eyebrow="Imsouane Surf Academy"
        title="Golden Lines"
        lead="Classic Longboard"
        low
      >
        <Button href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20%C3%AAtre%20inform%C3%A9%28e%29%20de%20la%20prochaine%20%C3%A9dition%20de%20Golden%20Lines.">
          Être informé de la prochaine édition
        </Button>
      </PageHero>
      <Separator />
      <Section labelledBy="h-gp" flush>
        <PhotoText
          image={{
            src: "/img/gl-rider.webp",
            alt: "Un surfeur sur la plage avec un longboard rose",
          }}
          kick="L'esprit"
          title="Ne faites qu'un avec la vague."
          titleId="h-gp"
        >
          <Lead
            style={{
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: 24,
              color: "var(--deep)",
            }}
          >
            Sentez son rythme. Jouez avec chaque section. Savourez chaque instant.
          </Lead>
          <Lead>
            La liberté, l'élégance et l'approche joueuse du surf qui ont défini l'âge d'or du
            longboard.
          </Lead>
          <Lead>
            À Imsouane Surf Academy, nous avons créé Golden Lines pour partager cet esprit : les
            longues lignes douces de la baie, une planche qui glisse, et le temps de savourer chaque
            vague.
          </Lead>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-gi" flush>
        <PhotoText
          image={{
            src: "/img/gl-board.webp",
            alt: "Un longboard peint contre la façade de la maison",
          }}
          kick="Identité"
          title="Un événement de longboard classique, en éditions."
          titleId="h-gi"
          reverse
        >
          <Body>
            Un package événementiel de longboard classique, enseigné par Imsouane Surf Academy et
            organisé uniquement lors d'éditions ponctuelles. Chaque édition annonce ses dates et son
            programme.
          </Body>
          <ul className="ilist" style={{ gridTemplateColumns: "1fr" }}>
            <li className="rv">
              <b>Éditions uniquement</b> — Pas disponible toute l'année.
            </li>
            <li className="rv">
              <b>Longboard classique</b> — Trim, jeu de jambes et lecture de la vague.
            </li>
            <li className="rv">
              <b>Coaching de l'Academy</b> — Avec Imsouane Surf Academy.
            </li>
            <li className="rv">
              <b>Annoncé à chaque édition</b> — Dates, durée et programme.
            </li>
          </ul>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-gw" flush>
        <SectionHeading
          kick="Pour qui"
          title="Les surfeurs attirés par la glisse."
          titleId="h-gw"
        />
        <CardGrid columns={3}>
          <TextCard
            tag="01"
            title="Longboarders"
            text="Qui veulent affiner leur jeu de jambes et trouver plus de fluidité sur la planche."
          />
          <TextCard
            tag="02"
            title="Surfeurs en quête de style"
            text="Pour qui l'élégance et le timing comptent autant que le nombre de vagues."
          />
          <TextCard
            tag="03"
            title="Curieux de l'âge d'or"
            text="Qui veulent comprendre la culture du Classic Longboard."
          />
        </CardGrid>
        <Note centered>Le niveau requis est fixé pour chaque édition et indiqué avec elle.</Note>
      </Section>
      <Separator />
      <Section labelledBy="h-gs" flush>
        <SectionHeading
          kick="Compétences et techniques"
          title="Les éléments du style classique."
          titleId="h-gs"
        />
        <Steps
          small
          items={[
            {
              number: "01",
              title: "Trim",
              text: "Trouver la ligne de la planche et la laisser glisser.",
            },
            {
              number: "02",
              title: "Jeu de jambes",
              text: "Se déplacer sur la planche avec contrôle et rythme.",
            },
            {
              number: "03",
              title: "Lecture de la vague",
              text: "Choisir les sections et le timing sur les longues lignes de la baie.",
            },
            {
              number: "04",
              title: "Fluidité et style",
              text: "Enchaîner les mouvements avec aisance, dans l'esprit de l'âge d'or.",
            },
          ]}
        />
        <Note centered>Le programme détaillé est annoncé avec chaque édition.</Note>
      </Section>
      <Separator />
      <Section labelledBy="h-gc" flush>
        <div className="grid2" style={{ marginTop: 0 }}>
          <div>
            <Kicker>Coaching</Kicker>
            <h2 className="h2 rv" id="h-gc" style={{ textAlign: "left" }}>
              Un coaching construit autour de vous.
            </h2>
            <Body>
              Golden Lines est enseigné par Imsouane Surf Academy, avec ses engagements : la
              sécurité d'abord et un coach pour quatre surfeurs maximum.
            </Body>
            <Body>
              Votre coach part de vos acquis réels, adapte les exercices et vous aide à travailler
              votre propre style.
            </Body>
          </div>
          <div>
            <Kicker>Analyse vidéo</Kicker>
            <h2 className="h2 rv" style={{ textAlign: "left" }}>
              Voir ses propres lignes.
            </h2>
            <Body>
              À l'Academy, l'analyse vidéo est utilisée dans les programmes concernés : vous
              observez votre technique, identifiez vos axes d'amélioration et recevez des
              corrections individualisées. La présence de l'analyse vidéo dans une édition est
              annoncée avec cette édition.
            </Body>
          </div>
        </div>
      </Section>
      <Separator />
      <Section id="editions" labelledBy="h-ge" flush>
        <SectionHeading
          kick="Éditions"
          title="La prochaine édition sera annoncée ici."
          titleId="h-ge"
        >
          <Lead>
            Golden Lines a lieu uniquement lors d'éditions ponctuelles. Chaque édition est annoncée
            avec ses dates, sa durée, son niveau, son programme et son prix.
          </Lead>
        </SectionHeading>
        <StatusNote centered spacing={36}>
          Aucune édition n'est annoncée pour le moment.
        </StatusNote>
        <CenteredAction spacing={28}>
          <Button
            href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20%C3%AAtre%20inform%C3%A9%28e%29%20de%20la%20prochaine%20%C3%A9dition%20de%20Golden%20Lines."
            variant="outline"
            arrow
          >
            Être informé de la prochaine édition
          </Button>
        </CenteredAction>
      </Section>
      <Separator />
      <Faq
        kick="Bon à savoir"
        title="Avant de venir"
        items={[
          {
            question: "Golden Lines est-il disponible toute l'année ?",
            answer:
              "Non. Il a lieu uniquement lors d'éditions ponctuelles. Chaque édition annonce ses dates et sa durée.",
          },
          {
            question: "En quoi est-ce différent de SurfRevive ?",
            answer:
              "Golden Lines est un événement dédié au longboard classique, organisé en éditions. SurfRevive est un programme Surf & Yoga de sept nuits.",
          },
          {
            question: "Quel niveau faut-il ?",
            answer: "Le niveau est fixé pour chaque édition et indiqué avec elle.",
          },
          {
            question: "Comment être informé de la prochaine édition ?",
            answer:
              "Écrivez-nous sur WhatsApp. Nous vous préviendrons dès que la prochaine édition sera annoncée.",
          },
        ]}
      />
      <Separator />
      <ClosingHero
        image={{
          src: "/img/bay.webp",
          alt: "La baie d'Imsouane",
          mobileSrc: "/img/bay-m.webp",
          ratio: 1.4971,
          mobileRatio: 0.8977,
        }}
        eyebrow="Golden Lines"
        title="Soyez là pour la prochaine édition."
        lead="Les éditions sont annoncées avec leurs dates, leur programme et leur prix."
      >
        <Button href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20%C3%AAtre%20inform%C3%A9%28e%29%20de%20la%20prochaine%20%C3%A9dition%20de%20Golden%20Lines.">
          Être informé de la prochaine édition
        </Button>
        <TextLink href="/fr/academy">Retour à l'Academy</TextLink>
      </ClosingHero>
      <MobileBookBar href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20%C3%AAtre%20inform%C3%A9%28e%29%20de%20la%20prochaine%20%C3%A9dition%20de%20Golden%20Lines.">
        Être informé de la prochaine édition
      </MobileBookBar>
    </>
  );
}
