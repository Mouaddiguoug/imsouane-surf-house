import type { Metadata } from "next";
import { Block } from "@/components/detail/Block";
import { LevelCard, SketchCard, SketchRow } from "@/components/detail/SketchCards";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/sections/Section";
import {
  BeginnerSketch,
  CoachSketch,
  IntermediateOneSketch,
  IntermediateTwoSketch,
  NotebookSketch,
  OceanSketch,
  SurfLabSketch,
  SurfskateSketch,
} from "@/components/sketches";
import { Photo } from "@/components/ui/Photo";
import { Button, InlineLink } from "@/components/ui/links";

export const metadata: Metadata = {
  title: "How We Coach · Imsouane Surf Academy",
  description:
    "One coach for four surfers at most, three levels, the ocean, the Surf Lab and the surfskate: how Imsouane Surf Academy coaches every surfer.",
};

export default function AcademyPage() {
  return (
    <>
      <div className="hb v2">
        <PageHero
          image={{
            src: "/img/academy.webp",
            alt: "A coach and his students watch the waves from the beach",
            mobileSrc: "/img/academy-m.webp",
            position: "50% 32%",
            ratio: 1.3333,
            mobileRatio: 1.0,
          }}
          eyebrow="Imsouane Surf Academy"
          title="How we coach."
          lead="We watch a few waves together. Then we pick one thing to try on the next one."
          facts="One coach for four at most · Three levels"
        >
          <Button href="/surfrevive" arrow>
            Discover SurfRevive
          </Button>
        </PageHero>
        <Section id="method" className="mo" labelledBy="h-m2">
          <div className="split">
            <div className="txt rv">
              <p className="k2">Coaching</p>
              <h2 id="h-m2">One coach, four surfers at most.</h2>
              <CoachSketch label="Drawing: a coach on the beach watches over four students lying on their boards." />
              <p>
                The spot and the moment follow the swell, the tide and the wind. Each cue fits your
                level. Safety always comes first.
              </p>
            </div>
            <Photo
              src="/img/ac-coach.webp"
              alt="A coach talks with a student on the beach, facing the waves"
              className="phv"
            />
          </div>
        </Section>
        <Block title="One movement, three places to practise it." titleId="h-m3">
          <SketchRow>
            <SketchCard
              sketch={
                <OceanSketch label="Sketch: a surfer on a wave turns his head towards the turn." />
              }
              label="Ocean"
            >
              In the ocean, your eyes lead the turn.
            </SketchCard>
            <SketchCard
              sketch={
                <SurfLabSketch label="Sketch: the same movement on a board laid on the ground." />
              }
              label="Surf Lab"
            >
              At the Surf Lab, you repeat it on land.
            </SketchCard>
            <SketchCard
              sketch={<SurfskateSketch label="Sketch: the same movement on a surfskate." />}
              label="Surfskate"
            >
              On the surfskate, you find it again on wheels.
            </SketchCard>
          </SketchRow>
        </Block>
        <Block id="levels" title="Which one sounds like you?" titleId="h-m4">
          <SketchRow levels>
            <LevelCard
              sketch={<BeginnerSketch label="Sketch: a surfer standing in the white water." />}
              level="Beginner"
            >
              “I’m discovering the white water.”
            </LevelCard>
            <LevelCard
              sketch={
                <IntermediateOneSketch label="Sketch: a surfer standing up on a green wave." />
              }
              level="Intermediate I"
            >
              “I’m starting to catch waves on my own.”
            </LevelCard>
            <LevelCard
              sketch={<IntermediateTwoSketch label="Sketch: a surfer turning with speed." />}
              level="Intermediate II"
            >
              “I’m working on keeping my speed through turns.”
            </LevelCard>
          </SketchRow>
          <p className="note2 rv">
            Between two levels? Your coach helps you find your place.{" "}
            <InlineLink href="/surfrevive#tracks">Classic Longboard</InlineLink>: a specialisation
            for intermediates.
          </p>
        </Block>
        <Section id="paths" className="mo" labelledBy="h-m5">
          <div className="split">
            <div className="rv" style={{ maxWidth: 260, justifySelf: "center", width: "100%" }}>
              <NotebookSketch />
            </div>
            <div className="txt rv">
              <p className="k2">What comes next</p>
              <h2 id="h-m5">What you take home.</h2>
              <p>
                Your end-of-week review leaves you with one or two precise things to work on. For
                example: looking at the shoulder of the wave earlier as you stand up.
              </p>
              <p className="small" style={{ marginTop: 14 }}>
                Our materials: <InlineLink href="/the-foundation">The Foundation</InlineLink>
              </p>
            </div>
          </div>
        </Section>
        <section className="endc" id="end" aria-label="Discover SurfRevive">
          <div className="acts2">
            <Button href="/surfrevive" arrow>
              Discover SurfRevive
            </Button>
            <InlineLink href="/original-stays">I’d rather choose my dates</InlineLink>
          </div>
        </section>
      </div>
      <MobileBookBar href="/surfrevive">Discover SurfRevive</MobileBookBar>
    </>
  );
}
