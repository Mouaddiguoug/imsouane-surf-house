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
    "Surfuel, the cooking of Imsouane Surf House: fresh, local and seasonal food, breakfast at the house, shared tables, Harbour to Table and Couscous Night.",
};

export default function SurfuelPage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/sf-hero.webp",
          alt: "Hands preparing fresh vegetables and fish for a tajine",
          mobileSrc: "/img/sf-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9404,
        }}
        eyebrow="Surfuel"
        title={
          <>
            Good food.
            <br />
            <i>Good energy.</i>
          </>
        }
        lead="Fresh, local and seasonal cooking, at a shared table."
      >
        <BookButton>Book your stay</BookButton>
      </PageHero>
      <Separator />
      <Section labelledBy="h-sp" flush>
        <PhotoText
          image={{ src: "/img/up-food.webp", alt: "A tajine of peas shared at the table" }}
          kick="Our food philosophy"
          title="Simple, fresh, generous."
          titleId="h-sp"
        >
          <Body>
            Surfuel is our vision of food and conviviality at Imsouane Surf House. Inspired by
            Moroccan cooking, our Amazigh roots, the Mediterranean and the way surfers live, our
            kitchen favours simplicity, freshness, generosity and taste.
          </Body>
          <Body>
            We want authentic, balanced and tasty cooking, prepared with care, that brings
            travellers together around the same table.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-se" flush>
        <SectionHeading kick="Our commitments" title="Fresh, local and seasonal." titleId="h-se" />
        <ValueList
          items={[
            { title: "Fresh ingredients", text: "We favour fresh ingredients." },
            { title: "Local first", text: "Local producers and shopkeepers, whenever possible." },
            { title: "Seasonal food", text: "Our cooking follows the products of the season." },
            { title: "Balanced meals", text: "Varied meals, suited to active days." },
            { title: "Homemade cooking", text: "Homemade preparations, first." },
            { title: "Moroccan roots", text: "Moroccan and Amazigh culinary traditions." },
            {
              title: "Mediterranean influence",
              text: "Vegetables, pulses, grains, fruit and olive oil.",
            },
            {
              title: "Food preferences",
              text: "Diets signalled in advance are taken into account.",
            },
            { title: "Responsible kitchen", text: "Less waste, and ingredients used with care." },
            { title: "Shared food experience", text: "Every meal, a moment of conviviality." },
          ]}
        />
      </Section>
      <Separator />
      <Section id="morning-fuel" labelledBy="h-sb" flush>
        <PhotoText
          image={{
            src: "/img/sf-breakfast.webp",
            alt: "Breakfast at the house: eggs, bread and mint tea",
          }}
          kick="Morning Fuel"
          title="The Surfuel breakfast."
          titleId="h-sb"
          reverse
        >
          <Body>
            A generous, varied breakfast to start the day, before the ocean or before a slow
            morning.
          </Body>
          <Body>Breakfast is included every morning with Original Stays and with SurfRevive.</Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section id="around-the-table" labelledBy="h-st" flush>
        <PhotoText
          image={{ src: "/img/sf-table.webp", alt: "Guests sharing dinner at the house" }}
          kick="Around the Table"
          title="More than a meal."
          titleId="h-st"
        >
          <Body>
            A table that brings travellers together, starts conversations and carries the spirit of
            the house.
          </Body>
          <Body>
            With SurfRevive, dinner is part of your half board. With Original Stays, dinner at the
            shared table is optional and paid separately.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-sr" flush>
        <SectionHeading
          kick="The rhythm of the kitchen"
          title="Three moments in the week."
          titleId="h-sr"
        />
        <CardGrid columns={3}>
          <PhotoCard
            image={{
              src: "/img/harbour.webp",
              alt: "Blue fishing boats in the harbour of Imsouane",
            }}
            tag="Wednesday · optional"
            title="Harbour to Table"
          >
            The morning catch, chosen with the chef.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/couscous.webp", alt: "A traditional couscous with vegetables" }}
            tag="Friday"
            title="Couscous Night"
          >
            One great dish in the middle of the table: the traditional Friday couscous.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/sr-meal.webp", alt: "Guests gathered around dinner at the house" }}
            tag="Sunday"
            title="Sunday Local Dinner"
          >
            A dinner dedicated to discovering our local culinary heritage.
          </PhotoCard>
        </CardGrid>
        <Note centered>
          In SurfRevive, the themed dinners are part of the seven dinners; they are not added to
          them.
        </Note>
      </Section>
      <Separator />
      <Section id="local-roots" labelledBy="h-sm" flush>
        <PhotoText
          image={{ src: "/img/sf-tajine.webp", alt: "A tajine cooking over embers in the kitchen" }}
          kick="Local Roots"
          title="The taste of Imsouane."
          titleId="h-sm"
          reverse
        >
          <Body>
            Our cooking values Moroccan and Amazigh culinary traditions, and supports the resources,
            know-how and economy of our territory.
          </Body>
          <Body>
            Tea is a symbol of welcome, generosity and sharing: the Moroccan tea ritual runs through
            every day at the house.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section labelledBy="h-sa" flush>
        <SectionHeading kick="Food and surfing" title="Energy for active days." titleId="h-sa" />
        <Principles
          columns={3}
          items={[
            {
              title: "Fuel",
              text: "Cooking designed to support days of surfing and physical activity.",
            },
            { title: "Recover", text: "Meals that accompany recovery and moments of rest." },
            { title: "Enjoy", text: "Pleasure first: food that is generous and full of taste." },
          ]}
        />
        <div className="panel rv" style={{ maxWidth: 760, margin: "64px auto 0" }}>
          <p className="kick">What is included</p>
          <ul>
            <li>
              <span>Original Stays</span>
              <b style={{ fontWeight: 500 }}>Breakfast included · dinner optional</b>
            </li>
            <li>
              <span>SurfRevive</span>
              <b style={{ fontWeight: 500 }}>Half board included: 7 breakfasts and 7 dinners</b>
            </li>
          </ul>
          <Note>Evening service is planned from 15 January 2027, subject to confirmation.</Note>
        </div>
      </Section>
      <ClosingNote
        title="Come hungry."
        lead="Breakfast with every stay. Dinner at the shared table with SurfRevive, or as an option."
      >
        <BookButton arrow>Book your stay</BookButton>
        <TextLink href="/soul-life">Soul Life</TextLink>
      </ClosingNote>
      <MobileBookBar>Book your stay</MobileBookBar>
    </>
  );
}
