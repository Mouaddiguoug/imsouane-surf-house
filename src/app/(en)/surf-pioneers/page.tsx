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
  title: "Surf Pioneers · Our Surf Story · Imsouane Surf House",
  description:
    "Our Surf Story: the early days of surfing in Imsouane, a founder's journey, and what we pass on.",
};

export default function SurfPioneersPage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/gl-hero.webp",
          alt: "A longboarder riding a long line in the bay of Imsouane today",
          mobileSrc: "/img/gl-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9404,
        }}
        eyebrow="Imsouane · The People · Surf Pioneers"
        title="Our Surf Story"
        lead="The wave brings us here. The place makes us want to stay."
        low
      >
        <Button href="#early-days">Read the story</Button>
      </PageHero>
      <Separator />
      <Section labelledBy="h-pi" flush>
        <SectionHeading kick="Surf Pioneers" title="Three chapters, one story." titleId="h-pi">
          <Lead>
            The story of surfing in Imsouane belongs first to those who lived it. We tell it in
            three chapters: the early days, a founder's journey, and what we pass on.
          </Lead>
        </SectionHeading>
        <ChapterNav
          label="Chapters"
          chapters={[
            {
              href: "#early-days",
              number: "01",
              title: "The Early Days",
              text: "The first surfers of Imsouane.",
            },
            {
              href: "#founders-journey",
              number: "02",
              title: "A Founder's Journey",
              text: "Taoufik's path to the house.",
            },
            {
              href: "#passing-it-on",
              number: "03",
              title: "Passing It On",
              text: "What we pass on to the next generations.",
            },
          ]}
        />
      </Section>
      <Separator />
      <ChapterTitle
        id="early-days"
        number="Chapter 01"
        title="The Early Days"
        text="Told by those who lived it."
      />
      <Section label="The Early Days" style={{ paddingTop: 24 }}>
        <div className="mx c">
          <Lead>
            The first surfers of Imsouane, local pioneers and travellers, wrote the beginning of
            this story.
          </Lead>
          <Lead>
            This chapter belongs to them. We are gathering it with them, through their words, their
            memories and their photographs, so that it is told by those who lived it, never in their
            place.
          </Lead>
        </div>
        <SubHeading kick="From our archives" title="The early albums." spacing={64} />
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="full">
            <ArchivePhoto
              src="/img/ar-wave.webp"
              alt="A right peeling through the bay, fishing boats behind"
            />
          </ArchiveRow>
          <ArchiveRow layout="landscapes">
            <ArchivePhoto
              src="/img/ar-crew.webp"
              alt="Surfing friends on a terrace above the bay"
            />
            <ArchivePhoto src="/img/ar-car.webp" alt="An old car in the village street" />
          </ArchiveRow>
          <ArchiveRow layout="wide-left">
            <ArchivePhoto
              src="/img/ar-harbour.webp"
              alt="The blue boats of the harbour, seen from above"
            />
            <ArchivePhoto
              src="/img/ar-trip.webp"
              alt="Friends on a surf trip, not far from Imsouane"
            />
          </ArchiveRow>
          <ArchiveRow layout="full">
            <ArchivePhoto src="/img/ar-lighthouse.webp" alt="The lighthouse above the point" />
          </ArchiveRow>
        </PhotoArchive>
        <StatusNote spacing={56}>
          Chapter in progress. If you surfed here in the early days, or have photos and memories to
          share, write to us.
        </StatusNote>
        <CenteredAction spacing={26}>
          <Button
            href="https://wa.me/212688144646?text=Hello%21%20I%20have%20memories%20of%20surfing%20in%20Imsouane%20in%20the%20early%20days."
            variant="outline"
            arrow
          >
            Share a memory
          </Button>
        </CenteredAction>
      </Section>
      <Separator />
      <ChapterTitle
        id="founders-journey"
        number="Chapter 02"
        title="A Founder's Journey"
        text="A surfer first."
      />
      <Section labelledBy="h-fj" flush>
        <PhotoText
          image={{
            src: "/img/sp-founder.webp",
            alt: "Taoufik in a wetsuit, smiling by the ocean, a surfboard beside him",
          }}
          kick="Taoufik Aboutaleb"
          title="From the bay of his childhood to a house of his own."
          titleId="h-fj"
        >
          <Body>
            Taoufik discovered the joys of Imsouane as a child. Years later, after a career as an
            engineer, he chose to live his passion by the ocean.
          </Body>
        </PhotoText>
      </Section>
      <Section label="Taoufik Aboutaleb" flush>
        <Quote by="Taoufik Aboutaleb, founder" className="fquote rv">
          “Some childhood joys never fade. Imsouane gave me mine. In building this house, I wanted
          to share what this village awakened in me, and to find again, in the smiles of those I
          welcome, a little of the joy of my early years.”
        </Quote>
        <QuoteGrid layout="pair">
          <Quote by="Taoufik, in an interview">“I like what I do and I do what I like.”</Quote>
          <Quote by="Taoufik, in an interview">“It is part of me that I share.”</Quote>
        </QuoteGrid>
        <SubHeading
          kick="Building the house"
          title="From the first stones to the first guests."
          spacing={88}
        />
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="date-right">
            <ArchivePhoto
              src="/img/hs-found.webp"
              alt="The foundations, as the work began"
              caption={false}
            />
            <ArchiveDate year="Before 2012">The foundations, as the work began</ArchiveDate>
          </ArchiveRow>
          <ArchiveRow layout="date-left">
            <ArchiveDate year="2012">
              The opening night, the first evening we welcomed guests
            </ArchiveDate>
            <ArchivePhoto
              src="/img/hs-open.webp"
              alt="The opening night, the first evening we welcomed guests"
              caption={false}
            />
          </ArchiveRow>
          <ArchiveRow layout="wide-right">
            <ArchivePhoto src="/img/hs-2013.webp" alt="The house from the street" year="2013" />
            <ArchivePhoto src="/img/hs-entry.webp" alt="The entrance and its first surf rack" />
          </ArchiveRow>
          <ArchiveRow layout="landscapes">
            <ArchivePhoto
              src="/img/hs-breakfast.webp"
              alt="The very first breakfast, a prototype before serving guests"
            />
            <ArchivePhoto
              src="/img/hs-roof.webp"
              alt="The rooftop, before the renovation"
              year="Before 2018"
            />
          </ArchiveRow>
          <ArchiveRow layout="portraits">
            <ArchivePhoto
              src="/img/wk-wall.webp"
              alt="The old layout comes down, with a goodbye on the wall"
              year="2018"
            />
            <ArchivePhoto
              src="/img/wk-ladder.webp"
              alt="The works begin by taking the old house apart"
              year="2018"
            />
          </ArchiveRow>
        </PhotoArchive>
        <p
          className="c rv"
          style={{ marginTop: 32, fontFamily: "var(--serif)", fontSize: 22, color: "var(--deep)" }}
        >
          The rooftop is still where the day begins.{" "}
          <TextLink
            href="/original-stays#rooftop"
            style={{ fontFamily: "var(--sans,inherit)", fontSize: 13, marginLeft: 10 }}
          >
            See the rooftop today →
          </TextLink>
        </p>
        <SubHeading kick="Taoufik's album" spacing={96} />
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="full">
            <ArchivePhoto
              src="/img/tf-carry.webp"
              alt="Taoufik carrying a board through the village"
            />
          </ArchiveRow>
          <ArchiveRow layout="portraits">
            <ArchivePhoto
              src="/img/tf-long.webp"
              alt="Taoufik and his longboard on the village road"
            />
            <ArchivePhoto src="/img/tf-shack.webp" alt="Taoufik in his wetsuit, by a surf shack" />
          </ArchiveRow>
          <ArchiveRow layout="wide-left">
            <ArchivePhoto
              src="/img/tf-barrel.webp"
              alt="Taoufik, deep in a wave, under the first logo of the house"
            />
            <ArchivePhoto src="/img/ar-pov.webp" alt="Taoufik's view from the board" />
          </ArchiveRow>
          <ArchiveRow layout="full">
            <ArchivePhoto src="/img/tf-evening.webp" alt="Taoufik on a wave in the evening light" />
          </ArchiveRow>
          <ArchiveRow layout="trio">
            <ArchivePhoto src="/img/tf-wave.webp" alt="Taoufik on a long right" />
            <ArchivePhoto
              src="/img/tf-bikes.webp"
              alt="Taoufik and friends, ready for a dirt-bike ride"
            />
            <ArchivePhoto src="/img/tf-friends.webp" alt="Taoufik among friends" />
          </ArchiveRow>
        </PhotoArchive>
        <p
          className="c rv"
          style={{ marginTop: 32, fontFamily: "var(--serif)", fontSize: 22, color: "var(--deep)" }}
        >
          The bay is still the same. Paddle out with us.{" "}
          <TextLink
            href="/academy"
            style={{ fontFamily: "var(--sans,inherit)", fontSize: 13, marginLeft: 10 }}
          >
            Surf with the Academy →
          </TextLink>
        </p>
      </Section>
      <Section labelledBy="h-lg" flush>
        <PhotoText
          image={{
            src: "/img/hs-logo.webp",
            alt: "The first logo of Imsouane Surf House over a green wave, with the line « Une vague parfaite pour votre initiation »",
          }}
          kick="Our first logo"
          title="A board in a kaleidoscope."
          titleId="h-lg"
          reverse
        >
          <Body>
            One day, Taoufik looked at a surfboard through a kaleidoscope, the little toy with a
            lens. The board multiplied and turned into flowers, again and again.
          </Body>
          <Body>
            He took one of those flowers and cut it in half. That half-flower became the first logo
            of the house.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <ChapterTitle
        id="passing-it-on"
        number="Chapter 03"
        title="Passing It On"
        text="The link between our past and our future."
      />
      <Section label="Passing It On" style={{ paddingTop: 24 }}>
        <div className="mx c">
          <Lead>
            What began as a personal passion became a shared story: the house, the travellers it
            welcomes, the friendships that come back year after year.
          </Lead>
          <Lead>
            Today, we pass it on through our Surf Academy, with care for people as much as for the
            ocean.
          </Lead>
        </div>
        <figure className="rv" style={{ maxWidth: 420, margin: "56px auto 0" }}>
          <Photo
            src="/img/tr-daughter.webp"
            alt="Taoufik's daughter standing on a surfboard on the sand, with the surf coach of the house at the time"
            reveal={false}
            style={{ aspectRatio: "4/5" }}
          />
          <figcaption className="note c" style={{ marginTop: 12 }}>
            Taoufik's daughter on her board, with our surf coach of the time. She was learning
            already.
          </figcaption>
        </figure>
        <QuoteGrid layout="pair">
          <Quote by="Taoufik, in an interview">“To grow a seed, a seed of love.”</Quote>
          <Quote by="Taoufik, about the volunteers">
            “We give them trust from the very beginning, and they trust us.”
          </Quote>
        </QuoteGrid>
        <div className="acts rv" style={{ justifyContent: "center", marginTop: 40 }}>
          <Button href="/academy" variant="outline" arrow>
            Imsouane Surf Academy
          </Button>
          <TextLink href="/companion">Your Companion</TextLink>
        </div>
      </Section>
      <Separator />
      <ClosingNote
        kick="Our Surf Story"
        title={
          <>
            Come and write
            <br />
            <i>the next chapter with us.</i>
          </>
        }
      >
        <BookButton arrow>Book your stay</BookButton>
        <TextLink href="/imsouane#the-people">Imsouane</TextLink>
      </ClosingNote>
      <MobileBookBar>Book your stay</MobileBookBar>
    </>
  );
}
