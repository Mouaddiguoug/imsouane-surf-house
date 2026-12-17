import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, TextCard } from "@/components/sections/Cards";
import { ClosingNote, PageHero } from "@/components/sections/PageHero";
import { PhotoText } from "@/components/sections/PhotoText";
import { Quote, QuoteGrid } from "@/components/sections/Quotes";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Pillars } from "@/components/sections/lists";
import { Photo } from "@/components/ui/Photo";
import { Button, TextLink } from "@/components/ui/links";
import { Body, CenteredAction, Kicker, Lead, Note, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Your Companion · The people of Imsouane Surf House",
  description:
    "Your Companion: the volunteers, the team and the founder of Imsouane Surf House. Say hi any time, meet the crew, or join us as a volunteer.",
};

export default function CompanionPage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/cp-hero.webp",
          alt: "The open door of Imsouane Surf House, with painted surfboards on the wall",
          mobileSrc: "/img/cp-hero-m.webp",
          ratio: 1.7787,
          mobileRatio: 0.9404,
        }}
        eyebrow="Soul Life · Your Companion"
        title={
          <>
            Your companion
            <br />
            <i>in Imsouane.</i>
          </>
        }
        lead="Different faces. Different stories. The same love for Imsouane."
        low
      >
        <span
          style={{ display: "inline-flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}
        >
          <Button href="https://wa.me/212688144646?text=Hello%21%20I%27d%20like%20to%20talk%20with%20someone%20from%20the%20house.">
            Come Say Hi
          </Button>
          <Button href="#join-us">Join the Crew</Button>
        </span>
      </PageHero>
      <Separator />
      <Section labelledBy="h-ci" flush>
        <SectionHeading
          kick="A collective personality"
          title="Not a concierge. People who live here."
          titleId="h-ci"
        >
          <Lead>
            Your Companion isn't one person, and it isn't a character. It's the spirit of the house,
            carried by the people who make it live: our surfing volunteers, the team and the
            founder. Write to us whenever you like: there's no form to fill in and no question to
            answer first.
          </Lead>
        </SectionHeading>
        <Pillars
          items={[
            {
              title: "Joy of Living",
              text: "The pleasure of living, surfing, laughing and enjoying simple things.",
            },
            {
              title: "Curiosity for People",
              text: "A sincere wish to discover others: where they come from, and their stories.",
            },
            {
              title: "Generosity of Spirit",
              text: "Sharing, helping out and looking after one another, without keeping count.",
            },
          ]}
        />
        <CenteredAction spacing={40}>
          <Button
            href="https://wa.me/212688144646?text=Hello%21%20I%27d%20like%20to%20talk%20with%20someone%20from%20the%20house."
            arrow
          >
            Come Say Hi
          </Button>
        </CenteredAction>
      </Section>
      <Separator />
      <Section id="digital-companion" labelledBy="h-dc" flush>
        <SectionHeading kick="Digital Companion" title="When we're in the water." titleId="h-dc">
          <Lead>
            The person who answers your messages is one of us. If no one replies straight away,
            we're probably in the water. Prices, availability, services and bookings are always
            confirmed by the team.
          </Lead>
        </SectionHeading>
        <div className="automsg rv">
          <p className="l">A note before I paddle out</p>
          <p>
            “If I don’t reply right away, I might be out surfing. Leave me a message on WhatsApp.
            I’ll get back to you personally as soon as I’m out of the water.”
          </p>
          <div className="acts" style={{ marginTop: 18 }}>
            <Button
              href="https://wa.me/212688144646?text=Hello%21%20I%27d%20like%20to%20talk%20with%20someone%20from%20the%20house."
              variant="outline"
              arrow
            >
              Message us on WhatsApp
            </Button>
          </div>
        </div>
      </Section>
      <Separator />
      <Section id="human-companion" labelledBy="h-hc" flush>
        <PhotoText
          image={{
            src: "/img/cp-porch.webp",
            alt: "Guests and the team on the doorstep of the house, with the house dog",
          }}
          kick="Human Companion"
          title="Real people, before, during and after."
          titleId="h-hc"
        >
          <Body>
            The people who answer you are the people you'll meet here: volunteers, the team and the
            founder.
          </Body>
          <Body>
            From the first question to long after the last wave, there's someone to talk to.
          </Body>
          <p className="rv" style={{ marginTop: 24 }}>
            <Button
              href="https://wa.me/212688144646?text=Hello%21%20I%27d%20like%20to%20talk%20with%20someone%20from%20the%20house."
              variant="outline"
              arrow
            >
              Come Say Hi
            </Button>
          </p>
        </PhotoText>
      </Section>
      <Section label="Human Companion" flush>
        <CardGrid columns={3}>
          <TextCard
            title="Before you arrive"
            text="Prepare your trip, choose the stay that suits you, ask about anything that worries you, and find out how to get here."
          />
          <TextCard
            title="While you're here"
            text="Discover Imsouane, get local tips, find what you feel like doing, and sort out the small things of everyday life."
          />
          <TextCard
            title="After you leave"
            text="Keep in touch, get help if you left something behind, and stay part of the community."
          />
        </CardGrid>
      </Section>
      <Separator />
      <Section id="meet-us" labelledBy="h-mu" flush>
        <PhotoText
          image={{
            src: "/img/cp-founder.webp",
            alt: "Taoufik, founder of Imsouane Surf House, on the porch of the house",
          }}
          kick="Meet Us"
          title="The faces of the house."
          titleId="h-mu"
          reverse
        >
          <Body>Taoufik, the founder. A surfer first, a host since 2012.</Body>
        </PhotoText>
      </Section>
      <Section label="Meet Us" flush>
        <Photo
          src="/img/cp-trio.webp"
          alt="Three friends laughing on the rooftop, the village behind them"
          position="30% 45%"
          className="cp-trio"
          style={{ marginBottom: 56 }}
        />
        <CardGrid columns={3} className="team">
          <TextCard
            tag="Co-manager"
            title="Amen"
            text="He started here as a volunteer and joined the team in 2023. You'll find him at the desk, on a skateboard or on his yellow longboard, often choosing the music, and behind the camera."
          />
          <TextCard
            tag="With the house since 2019"
            title="Abdullah"
            text="The quiet soul of the place. He takes care of everything, so that you feel safe and comfortable."
          />
          <TextCard
            tag="The house mascot"
            title="Poppy"
            text="The little cat of the house. You'll meet her for sure: always up for a cuddle, and very good at asking for a bite of your food. Abdullah is her biggest fan."
          >
            <Photo
              src="/img/poppy.webp"
              alt="Poppy, a tiny newborn kitten, asleep"
              reveal={false}
              style={{ aspectRatio: "4/3", marginTop: 18 }}
            />
          </TextCard>
          <TextCard
            tag="Four weeks or more"
            title="The volunteers"
            text="They come from all over the world and bring the house to life: welcome, animation, housekeeping, kitchen and art."
          />
        </CardGrid>
      </Section>
      <Separator />
      <Section id="our-stories" labelledBy="h-os" flush>
        <SectionHeading kick="Our Stories" title="In their words." titleId="h-os" />
        <QuoteGrid layout="grid">
          <Quote by="Gigi, volunteer for over a month">
            “It definitely feels like a home away from home.”
          </Quote>
          <Quote by="Lachlan, volunteer for a month">
            “Volunteering at Imsouane Surf House is the perfect work-life-balance.”
          </Quote>
          <Quote by="Kaylee, Canada">“It's wild how fast you end up feeling like family.”</Quote>
          <Quote by="Erin, California, volunteer">
            “Everyone there is kind and stoked on surfing and on life!”
          </Quote>
          <Quote by="Cecilie, came for three days, stayed a week">
            “The wifi password says it all «welcome home».”
          </Quote>
          <Quote by="Steff, stayed six weeks">
            “I wanted a good place for a 5 week time off and found a home far from home.”
          </Quote>
        </QuoteGrid>
        <Note centered>Words shared by guests and volunteers who stayed with us.</Note>
        <CenteredAction spacing={24}>
          <TextLink href="/soul-life#daily-rituals">Life at the House →</TextLink>
        </CenteredAction>
      </Section>
      <Separator />
      <Section id="join-us" labelledBy="h-ju" flush>
        <div className="two" style={{ alignItems: "start" }}>
          <div>
            <Kicker>Join Us</Kicker>
            <h2 className="h2 rv" id="h-ju">
              Join the Crew.
            </h2>
            <Body>
              Our volunteers come to live the house from the inside, surf in their free time and
              meet people from everywhere.
            </Body>
            <Body>
              Stays start at four weeks: that's the time it takes to learn the house and find your
              place. Shorter than that, it's more of a holiday.
            </Body>
            <Note>
              We don't take volunteers as surf instructors: coaching stays with Imsouane Surf
              Academy.
            </Note>
          </div>
          <div>
            <ul className="ilist" style={{ gridTemplateColumns: "1fr", marginTop: 0 }}>
              <li>Welcome and hosting</li>
              <li>Animation</li>
              <li>Housekeeping</li>
              <li>Kitchen help</li>
              <li>Artists</li>
            </ul>
            <Body style={{ marginTop: 24 }}>
              To apply, write to us with a few words about you, your skills and what you enjoy, and
              your dates and how flexible you are.
            </Body>
            <div className="acts rv" style={{ marginTop: 22 }}>
              <Button
                href="mailto:imsouanesurfhouse@gmail.com?subject=Volunteer%20application"
                arrow
              >
                Apply to Volunteer
              </Button>
            </div>
            <Note>Tasks, hours and conditions are agreed with you before you come.</Note>
          </div>
        </div>
      </Section>
      <ClosingNote
        title={
          <>
            See you
            <br />
            <i>in Imsouane.</i>
          </>
        }
      >
        <Button
          href="https://wa.me/212688144646?text=Hello%21%20I%27d%20like%20to%20talk%20with%20someone%20from%20the%20house."
          arrow
        >
          Come Say Hi
        </Button>
        <TextLink href="#join-us">Join the Crew</TextLink>
      </ClosingNote>
      <MobileBookBar href="https://wa.me/212688144646?text=Hello%21%20I%27d%20like%20to%20talk%20with%20someone%20from%20the%20house.">
        Come Say Hi
      </MobileBookBar>
    </>
  );
}
