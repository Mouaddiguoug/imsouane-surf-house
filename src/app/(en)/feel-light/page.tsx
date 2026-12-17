import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, PhotoCard } from "@/components/sections/Cards";
import { ClosingHero, PageHero } from "@/components/sections/PageHero";
import { PhotoText } from "@/components/sections/PhotoText";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Principles, Steps } from "@/components/sections/lists";
import { Button, TextLink } from "@/components/ui/links";
import { Body, Kicker, Note, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Feel Light · Movement, breathing, yoga and recovery · Imsouane Surf House",
  description:
    "Feel Light, the well-being approach of Imsouane Surf House: yoga, mobility, breathing and recovery alongside surfing. Included in SurfRevive, optional with Original Stays.",
};

export default function FeelLightPage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/fl-medit.webp",
          alt: "Guests meditating on the rooftop in the low sun",
          mobileSrc: "/img/fl-medit-m.webp",
          ratio: 1.4995,
          mobileRatio: 0.9,
        }}
        eyebrow="Feel Light"
        title={
          <>
            Move. Breathe.
            <br />
            <i>Feel lighter.</i>
          </>
        }
        lead="Movement, breathing, yoga and recovery, in the rhythm of the ocean."
        low
      >
        <Button href="/upgrade">Add Feel Light to your stay</Button>
      </PageHero>
      <Separator />
      <Section labelledBy="h-fs" flush>
        <PhotoText
          image={{
            src: "/img/fl-rest.webp",
            alt: "Guests resting together outdoors near Imsouane",
          }}
          kick="The spirit"
          title="A balance between activity and recovery."
          titleId="h-fs"
        >
          <Body>
            Feel Light is our approach to well-being: movement, breathing, yoga and recovery.
          </Body>
          <Body>
            At the house, days in the water alternate with time to stretch, to breathe and to rest.
            We take the time to live and to appreciate simple moments, in the rhythm of the waves,
            the tides and the natural light.
          </Body>
        </PhotoText>
      </Section>
      <Section labelledBy="h-fp">
        <SectionHeading kick="Our principles" title="Four simple things." titleId="h-fp" />
        <Principles
          items={[
            { title: "Move", text: "Mobility and gentle movement, to keep the body free." },
            { title: "Breathe", text: "Breathing, to calm the mind and find your rhythm." },
            { title: "Recover", text: "Rest and recovery, as much a part of progress as effort." },
            { title: "Slow down", text: "Time to live, to breathe and to enjoy simple moments." },
          ]}
        />
      </Section>
      <Separator />
      <Section id="yoga" labelledBy="h-fy" flush>
        <SectionHeading kick={"Yoga & Movement"} title="Morning and afternoon." titleId="h-fy" />
        <CardGrid columns={2}>
          <PhotoCard
            image={{
              src: "/img/fl-guide.webp",
              alt: "A teacher guiding a guest into an assisted posture on the rooftop",
              position: "50% 38%",
            }}
            tag="Morning"
            title="Morning Yoga"
          >
            To start the day: wake the body up, open the joints and settle the breath before the
            ocean.
          </PhotoCard>
          <PhotoCard
            image={{
              src: "/img/fl-breath.webp",
              alt: "A teacher leading a relaxation session, guests lying on their mats",
              position: "50% 82%",
            }}
            tag="Afternoon"
            title="Afternoon Yoga"
          >
            After the water: stretch, breathe and recover as the light softens.
          </PhotoCard>
        </CardGrid>
        <Note centered>
          Times follow the week's planning and the tides. They are confirmed at the house. The
          postures shown are examples, not a requirement.
        </Note>
      </Section>
      <Separator />
      <Section id="recovery" labelledBy="h-fc" flush>
        <SectionHeading
          kick={"Mobility & Recovery"}
          title="Why yoga and surfing go together."
          titleId="h-fc"
        />
        <Steps
          items={[
            {
              number: "1",
              title: "Mobility",
              text: "More freedom of movement for paddling and the take-off.",
            },
            { number: "2", title: "Balance", text: "A better sense of your body on the board." },
            {
              number: "3",
              title: "Breathing",
              text: "Calm and control, in the water and out of it.",
            },
            { number: "4", title: "Recovery", text: "Muscles that recover between sessions." },
          ]}
        />
        <Note centered>
          Yoga and recovery time complement technical work; they do not replace practice in the
          ocean.
        </Note>
      </Section>
      <Separator />
      <Section labelledBy="h-fsr" flush>
        <div className="grid2" style={{ marginTop: 0 }}>
          <div className="vol">
            <Kicker>In SurfRevive</Kicker>
            <h2 className="h2 rv" id="h-fsr" style={{ textAlign: "left" }}>
              Four hours of yoga in your week.
            </h2>
            <Body>
              SurfRevive includes four yoga sessions of one hour, spread over the week. One of them
              takes place on Wednesday, the day of active recovery without coached surfing.
            </Body>
            <p className="rv" style={{ marginTop: 22 }}>
              <TextLink href="/surfrevive">Discover SurfRevive →</TextLink>
            </p>
          </div>
          <div className="vol">
            <Kicker>With Original Stays</Kicker>
            <h2 className="h2 rv" style={{ textAlign: "left" }}>
              Yoga, if you want it.
            </h2>
            <Body>
              With Original Stays, yoga classes are optional. Add them when you book, or later with
              Upgrade your stay.
            </Body>
            <Body>
              The classes available for your dates, and their prices, are confirmed with you before
              anything is added.
            </Body>
            <p className="rv" style={{ marginTop: 22 }}>
              <TextLink href="/upgrade">Upgrade your stay →</TextLink>
            </p>
          </div>
        </div>
      </Section>
      <Separator />
      <ClosingHero
        image={{
          src: "/img/fl-hero.webp",
          alt: "A guest on the terrace facing the low sun",
          mobileSrc: "/img/fl-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9395,
        }}
        eyebrow="Feel Light"
        title="Feel lighter."
        lead="Yoga is included in SurfRevive and optional with Original Stays."
      >
        <Button href="/surfrevive">Discover SurfRevive</Button>
        <TextLink href="/original-stays">See Original Stays</TextLink>
      </ClosingHero>
      <MobileBookBar>Book your stay</MobileBookBar>
    </>
  );
}
