import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, PhotoCard } from "@/components/sections/Cards";
import { Faq } from "@/components/sections/Faq";
import { ClosingHero, PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Figures, Steps } from "@/components/sections/lists";
import { BookButton } from "@/components/ui/BookButton";
import { Button } from "@/components/ui/links";
import { Body, Kicker, Lead, Note, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Upgrade your stay — Imsouane Surf House",
  description:
    "Already booked with us or on another platform? Keep your booking and add surf coaching, yoga, Surfuel dinners or an airport transfer.",
};

export default function UpgradePage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/up-hero.webp",
          alt: "Surfboards ready at the house",
          mobileSrc: "/img/up-hero-m.webp",
          ratio: 1.561,
          mobileRatio: 0.9375,
        }}
        eyebrow="Already booked?"
        title={
          <>
            Upgrade
            <br />
            <i>your stay.</i>
          </>
        }
        lead="For guests staying at Imsouane Surf House, whatever the channel they booked through."
      >
        <Button
          href="https://wa.me/212688144646?text=Hello%21%20I%20already%20have%20a%20booking%20and%20I%20would%20like%20to%20add%20experiences%20to%20my%20stay."
          data-portal-fallback
        >
          Customise my stay
        </Button>
      </PageHero>
      <Separator />
      <Section labelledBy="h-p" flush>
        <SectionHeading
          kick="The principle"
          title={
            <>
              Your booking stays
              <br />
              exactly as it is.
            </>
          }
          titleId="h-p"
        >
          <Lead>
            Upgrade your stay is reserved for guests staying at Imsouane Surf House, whether they
            booked with us or on another platform. Keep your booking, add the experiences you want
            and pay only for the extras.
          </Lead>
        </SectionHeading>
        <Figures
          inset
          columns={3}
          items={[
            { value: "Any", text: "channel — with us or on another platform" },
            { value: "0", text: "change to your reservation" },
            { value: "Only", text: "the extras you add" },
          ]}
        />
      </Section>
      <Separator />
      <Section labelledBy="h-c" flush>
        <SectionHeading
          kick="What you can add"
          title="Four ways to enrich your stay"
          titleId="h-c"
        />
        <CardGrid columns={4}>
          <PhotoCard
            image={{
              src: "/img/ocean.webp",
              alt: "A coach guiding a smiling beginner in the water",
            }}
            title="Surf Academy"
          >
            Group coaching with one coach for four surfers at most, private coaching, surfskate,
            board and wetsuit rental.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/up-yoga.webp", alt: "Yoga on the roof terrace" }}
            title="Feel Light"
          >
            Yoga classes at the house: mobility, balance, breathing and recovery.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/up-food.webp", alt: "A shared tajine at the table" }}
            title="Surfuel"
          >
            Dinners at the shared table, home-made with local, seasonal produce.
          </PhotoCard>
          <PhotoCard
            image={{ src: "/img/up-arrive.webp", alt: "The open door of the house" }}
            title="Getting Here"
          >
            Airport transfers, organised with a trusted driver and paid directly to the driver.
          </PhotoCard>
        </CardGrid>
        <Note centered>
          The experiences available for your dates, and their prices, are confirmed with you before
          anything is added. Evening service is planned from 15 January 2027, subject to
          confirmation.
        </Note>
      </Section>
      <Separator />
      <Section labelledBy="h-s" flush>
        <SectionHeading kick="How it works" title="Four simple steps" titleId="h-s" />
        <Steps
          items={[
            { number: "1", title: "Tell us", text: "Where and when you booked, and your name." },
            {
              number: "2",
              title: "Choose",
              text: "The experiences you want, from those available for your dates.",
            },
            {
              number: "3",
              title: "Confirm",
              text: "We confirm availability and price with you before anything is added.",
            },
            {
              number: "4",
              title: "Enjoy",
              text: "Your extras are ready when you arrive — your booking stays as it is.",
            },
          ]}
        />
      </Section>
      <Separator />
      <Section labelledBy="h-v" flush>
        <div className="two">
          <div>
            <Kicker>Your personalised path</Kicker>
            <h2 className="h2 rv" id="h-v">
              Soon, your own space
              <br />
              to customise your stay
            </h2>
            <Body>
              Our Customer Portal will let you find your booking, see the experiences available for
              your dates and confirm them online. Until it opens, the house prepares your upgrade
              with you, personally, on WhatsApp.
            </Body>
            <div className="acts rv" style={{ justifyContent: "flex-start" }}>
              <Button
                href="https://wa.me/212688144646?text=Hello%21%20I%20already%20have%20a%20booking%20and%20I%20would%20like%20to%20add%20experiences%20to%20my%20stay."
                arrow
                data-portal-fallback
              >
                Customise my stay
              </Button>
            </div>
          </div>
          <div className="panel rv" data-portal-placeholder>
            <p className="chip">Customer Portal in preparation</p>
            <ul>
              <li>
                <b>Your booking</b>
                <span>dates and room</span>
              </li>
              <li>
                <b>Experiences for your dates</b>
                <span>Surf Academy, Feel Light, Surfuel, Getting Here</span>
              </li>
              <li>
                <b>Your selection</b>
                <span>what you add, and its price</span>
              </li>
              <li>
                <b>Confirmation</b>
                <span>before anything is charged</span>
              </li>
            </ul>
          </div>
        </div>
      </Section>
      <Separator />
      <Faq
        kick="Good to know"
        title="Before you come"
        items={[
          {
            question: "Who can upgrade their stay?",
            answer:
              "Guests staying at Imsouane Surf House, whatever the channel they booked through: our website or another platform.",
          },
          {
            question: "Does it change my booking?",
            answer: "No. Your booking stays exactly as it is. You only add extras.",
          },
          {
            question: "What can I add?",
            answer:
              "Surf Academy coaching and rentals, Feel Light yoga, Surfuel dinners and airport transfers — depending on what is available for your dates.",
          },
          {
            question: "When will I know the price?",
            answer:
              "Before anything is added. We confirm availability and the price of each extra with you first.",
          },
          {
            question: "Is the airport transfer paid to the house?",
            answer: "No. It is an option paid directly to the driver.",
          },
        ]}
      />
      <Separator />
      <ClosingHero
        image={{
          src: "/img/bay.webp",
          alt: "Aerial view of the bay of Imsouane and its waves",
          mobileSrc: "/img/bay-m.webp",
          ratio: 1.4971,
          mobileRatio: 0.8977,
        }}
        eyebrow="Already booked?"
        title={
          <>
            Customise
            <br />
            your stay
          </>
        }
        lead="Tell us about your booking. The house answers on WhatsApp."
      >
        <Button
          href="https://wa.me/212688144646?text=Hello%21%20I%20already%20have%20a%20booking%20and%20I%20would%20like%20to%20add%20experiences%20to%20my%20stay."
          data-portal-fallback
        >
          Customise my stay
        </Button>
        <BookButton variant="text">Not booked yet? Book your stay</BookButton>
      </ClosingHero>
      <MobileBookBar href="https://wa.me/212688144646?text=Hello%21%20I%20already%20have%20a%20booking%20and%20I%20would%20like%20to%20add%20experiences%20to%20my%20stay.">
        Customise my stay
      </MobileBookBar>
    </>
  );
}
