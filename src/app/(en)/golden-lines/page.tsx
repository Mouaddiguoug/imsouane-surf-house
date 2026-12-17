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
    "Golden Lines: classic longboarding with Imsouane Surf Academy, held only in occasional editions in the bay of Imsouane.",
};

export default function GoldenLinesPage() {
  return (
    <>
      <p className="archive" role="note">
        Archive · Golden Lines is postponed: the first edition is not yet scheduled. This page is
        kept in the prototype archive and is not linked from the site.
      </p>
      <PageHero
        image={{
          src: "/img/gl-hero.webp",
          alt: "A longboarder trimming along a long line in the bay of Imsouane",
          mobileSrc: "/img/gl-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9404,
        }}
        eyebrow="Imsouane Surf Academy"
        title="Golden Lines"
        lead="Classic Longboard"
        low
      >
        <Button href="https://wa.me/212688144646?text=Hello%21%20I%20would%20like%20to%20hear%20about%20the%20next%20Golden%20Lines%20edition.">
          Hear about the next edition
        </Button>
      </PageHero>
      <Separator />
      <Section labelledBy="h-gp" flush>
        <PhotoText
          image={{
            src: "/img/gl-rider.webp",
            alt: "A surfer on the beach carrying a pink longboard",
          }}
          kick="The spirit"
          title="Become one with the wave."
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
            Feel its rhythm. Play with every section. Savour every moment.
          </Lead>
          <Lead>
            The freedom, elegance and playful approach to surfing that defined the golden era of
            longboarding.
          </Lead>
          <Lead>
            At Imsouane Surf Academy, we created Golden Lines to share that spirit: the long, gentle
            lines of the bay, a board that glides, and time to enjoy every wave.
          </Lead>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-gi" flush>
        <PhotoText
          image={{
            src: "/img/gl-board.webp",
            alt: "A painted longboard against the front of the house",
          }}
          kick="Identity"
          title="A classic longboard event, in editions."
          titleId="h-gi"
          reverse
        >
          <Body>
            A classic longboard event package, taught by Imsouane Surf Academy and held only in
            occasional editions. Each edition announces its own dates and programme.
          </Body>
          <ul className="ilist" style={{ gridTemplateColumns: "1fr" }}>
            <li className="rv">
              <b>Editions only</b> — Not available all year.
            </li>
            <li className="rv">
              <b>Classic longboard</b> — Trim, footwork and wave reading.
            </li>
            <li className="rv">
              <b>Academy coaching</b> — With Imsouane Surf Academy.
            </li>
            <li className="rv">
              <b>Announced per edition</b> — Dates, duration and programme.
            </li>
          </ul>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-gw" flush>
        <SectionHeading kick="Who it is for" title="Surfers drawn to the glide." titleId="h-gw" />
        <CardGrid columns={3}>
          <TextCard
            tag="01"
            title="Longboarders"
            text="Who want to refine their footwork and find more flow on the board."
          />
          <TextCard
            tag="02"
            title="Surfers in search of style"
            text="For whom elegance and timing matter as much as the number of waves."
          />
          <TextCard
            tag="03"
            title="Curious about the golden era"
            text="Who want to understand the culture behind the Classic Longboard."
          />
        </CardGrid>
        <Note centered>The level required is set for each edition and shown with it.</Note>
      </Section>
      <Separator />
      <Section labelledBy="h-gs" flush>
        <SectionHeading
          kick={"Skills & techniques"}
          title="The elements of the classic style."
          titleId="h-gs"
        />
        <Steps
          small
          items={[
            { number: "01", title: "Trim", text: "Finding the board's line and letting it glide." },
            {
              number: "02",
              title: "Footwork",
              text: "Moving along the board with control and rhythm.",
            },
            {
              number: "03",
              title: "Wave reading",
              text: "Choosing sections and timing on the long lines of the bay.",
            },
            {
              number: "04",
              title: "Flow & style",
              text: "Linking movements with ease, in the spirit of the golden era.",
            },
          ]}
        />
        <Note centered>The detailed programme is announced with each edition.</Note>
      </Section>
      <Separator />
      <Section labelledBy="h-gc" flush>
        <div className="grid2" style={{ marginTop: 0 }}>
          <div>
            <Kicker>Coaching</Kicker>
            <h2 className="h2 rv" id="h-gc" style={{ textAlign: "left" }}>
              Coaching shaped around you.
            </h2>
            <Body>
              Golden Lines is taught by Imsouane Surf Academy, with its commitments: safety first
              and one coach for four surfers at most.
            </Body>
            <Body>
              Your coach starts from what you can really do, adapts the exercises to you and helps
              you work on your own style.
            </Body>
          </div>
          <div>
            <Kicker>Video analysis</Kicker>
            <h2 className="h2 rv" style={{ textAlign: "left" }}>
              Seeing your own lines.
            </h2>
            <Body>
              At the Academy, video analysis is used in the programmes concerned: you observe your
              technique, identify what to improve and receive individual corrections. Whether an
              edition includes video analysis is announced with that edition.
            </Body>
          </div>
        </div>
      </Section>
      <Separator />
      <Section id="editions" labelledBy="h-ge" flush>
        <SectionHeading
          kick="Editions"
          title="The next edition will be announced here."
          titleId="h-ge"
        >
          <Lead>
            Golden Lines runs only in occasional editions. Each edition is announced with its dates,
            duration, level, programme and price.
          </Lead>
        </SectionHeading>
        <StatusNote centered spacing={36}>
          No edition is announced at the moment.
        </StatusNote>
        <CenteredAction spacing={28}>
          <Button
            href="https://wa.me/212688144646?text=Hello%21%20I%20would%20like%20to%20hear%20about%20the%20next%20Golden%20Lines%20edition."
            variant="outline"
            arrow
          >
            Hear about the next edition
          </Button>
        </CenteredAction>
      </Section>
      <Separator />
      <Faq
        kick="Good to know"
        title="Before you come"
        items={[
          {
            question: "Is Golden Lines available all year?",
            answer:
              "No. It is held only in occasional editions. Each edition announces its dates and duration.",
          },
          {
            question: "How is it different from SurfRevive?",
            answer:
              "Golden Lines is an event dedicated to classic longboarding, in editions. SurfRevive is a seven-night Surf & Yoga programme.",
          },
          {
            question: "What level do I need?",
            answer: "The level is set for each edition and shown with it.",
          },
          {
            question: "How do I hear about the next edition?",
            answer:
              "Write to us on WhatsApp. We will let you know when the next edition is announced.",
          },
        ]}
      />
      <Separator />
      <ClosingHero
        image={{
          src: "/img/bay.webp",
          alt: "The bay of Imsouane",
          mobileSrc: "/img/bay-m.webp",
          ratio: 1.4971,
          mobileRatio: 0.8977,
        }}
        eyebrow="Golden Lines"
        title="Be there for the next edition."
        lead="Editions are announced with their dates, programme and price."
      >
        <Button href="https://wa.me/212688144646?text=Hello%21%20I%20would%20like%20to%20hear%20about%20the%20next%20Golden%20Lines%20edition.">
          Hear about the next edition
        </Button>
        <TextLink href="/academy">Back to the Academy</TextLink>
      </ClosingHero>
      <MobileBookBar href="https://wa.me/212688144646?text=Hello%21%20I%20would%20like%20to%20hear%20about%20the%20next%20Golden%20Lines%20edition.">
        Hear about the next edition
      </MobileBookBar>
    </>
  );
}
