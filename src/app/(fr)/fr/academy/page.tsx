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
  title: "Comment on vous accompagne · Imsouane Surf Academy",
  description:
    "Un coach pour quatre surfeurs au maximum, trois niveaux, l'océan, le Surf Lab et le surfskate : comment Imsouane Surf Academy accompagne chaque surfeur.",
};

export default function AcademyPage() {
  return (
    <>
      <div className="hb v2">
        <PageHero
          image={{
            src: "/img/academy.webp",
            alt: "Un coach et ses élèves regardent les vagues depuis la plage",
            mobileSrc: "/img/academy-m.webp",
            position: "50% 32%",
            ratio: 1.3333,
            mobileRatio: 1.0,
          }}
          eyebrow="Imsouane Surf Academy"
          title="Comment on vous accompagne."
          lead="On regarde quelques vagues ensemble. Puis on choisit une chose à essayer sur la prochaine."
          facts="Un coach pour quatre au maximum · Trois niveaux"
        >
          <Button href="/fr/surfrevive" arrow>
            Découvrir SurfRevive
          </Button>
        </PageHero>
        <Section id="method" className="mo" labelledBy="h-m2">
          <div className="split">
            <div className="txt rv">
              <p className="k2">L'accompagnement</p>
              <h2 id="h-m2">Un coach, quatre surfeurs au plus.</h2>
              <CoachSketch label="Dessin : un coach sur la plage suit quatre élèves allongés sur leur planche." />
              <p>
                Le spot et le moment suivent la houle, la marée et le vent. Chaque consigne suit
                votre niveau. La sécurité passe avant tout.
              </p>
            </div>
            <Photo
              src="/img/ac-coach.webp"
              alt="Un coach échange avec un élève sur la plage, face aux vagues"
              className="phv"
            />
          </div>
        </Section>
        <Block title="Un même geste, trois terrains." titleId="h-m3">
          <SketchRow>
            <SketchCard
              sketch={
                <OceanSketch label="Croquis : un surfeur sur une vague tourne la tête vers son virage." />
              }
              label="Océan"
            >
              Dans l'océan, le regard ouvre le virage.
            </SketchCard>
            <SketchCard
              sketch={
                <SurfLabSketch label="Croquis : le même geste sur une planche posée au sol." />
              }
              label="Surf Lab"
            >
              Au Surf Lab, on le répète à terre.
            </SketchCard>
            <SketchCard
              sketch={<SurfskateSketch label="Croquis : le même geste sur un surfskate." />}
              label="Surfskate"
            >
              En surfskate, on le retrouve sur roues.
            </SketchCard>
          </SketchRow>
        </Block>
        <Block id="levels" title="Vous vous reconnaissez ?" titleId="h-m4">
          <SketchRow levels>
            <LevelCard
              sketch={<BeginnerSketch label="Croquis : un surfeur debout dans l'écume." />}
              level="Débutant"
            >
              « Je découvre les mousses. »
            </LevelCard>
            <LevelCard
              sketch={
                <IntermediateOneSketch label="Croquis : un surfeur se lève sur une vague verte." />
              }
              level="Intermédiaire I"
            >
              « Je commence à prendre des vagues sans aide. »
            </LevelCard>
            <LevelCard
              sketch={
                <IntermediateTwoSketch label="Croquis : un surfeur en virage, avec de la vitesse." />
              }
              level="Intermédiaire II"
            >
              « Je cherche à garder ma vitesse dans les virages. »
            </LevelCard>
          </SketchRow>
          <p className="note2 rv">
            Entre deux niveaux ? Votre coach vous aide à vous situer.{" "}
            <InlineLink href="/fr/surfrevive#tracks">Classic Longboard</InlineLink> : une
            spécialisation pour intermédiaires.
          </p>
        </Block>
        <Section id="paths" className="mo" labelledBy="h-m5">
          <div className="split">
            <div className="rv" style={{ maxWidth: 260, justifySelf: "center", width: "100%" }}>
              <NotebookSketch />
            </div>
            <div className="txt rv">
              <p className="k2">La suite</p>
              <h2 id="h-m5">Ce que vous emportez.</h2>
              <p>
                Le bilan de fin de semaine vous laisse une ou deux choses précises à retravailler.
                Par exemple : regarder plus tôt vers l'épaule de la vague en vous levant.
              </p>
              <p className="small" style={{ marginTop: 14 }}>
                Nos supports : <InlineLink href="/fr/the-foundation">The Foundation</InlineLink>
              </p>
            </div>
          </div>
        </Section>
        <section className="endc" id="end" aria-label="Découvrir SurfRevive">
          <div className="acts2">
            <Button href="/fr/surfrevive" arrow>
              Découvrir SurfRevive
            </Button>
            <InlineLink href="/fr/original-stays">Je préfère choisir mes dates</InlineLink>
          </div>
        </section>
      </div>
      <MobileBookBar href="/fr/surfrevive">Découvrir SurfRevive</MobileBookBar>
    </>
  );
}
