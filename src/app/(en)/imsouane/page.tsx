import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, PhotoCard, TextCard } from "@/components/sections/Cards";
import { ChapterNav, ChapterTitle } from "@/components/sections/Chapters";
import { Faq } from "@/components/sections/Faq";
import { ClosingHero, PageHero } from "@/components/sections/PageHero";
import { ArchivePhoto, ArchiveRow, PhotoArchive } from "@/components/sections/PhotoArchive";
import { PhotoText } from "@/components/sections/PhotoText";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { BookButton } from "@/components/ui/BookButton";
import { Button, TextLink } from "@/components/ui/links";
import { Body, CenteredAction, Lead, Note, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Imsouane · The Place · Imsouane Surf House",
  description:
    "Imsouane, a fishing village on Morocco's Atlantic coast: the longest right in North Africa, the harbour, Amazigh roots and how to get here.",
};

export default function ImsouanePage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/ims-hero.webp",
          alt: "The bay of Imsouane seen from the cliffs, long lines of swell rolling in",
          mobileSrc: "/img/ims-hero-m.webp",
          ratio: 1.7787,
          mobileRatio: 0.9395,
        }}
        eyebrow="Imsouane · The Place"
        title={
          <>
            Here, the ocean
            <br />
            <i>sets the rhythm.</i>
          </>
        }
        lead="A working harbour, long Atlantic waves and Amazigh roots. Come for the ocean, take time for the people."
        low
      >
        <BookButton>Book your stay</BookButton>
      </PageHero>
      <Separator />
      <Section labelledBy="h-intro" flush>
        <SectionHeading
          kick="More than a surf spot"
          title="A village with the ocean at its heart."
          titleId="h-intro"
        >
          <Lead>
            Imsouane is a fishing village where the harbour and the waves share the same headland.
            The open bay, the small streets and the rocky hills belong to one landscape. The ocean
            sets the pace here, but it doesn't tell the whole story.
          </Lead>
        </SectionHeading>
        <ChapterNav
          label="Chapters"
          chapters={[
            {
              href: "#the-ocean",
              number: "01",
              title: "The Ocean",
              text: "The waves, the coast and what we protect.",
            },
            {
              href: "#the-village",
              number: "02",
              title: "The Village",
              text: "Daily life and the road that brings you here.",
            },
            {
              href: "#the-people",
              number: "03",
              title: "The People",
              text: "Amazigh roots and the life of the harbour.",
            },
          ]}
        />
      </Section>
      <Separator />
      <ChapterTitle
        id="the-ocean"
        number="Chapter 01"
        title="The Ocean"
        text="Long lines, changing moods."
      />
      <Section id="bays-waves" labelledBy="h-bw" flush>
        <PhotoText
          image={{
            src: "/img/ims-waves.webp",
            alt: "Two surfers sitting on the rocks, watching the waves roll into the bay",
          }}
          kick={"Bays & Waves"}
          title="The longest right in North Africa."
          titleId="h-bw"
        >
          <Body>
            In the bay, the wave peels along the point for rides of up to two minutes. On the right
            day, it leaves room to find your balance, work on your line and enjoy the glide.
          </Body>
          <Body>
            Around the headland, three breaks, three characters. Where you paddle out depends on the
            day and on your level.
          </Body>
        </PhotoText>
      </Section>
      <Section label="The Bay, Cathedral, The Reef" flush>
        <CardGrid columns={3} className="spots">
          <PhotoCard tag="01 · The long line" title="The Bay" keywords="Flow · Patience · Rhythm">
            A long right-hand point break, loved by longboarders and learning surfers. It can be
            crowded, with sand and rocks underneath, and not every day is a beginner day.
          </PhotoCard>
          <PhotoCard
            tag="02 · The open ocean"
            title="Cathedral"
            keywords="Energy · Reading · Respect"
          >
            The ocean-facing side of Imsouane, more exposed to swell, with beach and point waves.
            Some sections are for experienced surfers only.
          </PhotoCard>
          <PhotoCard
            tag="03 · The technical break"
            title="The Reef"
            keywords="Knowledge · Caution · Timing"
          >
            A rocky, demanding break. For experienced surfers only, and never a place to learn.
          </PhotoCard>
        </CardGrid>
        <Note centered>
          No wave is safe in every condition. Check the swell, the tide and the wind, respect other
          surfers, and ask a coach before paddling out.
        </Note>
        <CenteredAction spacing={22}>
          <TextLink href="/academy">Learn with the Academy →</TextLink>
        </CenteredAction>
      </Section>
      <Separator />
      <Section id="ocean-life" labelledBy="h-ol" flush>
        <PhotoText
          image={{
            src: "/img/ims-ocean.webp",
            alt: "A guest leaning on a balcony rail, looking out at the bay",
          }}
          kick="Ocean Life"
          title="A coast worth protecting."
          titleId="h-ol"
          reverse
        >
          <Body>
            Beyond the breaks, the coast belongs to birds and coastal habitats. Understanding them
            is another way of learning to respect this place.
          </Body>
          <Body>
            The endangered northern bald ibis has important habitats along the nearby Atlantic
            coast, notably around Tamri. It's wildlife to protect, not a sighting we can promise:
            never approach birds or nesting areas.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <ChapterTitle
        id="the-village"
        number="Chapter 02"
        title="The Village"
        text="A rhythm set by the sea."
      />
      <Section id="village-life" labelledBy="h-vl" flush>
        <PhotoText
          image={{
            src: "/img/ims-village.webp",
            alt: "Fried calamari on a blue-painted table in the village",
          }}
          kick="Village Life"
          title="A living village, not just a view."
          titleId="h-vl"
        >
          <Body>Small streets, local restaurants and days that follow the conditions at sea.</Body>
          <Body>
            Take a walk, enjoy a fish meal in the village and support the people who live here.
            Imsouane is their home before it is a destination.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section id="getting-here" labelledBy="h-gh" flush>
        <SectionHeading kick="Getting Here" title="How to get to Imsouane." titleId="h-gh">
          <Lead>
            Imsouane lies on the Atlantic coast road between Agadir and Essaouira. The final
            approach leaves the main road and runs down towards the village and the bay.
          </Lead>
        </SectionHeading>
        <CardGrid columns={3} className="howto">
          <TextCard
            title="By car"
            text="Follow the coast road towards Imsouane, then the road down to the bay. Use up-to-date navigation for your journey."
          />
          <TextCard
            title="Without a car"
            text="Public and shared transport changes. Check the services before you travel, and plan a taxi or a transfer for the last stretch."
          />
          <TextCard
            title="Before you leave"
            text="Write to us for the right meeting point and arrival details. Any transfer, its price and its availability are confirmed with you first."
          />
        </CardGrid>
        <CenteredAction spacing={36}>
          <Button href="https://wa.me/212688144646" variant="outline" arrow>
            Ask for arrival details
          </Button>
        </CenteredAction>
      </Section>
      <Separator />
      <ChapterTitle
        id="the-people"
        number="Chapter 03"
        title="The People"
        text="The village is home to the people you meet here."
      />
      <Section id="amazigh-roots" labelledBy="h-ar">
        <SectionHeading kick="Amazigh Roots" title="A living culture." titleId="h-ar">
          <Lead>
            The Souss-Massa region is home to a living Amazigh heritage. We share what we know with
            care, without turning culture into a show.
          </Lead>
        </SectionHeading>
        <CardGrid columns={3}>
          <TextCard
            tag="01 · Language"
            title="Tachelhit"
            text="An Amazigh language of the Souss, carried through daily conversation, family life and generations of speakers."
          />
          <TextCard
            tag="02 · Everyday life"
            title="Everyday knowledge"
            text="Culture also lives in the way people work, cook, welcome guests and pass knowledge from one generation to the next."
          />
          <TextCard
            tag="03 · Our approach"
            title="Respect comes first"
            text="Listen, ask before taking a portrait, and remember that the village is home to the people you meet."
          />
        </CardGrid>
      </Section>
      <Separator />
      <Section id="the-fishermen" labelledBy="h-fi" flush>
        <PhotoText
          image={{
            src: "/img/fi-beach.webp",
            alt: "Two fishermen walking along the beach with their rods, followed by dogs",
          }}
          kick="The Fishermen"
          title="The harbour and the rocks, every day."
          titleId="h-fi"
          reverse
        >
          <Body>
            The blue boats and the harbour are part of working life in Imsouane. Nets are prepared,
            boats come and go, and the day often follows the sea.
          </Body>
          <Body>Others fish with a rod, from the beach and the rocks, from dawn to sunset.</Body>
          <Body>
            At the harbour, give the crews room to work, follow any local access rules, and always
            ask before photographing someone.
          </Body>
          <Note
            style={{
              marginTop: 18,
              letterSpacing: ".14em",
              textTransform: "uppercase",
              fontSize: 11,
            }}
          >
            Archive photos
          </Note>
        </PhotoText>
      </Section>
      <Section label="The Fishermen" flush>
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="landscapes">
            <ArchivePhoto src="/img/fi-hood.webp" alt="A fisherman and his long rod" />
            <ArchivePhoto src="/img/fi-tide.webp" alt="A fisherman crossing the wet rocks" />
          </ArchiveRow>
          <ArchiveRow layout="landscapes">
            <ArchivePhoto src="/img/fi-rocks.webp" alt="Three fishermen on the rocks" />
            <ArchivePhoto src="/img/fi-sunset.webp" alt="Fishing from the rocks at sunset" />
          </ArchiveRow>
        </PhotoArchive>
      </Section>
      <Section id="surf-pioneers" labelledBy="h-sp" flush>
        <SectionHeading kick="Surf Pioneers" title="Our Surf Story." titleId="h-sp">
          <Lead>
            Who first paddled out in this bay, what it gave one surfer for life, and what we pass on
            today.
          </Lead>
          <p className="rv" style={{ marginTop: 26 }}>
            <Button href="/surf-pioneers" variant="outline" arrow>
              Read the story
            </Button>
          </p>
        </SectionHeading>
      </Section>
      <Separator />
      <Faq
        kick="Good to know"
        title="Before you come"
        items={[
          {
            question: "Is Imsouane only for surfers?",
            answer:
              "No. The harbour, the coastal walks, local food and the rhythm of the village are part of the experience, even if you never take a board into the water.",
          },
          {
            question: "Can beginners surf The Bay?",
            answer:
              "On the right days, yes. There can be rocks, crowds and changing swell, so a coach checks the conditions before anyone goes in.",
          },
          {
            question: "Can I visit the harbour?",
            answer:
              "Yes, as long as you respect the working space. Give the fishermen room and ask people before photographing them.",
          },
          {
            question: "Will I see the northern bald ibis?",
            answer:
              "Maybe, but it's never guaranteed. Its habitat is protected: keep your distance from birds and nesting areas.",
          },
          {
            question: "Can you help me reach the house?",
            answer:
              "Yes. Write to us before you travel for arrival guidance. Any transfer is confirmed individually, with its price.",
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
        eyebrow="Imsouane"
        title={
          <>
            Come for the ocean.
            <br />
            Feel at home.
          </>
        }
        lead="The bay, the village and the house, at your own rhythm."
      >
        <BookButton>Book your stay</BookButton>
        <TextLink href="/academy">Surf Academy</TextLink>
      </ClosingHero>
      <MobileBookBar>Book your stay</MobileBookBar>
    </>
  );
}
