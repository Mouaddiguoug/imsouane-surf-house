import type { Metadata } from "next";
import { Block } from "@/components/detail/Block";
import { Disclosure } from "@/components/detail/Disclosure";
import { RoomCard } from "@/components/detail/RoomCard";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { Quote } from "@/components/sections/Quotes";
import { Section } from "@/components/sections/Section";
import { BreakfastSketch } from "@/components/sketches";
import { Photo } from "@/components/ui/Photo";
import { SmartLink } from "@/components/ui/SmartLink";
import { Button, InlineLink } from "@/components/ui/links";

export const metadata: Metadata = {
  title: "Original Stays — Your stay. Your rhythm. — Imsouane Surf House",
  description:
    "Flexible stays at Imsouane Surf House: your room, your dates, breakfast included. Private double room for two from €50 per night, 2-night minimum.",
};

export default function OriginalStaysPage() {
  return (
    <>
      <div className="hb v2">
        <PageHero
          image={{
            src: "/img/rf-wide.webp",
            alt: "The rooftop above the bay at dawn, two guests on yoga mats",
            position: "50% 60%",
            ratio: 1.7787,
            mobileRatio: 1.7787,
          }}
          eyebrow="Original Stays"
          title="Stay in Imsouane, with or without surf."
          facts="Your dates, subject to availability · 2-night minimum · Breakfast included"
          price="Double room from €50 per night for two"
        >
          <Button
            href="https://imsouane-surf-house.bookinglayer.com/en/product/custom-surf-stay-semi-flexible"
            arrow
          >
            Check availability
          </Button>
          <a className="sec" href="#rooms">
            See the rooms
          </a>
        </PageHero>
        <Block id="rooms" kick="The rooms" title="Choose your room." titleId="h-r">
          <div className="rooms">
            <RoomCard
              image={{ src: "/img/os-dorm.webp", alt: "Shared dorm, wooden bunk beds" }}
              title="Shared dorm"
              text="A bed in a shared room. The simplest way to stay at the house."
            />
            <RoomCard
              image={{
                src: "/img/os-double.webp",
                alt: "Bright double room opening onto a balcony",
              }}
              title="Double room"
              text="A private room for two. From €50 per night for two."
              credit="Wall mural by Camille Solignac"
            />
            <RoomCard
              capacity={{ number: "4", label: "Up to four people" }}
              title="Quadruple room"
              text="For friends or a family travelling together."
            />
          </div>
          <Disclosure summary="Good to know about the rooms">
            <p>
              You choose the room type while booking. Availability and prices are shown live when
              you book.
            </p>
          </Disclosure>
          <div className="acts2">
            <Button
              href="https://imsouane-surf-house.bookinglayer.com/en/product/custom-surf-stay-semi-flexible"
              arrow
            >
              Check availability
            </Button>
          </div>
        </Block>
        <Section id="rooftop" className="mo" labelledBy="h-rf">
          <div className="split">
            <Photo
              src="/img/rf-friends.webp"
              alt="Four friends leaning on the rooftop wall, smiling, with the cliff and the ocean behind them"
              className="phv"
              style={{ aspectRatio: "1180/1020", maxWidth: 520 }}
            />
            <div className="txt rv">
              <p className="k2">Your day</p>
              <h2 id="h-rf">Your day is yours.</h2>
              <p>
                Mornings start with coffee facing the waves. Then you choose: the beach, the
                village, a book on the rooftop, tea at sunset.
              </p>
            </div>
          </div>
        </Section>
        <Block
          id="included"
          kick="Included or extra"
          title="Breakfast is included. The rest, at your own pace."
          titleId="h-inc"
        >
          <div className="rv" style={{ maxWidth: 200, margin: "22px auto 0" }}>
            <BreakfastSketch />
          </div>
          <div className="cols2">
            <div className="rv">
              <h3>Included</h3>
              <ul>
                <li>Your room, in the category you choose</li>
                <li>Breakfast at the house every morning</li>
                <li>Sunset Tea</li>
                <li>Help from the team to plan your days</li>
              </ul>
            </div>
            <div className="rv">
              <h3>Extra, subject to availability</h3>
              <ul>
                <li>Surfuel dinner at the shared table</li>
                <li>Surf lessons with Imsouane Surf Academy, one coach for four surfers at most</li>
                <li>Private coaching</li>
                <li>Feel Light yoga</li>
                <li>Surf and surfskate equipment rental</li>
                <li>Airport transfer, paid directly to the driver</li>
              </ul>
            </div>
          </div>
          <p className="note2 rv">
            Lessons and rentals are for guests staying at the house. Evening service is planned from
            15 January 2027, subject to confirmation.
          </p>
          <p className="note2 rv">
            Already booked, with us or on another platform?{" "}
            <SmartLink href="/upgrade">Add activities →</SmartLink>
          </p>
        </Block>
        <Section className="mo" label="Hamza · Airbnb">
          <Quote by="Hamza · Airbnb" className="quote rv">
            “The place is beautifully designed, very clean, and the breakfast was absolutely
            delicious.”
          </Quote>
        </Section>
        <div className="faqw">
          <Faq
            kick="Good to know"
            title="Before you book"
            items={[
              {
                question: "What is the minimum stay?",
                answer: "Two nights. You then choose your dates, subject to availability.",
              },
              {
                question: "Are meals included?",
                answer:
                  "Breakfast is, every morning. Surfuel dinner is an option, paid separately; evening service is planned from 15 January 2027, subject to confirmation.",
              },
              {
                question: "Can I stay without surfing?",
                answer: "Yes. With Original Stays, surf lessons and activities are optional.",
              },
            ]}
          />
        </div>
        <section className="endc" id="end" aria-labelledby="h-end">
          <h2 id="h-end">Your dates, your room.</h2>
          <p className="pri">Double room from €50 per night for two</p>
          <div className="acts2">
            <Button
              href="https://imsouane-surf-house.bookinglayer.com/en/product/custom-surf-stay-semi-flexible"
              arrow
            >
              Check availability
            </Button>
          </div>
          <p className="small" style={{ marginTop: 22 }}>
            Fancy a coached week? <InlineLink href="/surfrevive">Discover SurfRevive →</InlineLink>
          </p>
        </section>
      </div>
      <MobileBookBar
        href="https://imsouane-surf-house.bookinglayer.com/en/product/custom-surf-stay-semi-flexible"
        note="Double room from €50 per night for two"
      >
        Check availability
      </MobileBookBar>
    </>
  );
}
