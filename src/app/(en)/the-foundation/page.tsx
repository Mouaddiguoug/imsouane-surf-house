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
  title: "The Foundation · Learning materials of Imsouane Surf Academy",
  description:
    "The Foundation: the collection of learning guides, sheets, progress log and internal certificate used by Imsouane Surf Academy.",
};

export default function TheFoundationPage() {
  return (
    <>
      <section className="thero" id="hero" aria-labelledby="h-fo">
        <p className="k">Imsouane Surf Academy</p>
        <h1 id="h-fo">The Foundation</h1>
        <p className="s">The learning materials of our Academy.</p>
        <p className="m">
          Not a stay, not a package: the books, guides and supports behind our teaching.
        </p>
      </section>
      <Separator />
      <Section labelledBy="h-fp" flush>
        <SectionHeading
          kick="Philosophy"
          title="What the coach teaches, what you practise, what you keep."
          titleId="h-fp"
        >
          <Lead>
            The Foundation is the collection of books, guides and learning materials of our Academy.
            It links what your coach teaches, what you practise in the water and on land, and what
            you can keep working on after your stay.
          </Lead>
        </SectionHeading>
      </Section>
      <Separator />
      <Section labelledBy="h-lg" flush>
        <SectionHeading kick="Learning Guides" title="Three guides, three levels." titleId="h-lg" />
        <CardGrid columns={3}>
          <TextCard
            id="lg-beginner"
            tag="Learning Guide"
            title="Beginner"
            role="The reference for fundamentals and safety."
            text="Safety basics, understanding the ocean, the equipment, paddling, balance, take-off and board control."
          />
          <TextCard
            id="lg-int1"
            tag="Learning Guide"
            title="Intermediate I"
            role="A guide towards autonomy."
            text="Reading and choosing waves, positioning, timing, first lines and control."
          />
          <TextCard
            id="lg-int2"
            tag="Learning Guide"
            title="Intermediate II"
            role="A guide to technical refinement."
            text="Anticipation, precision, fluidity and speed management."
          />
        </CardGrid>
        <Note centered>Classic Longboard guide: in preparation, not yet available.</Note>
        <Mockup
          src="/img/mk-guides.webp"
          alt="Learning Guides Beginner, Intermediate I and Intermediate II"
          label="Mockup"
        >
          design concept of the three Learning Guides, not the final edition
        </Mockup>
      </Section>
      <Separator />
      <Section labelledBy="h-un" flush>
        <SectionHeading
          kick={"Knowledge & technique"}
          title="The units around the guides."
          titleId="h-un"
        />
        <CardGrid columns={2}>
          <TextCard
            id="ocean-knowledge"
            title="Ocean Knowledge"
            text="Waves, tides, wind, currents, observing the zone and the vocabulary of the ocean."
          />
          <TextCard
            id="safety-etiquette"
            title={"Safety & Surf Etiquette"}
            text="Prevention principles, rules of practice, priorities and respect for everyone in the water."
          />
          <TextCard
            id="technical-units"
            title={"Technical Units & Dry Training"}
            text="Movements broken down, demonstrations, exercises on land and skill objectives."
          />
          <TextCard
            id="surf-lab"
            title="Surf Lab"
            text="Sheets and exercises that link theory, observation and practice, with video analysis and individual feedback from your coach."
          />
        </CardGrid>
        <Mockup
          src="/img/mk-popup.webp"
          alt="A double page about the pop-up in the Beginner Learning Guide"
          label="Mockup"
        >
          design concept of a Beginner Learning Guide spread, not the final content
        </Mockup>
      </Section>
      <Separator />
      <Section labelledBy="h-pl" flush>
        <SectionHeading kick="Follow-up" title="Your progress, written down." titleId="h-pl" />
        <CardGrid columns={2}>
          <TextCard
            id="progress-log"
            title="Progress Log"
            text="Your starting point, goals, exercises, your coach's observations, the skills you have acquired and your next steps."
          />
          <TextCard
            id="certificate"
            title={"Evaluation & internal certificate"}
            text="Skill criteria, a final review and internal recognition of what you have acquired. The certificate is issued according to the skills acquired."
          />
        </CardGrid>
        <Mockup src="/img/mk-log.webp" alt="A Beginner progress log page" label="Mockup">
          design concept of the Progress Log, with fictional example data
        </Mockup>
      </Section>
      <Separator />
      <Section labelledBy="h-hw" flush>
        <PhotoText
          image={{
            src: "/img/surflab.webp",
            alt: "Beginners practising their pop-up on the beach with a coach",
          }}
          kick="In practice"
          title="How these materials support your progression."
          titleId="h-hw"
        >
          <Body>
            During SurfRevive, your coach uses the Learning Guide for your level during sessions, on
            land and in the water. Your progress log and, if your skills justify it, the internal
            certificate are given to you at the end of the week.
          </Body>
          <Body>
            The other sheets and units form the architecture of the collection: your coach uses them
            in the sessions, on land and in the water.
          </Body>
        </PhotoText>
        <StatusNote spacing={56}>
          <b>Status.</b> The Foundation is used within Academy programmes. It is not sold separately
          and cannot be downloaded. Final titles and editorial content of the collection are being
          harmonised. The images on this page are design mockups, not the final documents. A Classic
          Longboard guide is in preparation and is not yet available.
        </StatusNote>
      </Section>
      <ClosingNote
        title="Learn with the Academy."
        lead="The Foundation comes to life in the sessions with your coach."
      >
        <Button href="/academy" arrow>
          Imsouane Surf Academy
        </Button>
        <TextLink href="/surfrevive">Discover SurfRevive</TextLink>
      </ClosingNote>
      <MobileBookBar href="/academy">Surf Academy</MobileBookBar>
    </>
  );
}
