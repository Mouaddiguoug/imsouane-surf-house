import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { LandCards } from "@/components/home/LandCards";
import { StayOffer } from "@/components/home/StayOffer";
import { WeekTrack } from "@/components/home/WeekTrack";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { Faq } from "@/components/sections/Faq";
import { Quote, QuoteGrid } from "@/components/sections/Quotes";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Figures } from "@/components/sections/lists";
import { Photo } from "@/components/ui/Photo";
import { SmartLink } from "@/components/ui/SmartLink";
import { Button, TextLink } from "@/components/ui/links";
import { Kicker, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Imsouane Surf House — A house shaped by the ocean (B++ proposal)",
  description:
    "A surf house on the bay of Imsouane, Morocco, since 2012: SurfRevive, our seven-night programme with Imsouane Surf Academy, and Original Stays, flexible rooms with breakfast.",
};

export default function HomePage() {
  return (
    <>
      <div className="hb">
        <HomeHero
          image={{
            src: "/img/hero-p04.webp",
            alt: "The bay of Imsouane",
            mobileSrc: "/img/hero-p04-m.webp",
          }}
          title={
            <>
              A house shaped
              <br />
              <i>by the ocean.</i>
            </>
          }
          tagline={"Surf & Soul · Imsouane, Morocco · Since 2012"}
        >
          <Button href="#choose">Choose your stay</Button>
        </HomeHero>
        <section className="sect" id="choose" data-mb-start aria-labelledby="h-ch">
          <div className="mx c">
            <p className="kick">Two ways to stay</p>
            <h2 className="h2" id="h-ch">
              Choose your stay.
            </h2>
          </div>
          <div className="hb-two">
            <StayOffer
              id="os"
              name="Original Stays"
              tag="Rooms and dorm"
              summary="2 nights min. · Breakfast included · Optional surf"
              price="Double from €50 per night for two"
              points={[
                "Your dates, your rhythm",
                "Shared dorm, double or quadruple room",
                "Surf, yoga and dinner as options",
              ]}
              action={{
                label: "Check availability",
                href: "https://imsouane-surf-house.bookinglayer.com/en/product/custom-surf-stay-semi-flexible",
              }}
              more={{ label: "See the rooms", href: "/original-stays#rooms" }}
            />
            <StayOffer
              id="sr"
              name="SurfRevive"
              tag="Seven nights with the Academy"
              summary="7 nights · 12 hours of surf · Half board"
              price="From €590 per person · 7 nights in a shared dorm"
              extra="Classic Longboard · Intermediate only · +€100 pp"
              points={[
                "Arrive Saturday or Sunday",
                "Beginners and intermediates",
                "Up to 4 surfers per coach",
                "Coaching: six 2-hour group sessions, or four group and two one-to-one sessions with Classic Longboard",
              ]}
              action={{
                label: "Save your spot",
                href: "https://imsouane-surf-house.bookinglayer.com/en/product/the-foundation-surf-roots-and-reset",
              }}
              more={{ label: "See the course", href: "/surfrevive" }}
            >
              <span className="lbt">Classic Longboard · Intermediate only · +€100 pp · </span>
              <SmartLink href="/surfrevive#tracks">Compare the tracks →</SmartLink>
            </StayOffer>
          </div>
          <p className="hb-booked">
            <SmartLink className="svc" href="/upgrade">
              Already booked? Add activities
            </SmartLink>
          </p>
        </section>
        <Separator />
        <Section id="academy" className="ac" labelledBy="h-ac" flush>
          <Photo
            src="/img/academy.webp"
            alt="Students watching the waves with their coach from the dune above the bay"
            mobileSrc="/img/academy-m.webp"
            position="50% 50%"
            className="big"
          />
          <div className="head mx c">
            <Kicker>Imsouane Surf Academy</Kicker>
            <h2 className="h2 rv" id="h-ac">
              <SmartLink href="/academy">
                Learn the ocean.
                <br />
                Understand the wave.
                <br />
                Find your flow.
              </SmartLink>
            </h2>
          </div>
          <Figures
            items={[
              { value: "1:4", text: "One coach for four surfers, never more" },
              { value: "3", text: "Levels, from first wave to fluid style" },
              { value: "5", text: "Conditions checked before every session" },
              { value: "3", text: "Training environments: ocean, Surf Lab, surfskate" },
            ]}
          />
          <LandCards
            items={[
              {
                image: {
                  src: "/img/ocean.webp",
                  alt: "A coach guiding a smiling beginner in the water",
                },
                title: "Ocean Training",
                text: "Coached sessions in the water, at the right spot for your level.",
              },
              {
                image: {
                  src: "/img/surflab.webp",
                  alt: "Beginners practising their pop-up on the beach with a coach",
                },
                title: "Surf Lab",
                text: "Technique on land: posture, timing and reading the waves.",
              },
              {
                image: {
                  src: "/img/surfskate.webp",
                  alt: "A student riding a surfskate with protective gear",
                },
                title: "Surfskate",
                text: "Balance and flow, repeated until they become natural.",
              },
            ]}
          />
          <p className="c" style={{ marginTop: 44 }}>
            <TextLink href="/academy#method">Our method&nbsp;→</TextLink>
          </p>
        </Section>
        <Separator />
        <WeekTrack
          kick="The rhythm of the house"
          title="A week at the house"
          labels={{
            track: "A week at the house — swipe to see more",
            previous: "Previous moment of the week",
            next: "Next moment of the week",
          }}
          moments={[
            {
              image: {
                src: "/img/tea.webp",
                alt: "Two generations sharing mint tea in the garden",
              },
              day: "Every day",
              title: "Sunset Tea",
              text: "Mint tea as the light turns gold.",
            },
            {
              image: {
                src: "/img/harbour.webp",
                alt: "Blue fishing boats in the harbour of Imsouane",
              },
              day: "Wednesday",
              title: "From the Harbour to the Table",
              text: "The morning catch, chosen with the chef.",
            },
            {
              image: { src: "/img/couscous.webp", alt: "A traditional couscous with vegetables" },
              day: "Friday",
              title: "Couscous Night",
              text: "One great dish in the middle of the table.",
            },
            {
              image: { src: "/img/sunset.webp", alt: "Friends smiling at sunset by the ocean" },
              day: "Saturday",
              title: "Society Sunset",
              text: "Music on the rooftop, friends and the last light over the bay.",
            },
          ]}
        />
        <Separator />
        <Section id="life" labelledBy="h-lf" flush>
          <div className="mx c">
            <h2 className="kick rv" id="h-lf">
              Life at the house
            </h2>
          </div>
          <div className="hb-life" style={{ marginTop: 28 }}>
            <Photo
              src="/img/sl-society.webp"
              alt="Friends sharing a moment on the rooftop at sunset"
            />
            <Photo src="/img/imsouane.webp" alt="The cliff and the bay of Imsouane" className="t" />
          </div>
          <div className="hb-q rv">
            <p className="q">
              The house brings us together.
              <br />
              <i>The ocean teaches us.</i>
            </p>
            <p className="by">Taoufik Aboutaleb, founder</p>
            <div className="acts">
              <TextLink href="/soul-life">Life at the house →</TextLink>
              <TextLink href="/imsouane">The village and the bay →</TextLink>
            </div>
          </div>
        </Section>
        <Separator />
        <Section labelledBy="h-tr" flush>
          <div className="mx c">
            <h2 className="kick rv" id="h-tr">
              Why guests come back
            </h2>
          </div>
          <QuoteGrid layout="reviews">
            <Quote by="Mona · Airbnb">
              “Their place felt so cozy and comfortable, it was like staying with a friend.”
            </Quote>
            <Quote by="Sabine B. · Google">
              “The surf lesson was also outstanding and so much fun.”
            </Quote>
          </QuoteGrid>
          <p className="hb-score rv">
            Airbnb Superhost · 4.6 / 5 average from 500+ reviews · Airbnb, December 2026
          </p>
        </Section>
        <Separator />
        <Faq
          kick="Good to know"
          title="Before you come"
          items={[
            {
              question: "Are meals included?",
              answer:
                "Breakfast is always included. SurfRevive also includes dinner (half board); with Original Stays, dinner is an option. Evening service is planned from 15 January 2027, subject to preparation.",
            },
            {
              question: "When do I arrive, and how do I get there?",
              answer: (
                <>
                  SurfRevive: arrive on Saturday or Sunday, for 7 nights. Original Stays: your
                  dates, 2-night minimum. An airport transfer is available as an option, paid
                  directly to the driver.{" "}
                  <SmartLink href="/imsouane#getting-here">Getting to Imsouane</SmartLink>
                </>
              ),
            },
            {
              question: "How do I check availability and book?",
              answer:
                "Use “Book your stay”, in the menu or, on your phone, at the bottom of the screen: prices and availability are shown live on our booking page.",
            },
          ]}
        />
        <Section id="book" labelledBy="h-rc" style={{ paddingTop: 24 }}>
          <SectionHeading
            title="Ready when you are."
            titleId="h-rc"
            titleStyle={{ fontSize: "clamp(30px,3.2vw,44px)" }}
          />
          <div className="hb-recap rv">
            <SmartLink href="https://imsouane-surf-house.bookinglayer.com/en/product/custom-surf-stay-semi-flexible">
              <b>Original Stays</b>
              <span>Check availability →</span>
            </SmartLink>
            <SmartLink href="https://imsouane-surf-house.bookinglayer.com/en/product/the-foundation-surf-roots-and-reset">
              <b>SurfRevive</b>
              <span>Save your spot →</span>
            </SmartLink>
          </div>
          <p className="c rv" style={{ marginTop: 14, fontSize: 15 }}>
            Something else? The house answers.{" "}
            <TextLink href="https://wa.me/212688144646">Ask the house (WhatsApp)</TextLink>
          </p>
        </Section>
      </div>
      <MobileBookBar>Book your stay</MobileBookBar>
    </>
  );
}
