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
  title: "Soul Life · Life at Imsouane Surf House since 2012",
  description:
    "Soul Life: everyday life at Imsouane Surf House since 2012. Sunset Tea, Society Sunset, shared tables, encounters and the Surf & Soul philosophy.",
};

export default function SoulLifePage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/sl-hero.webp",
          alt: "Two generations sharing Moroccan tea in the garden of the house",
          mobileSrc: "/img/sl-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.8,
        }}
        eyebrow={"Soul Life · Surf & Soul"}
        title={
          <>
            Life is better
            <br />
            <i>together.</i>
          </>
        }
        lead="A house on the bay of Imsouane, since 2012."
        low
      >
        <BookButton>Book your stay</BookButton>
      </PageHero>
      <Separator />
      <Section id="our-story" labelledBy="h-lh" flush>
        <PhotoText
          image={{
            src: "/img/gl-board.webp",
            alt: "The front of the house, with a painted longboard against the wall",
          }}
          kick="Our Story"
          title="A house, not a hotel."
          titleId="h-lh"
        >
          <Body>
            Our house is not simply a place to sleep after a day of surfing. It is a place of
            encounters, of exchange and discovery, of reconnecting with yourself, with others and
            with nature.
          </Body>
          <Body>Since 2012, every traveller has helped write the story of this house.</Body>
          <Body>
            Built first as a second home, the house opened its doors to travellers in 2012. In 2018,
            it was renovated to national and international tourism standards.
          </Body>
          <p className="rv" style={{ marginTop: 22 }}>
            <TextLink href="/surf-pioneers">Read our surf story →</TextLink>
          </p>
        </PhotoText>
      </Section>
      <Section labelledBy="h-yr" flush>
        <div className="mx c">
          <Kicker id="h-yr">Over the years</Kicker>
        </div>
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="full">
            <ArchivePhoto
              src="/img/yr-rooftop.webp"
              alt="Guests and team together on the rooftop"
            />
          </ArchiveRow>
          <ArchiveRow layout="wide-left">
            <ArchivePhoto src="/img/yr-chess.webp" alt="The rooftop lounge, chessboard ready" />
            <ArchivePhoto
              src="/img/yr-polaroid.webp"
              alt="A polaroid pinned on a wall of the house"
            />
          </ArchiveRow>
          <ArchiveRow layout="trio">
            <ArchivePhoto src="/img/yr-lounge.webp" alt="An evening of music in the living room" />
            <ArchivePhoto src="/img/yr-crew.webp" alt="One big crew photo" />
            <ArchivePhoto
              src="/img/yr-breakfast.webp"
              alt="A long breakfast table on the rooftop"
            />
          </ArchiveRow>
        </PhotoArchive>
        <SubHeading kick="Rooftop memories" spacing={56} />
        <PhotoArchive>
          <ArchiveRow layout="wide-left">
            <ArchivePhoto
              src="/img/yr-surfroof.webp"
              alt="Wetsuits drying in the sun, above the bay"
            />
            <ArchivePhoto src="/img/yr-oldroof.webp" alt="Friends on the rooftop" />
          </ArchiveRow>
        </PhotoArchive>
      </Section>
      <Separator />
      <Section labelledBy="h-lc" flush>
        <PhotoText
          image={{
            src: "/img/sl-garden.webp",
            alt: "Friends in the garden of the house with their surfboards",
          }}
          kick="Community"
          title="A house family."
          titleId="h-lc"
          reverse
        >
          <Body>
            Travellers, surfers and ocean lovers from different horizons meet here. Some friendships
            last long after the stay.
          </Body>
          <Body>We want everyone to feel free to be themselves, and at home.</Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section id="daily-rituals" labelledBy="h-lr" flush>
        <SectionHeading kick="Daily Rituals" title="Every day, every week." titleId="h-lr" />
        <div className="two" style={{ marginTop: 56 }}>
          <Photo src="/img/sl-tea.webp" alt="Two guests sharing tea in the garden" />
          <div>
            <p className="tag rv" style={{ color: "var(--clay-t)", fontSize: 13 }}>
              Every day
            </p>
            <h3 className="rv" style={{ fontSize: "clamp(34px,3.2vw,46px)", marginTop: 6 }}>
              Sunset Tea
            </h3>
            <Body>
              Moroccan tea, offered at sunset. A daily meeting point, as the light turns gold.
            </Body>
          </div>
        </div>
        <CardGrid columns={2}>
          <PhotoCard
            image={{
              src: "/img/sl-society.webp",
              alt: "Friends sharing a moment on the rooftop at sunset",
            }}
            tag="Saturday"
            title="Society Sunset"
          >
            Music on the rooftop, friends and the last light over the bay.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/sr-meal.webp", alt: "Guests gathered around dinner at the house" }}
            tag="Every evening"
            title="The shared table"
          >
            Meals that become moments of meeting and conversation.
          </PhotoCard>
        </CardGrid>
      </Section>
      <Separator />
      <Section labelledBy="h-lm" flush>
        <PhotoText
          image={{
            src: "/img/sl-talk.webp",
            alt: "Guests and the team gathered in front of the house",
          }}
          kick="Encounters"
          title="Time to slow down."
          titleId="h-lm"
        >
          <Body>
            Conversations in the garden, on the porch, around a tea. The freedom to slow down and to
            favour what you live over what you scroll.
          </Body>
          <Body>Leave with more than memories of waves: stories, encounters and emotions.</Body>
          <p className="rv" style={{ marginTop: 22 }}>
            <TextLink href="/companion">Your Companion →</TextLink>
          </p>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-ls" flush>
        <SectionHeading kick={"Surf & Soul"} title="Our philosophy, in ten words." titleId="h-ls" />
        <ValueList
          items={[
            {
              title: "Authenticity",
              text: "Keeping our identity, our roots and our authenticity.",
            },
            { title: "Human connection", text: "Encounters and exchanges between cultures." },
            {
              title: "Ocean connection",
              text: "A respectful relationship with the ocean and nature.",
            },
            {
              title: "Slow living",
              text: "Taking the time to live, to breathe and to enjoy simple moments.",
            },
            { title: "Freedom", text: "Respecting everyone's rhythm, wishes and personality." },
            {
              title: "Local culture",
              text: "Sharing Moroccan and Amazigh culture through daily life.",
            },
            { title: "Community", text: "A sense of belonging, beyond a simple stay." },
            { title: "Well-being", text: "A balance between activity, recovery and rest." },
            {
              title: "Responsible hospitality",
              text: "Supporting the local economy and respecting our environment.",
            },
            {
              title: "Shared moments",
              text: "Moments of sharing, at the heart of the experience.",
            },
          ]}
        />
      </Section>
      <Separator />
      <Section labelledBy="h-ll" flush>
        <PhotoText
          image={{
            src: "/img/sl-door.webp",
            alt: "A guest in front of an old blue door in Imsouane",
          }}
          kick="Rooted in Imsouane"
          title="A Moroccan and Amazigh identity."
          titleId="h-ll"
          reverse
        >
          <Body>
            An experience rooted in our territory, our culture and our values of hospitality.
          </Body>
          <Body>
            Discover Imsouane through its people, its traditions and its culture, in the rhythm of
            daily life: the village, the harbour, the bay.
          </Body>
          <p className="rv" style={{ marginTop: 22 }}>
            <TextLink href="/#imsouane">The bay and the village →</TextLink>
          </p>
        </PhotoText>
      </Section>
      <Separator />
      <ClosingHero
        image={{
          src: "/img/sl-end.webp",
          alt: "Friends smiling at sunset by the ocean",
          mobileSrc: "/img/sl-end-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9395,
        }}
        eyebrow="Soul Life"
        title="A place you want to come back to."
        lead="Come as a guest. Feel at home."
      >
        <Button href="/original-stays">See Original Stays</Button>
        <TextLink href="/surfrevive">Discover SurfRevive</TextLink>
      </ClosingHero>
      <MobileBookBar>Book your stay</MobileBookBar>
    </>
  );
}
