import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, TextCard } from "@/components/sections/Cards";
import { Mockup } from "@/components/sections/Mockup";
import { ClosingNote } from "@/components/sections/PageHero";
import { PhotoText } from "@/components/sections/PhotoText";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Button, TextLink } from "@/components/ui/links";
import { Body, Lead, Note, Separator, StatusNote } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "The Foundation · Supports pédagogiques d'Imsouane Surf Academy",
  description:
    "The Foundation : la collection de guides, de fiches, de carnets de progression et le certificat interne utilisés par Imsouane Surf Academy.",
};

export default function TheFoundationPage() {
  return (
    <>
      <section className="thero" id="hero" aria-labelledby="h-fo">
        <p className="k">Imsouane Surf Academy</p>
        <h1 id="h-fo">The Foundation</h1>
        <p className="s">Les supports pédagogiques de notre Academy.</p>
        <p className="m">
          Ni séjour, ni package : les livres, les guides et les supports qui portent notre
          enseignement.
        </p>
      </section>
      <Separator />
      <Section labelledBy="h-fp" flush>
        <SectionHeading
          kick="Philosophie"
          title="Ce que le coach enseigne, ce que vous pratiquez, ce que vous gardez."
          titleId="h-fp"
        >
          <Lead>
            The Foundation est la collection de livres, de guides et de supports d'apprentissage de
            notre Academy. Elle relie l'enseignement du coach, ce que vous pratiquez dans l'eau et à
            terre, et ce que vous pouvez continuer à travailler après votre séjour.
          </Lead>
        </SectionHeading>
      </Section>
      <Separator />
      <Section labelledBy="h-lg" flush>
        <SectionHeading
          kick="Learning Guides"
          title="Trois guides, trois niveaux."
          titleId="h-lg"
        />
        <CardGrid columns={3}>
          <TextCard
            id="lg-beginner"
            tag="Learning Guide"
            title="Beginner"
            role="Le support de référence pour les fondamentaux et la sécurité."
            text="Bases de sécurité, compréhension de l'océan, matériel, rame, équilibre, take-off et contrôle de la planche."
          />
          <TextCard
            id="lg-int1"
            tag="Learning Guide"
            title="Intermediate I"
            role="Un guide de progression vers l'autonomie."
            text="Lecture et choix des vagues, placement, timing, premières trajectoires et contrôle."
          />
          <TextCard
            id="lg-int2"
            tag="Learning Guide"
            title="Intermediate II"
            role="Un guide de perfectionnement technique."
            text="Anticipation, précision, fluidité et gestion de la vitesse."
          />
        </CardGrid>
        <Note centered>Guide Classic Longboard : en préparation, pas encore disponible.</Note>
        <Mockup
          src="/img/mk-guides.webp"
          alt="Learning Guides Beginner, Intermediate I et Intermediate II"
          label="Maquette"
        >
          concept visuel des trois Learning Guides, pas l'édition finale
        </Mockup>
      </Section>
      <Separator />
      <Section labelledBy="h-un" flush>
        <SectionHeading
          kick="Connaissances et technique"
          title="Les unités autour des guides."
          titleId="h-un"
        />
        <CardGrid columns={2}>
          <TextCard
            id="ocean-knowledge"
            title="Ocean Knowledge"
            text="Vagues, marées, vent, courants, observation de la zone et vocabulaire de l'océan."
          />
          <TextCard
            id="safety-etiquette"
            title={"Safety & Surf Etiquette"}
            text="Principes de prévention, règles de pratique, priorités et respect de tous à l'eau."
          />
          <TextCard
            id="technical-units"
            title={"Technical Units & Dry Training"}
            text="Mouvements décomposés, démonstrations, exercices à terre et objectifs de compétences."
          />
          <TextCard
            id="surf-lab"
            title="Surf Lab"
            text="Fiches et exercices qui relient théorie, observation et pratique, avec l'analyse vidéo et le retour individualisé du coach."
          />
        </CardGrid>
        <Mockup
          src="/img/mk-popup.webp"
          alt="Une double page sur le take-off dans le Learning Guide Beginner"
          label="Maquette"
        >
          concept visuel d'une double page du Learning Guide Beginner, contenu non final
        </Mockup>
      </Section>
      <Separator />
      <Section labelledBy="h-pl" flush>
        <SectionHeading kick="Suivi" title="Votre progression, par écrit." titleId="h-pl" />
        <CardGrid columns={2}>
          <TextCard
            id="progress-log"
            title="Progress Log"
            text="Votre point de départ, vos objectifs, les exercices, les observations du coach, vos acquis et vos prochaines étapes."
          />
          <TextCard
            id="certificate"
            title="Évaluation et certificat interne"
            text="Des critères de compétences, un bilan final et une reconnaissance interne des acquis. Le certificat est délivré selon les compétences acquises."
          />
        </CardGrid>
        <Mockup
          src="/img/mk-log.webp"
          alt="Une page de carnet de progression Beginner"
          label="Maquette"
        >
          concept visuel du carnet de progression, avec des données d'exemple fictives
        </Mockup>
      </Section>
      <Separator />
      <Section labelledBy="h-hw" flush>
        <PhotoText
          image={{
            src: "/img/surflab.webp",
            alt: "Des débutants travaillent leur take-off sur la plage avec un coach",
          }}
          kick="En pratique"
          title="Comment ces supports accompagnent votre progression."
          titleId="h-hw"
        >
          <Body>
            Pendant SurfRevive, votre coach utilise le Learning Guide de votre niveau pendant les
            séances, à terre et dans l'eau. Votre carnet de progression et, si vos compétences le
            justifient, le certificat interne vous sont remis en fin de semaine.
          </Body>
          <Body>
            Les autres fiches et unités forment l'architecture de la collection : votre coach les
            utilise pendant les séances, à terre et dans l'eau.
          </Body>
        </PhotoText>
        <StatusNote spacing={56}>
          <b>Statut.</b> The Foundation est utilisée dans les programmes de l'Academy. Elle n'est ni
          vendue séparément ni téléchargeable. Les intitulés et le contenu éditorial définitifs de
          la collection sont en cours d'harmonisation. Les images de cette page sont des maquettes
          de conception, pas les documents finaux. Un guide Classic Longboard est en préparation et
          n'est pas encore disponible.
        </StatusNote>
      </Section>
      <ClosingNote
        title="Apprendre avec l'Academy."
        lead="The Foundation prend vie pendant les séances avec votre coach."
      >
        <Button href="/fr/academy" arrow>
          Imsouane Surf Academy
        </Button>
        <TextLink href="/fr/surfrevive">Découvrir SurfRevive</TextLink>
      </ClosingNote>
      <MobileBookBar href="/fr/academy">Surf Academy</MobileBookBar>
    </>
  );
}
