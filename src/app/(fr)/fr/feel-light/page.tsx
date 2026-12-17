import type { Metadata } from "next";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { CardGrid, PhotoCard } from "@/components/sections/Cards";
import { ClosingHero, PageHero } from "@/components/sections/PageHero";
import { PhotoText } from "@/components/sections/PhotoText";
import { Section } from "@/components/sections/Section";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Principles, Steps } from "@/components/sections/lists";
import { Button, TextLink } from "@/components/ui/links";
import { Body, Kicker, Note, Separator } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "Feel Light · Mouvement, respiration, yoga et récupération · Imsouane Surf House",
  description:
    "Feel Light, l'approche du bien-être d'Imsouane Surf House : yoga, mobilité, respiration et récupération en complément du surf. Inclus dans SurfRevive, en option avec Original Stays.",
};

export default function FeelLightPage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/fl-medit.webp",
          alt: "Une hôte médite sur la terrasse au coucher du soleil, face à l'océan",
          mobileSrc: "/img/fl-medit-m.webp",
          ratio: 1.4995,
          mobileRatio: 0.9,
        }}
        eyebrow="Feel Light"
        title={
          <>
            Bouger. Respirer.
            <br />
            <i>Se sentir léger.</i>
          </>
        }
        lead="Le mouvement, la respiration, le yoga et la récupération, au rythme de l'océan."
        low
      >
        <Button href="/fr/upgrade">Ajouter Feel Light à mon séjour</Button>
      </PageHero>
      <Separator />
      <Section labelledBy="h-fs" flush>
        <PhotoText
          image={{
            src: "/img/fl-rest.webp",
            alt: "Des hôtes se reposent ensemble en pleine nature près d'Imsouane",
          }}
          kick="L'esprit"
          title="Un équilibre entre activité et récupération."
          titleId="h-fs"
        >
          <Body>
            Feel Light est notre approche du bien-être : le mouvement, la respiration, le yoga et la
            récupération.
          </Body>
          <Body>
            À la maison, les journées dans l'eau alternent avec des temps pour s'étirer, respirer et
            se reposer. Nous prenons le temps de vivre et d'apprécier les moments simples, au rythme
            des vagues, des marées et de la lumière naturelle.
          </Body>
        </PhotoText>
      </Section>
      <Section labelledBy="h-fp">
        <SectionHeading kick="Nos principes" title="Quatre choses simples." titleId="h-fp" />
        <Principles
          items={[
            {
              title: "Bouger",
              text: "La mobilité et le mouvement doux, pour garder le corps libre.",
            },
            {
              title: "Respirer",
              text: "La respiration, pour calmer l'esprit et trouver son rythme.",
            },
            {
              title: "Récupérer",
              text: "Le repos et la récupération, qui font partie de la progression autant que l'effort.",
            },
            {
              title: "Ralentir",
              text: "Le temps de vivre, de respirer et d'apprécier les moments simples.",
            },
          ]}
        />
      </Section>
      <Separator />
      <Section id="yoga" labelledBy="h-fy" flush>
        <SectionHeading kick="Yoga et mouvement" title="Le matin et l'après-midi." titleId="h-fy" />
        <CardGrid columns={2}>
          <PhotoCard
            image={{
              src: "/img/fl-guide.webp",
              alt: "Une enseignante accompagne une hôte dans une posture assistée sur le rooftop",
              position: "50% 38%",
            }}
            tag="Matin"
            title="Morning Yoga"
          >
            Pour commencer la journée : réveiller le corps, ouvrir les articulations et poser la
            respiration avant l'océan.
          </PhotoCard>
          <PhotoCard
            image={{
              src: "/img/fl-breath.webp",
              alt: "Une enseignante guide une séance de relaxation, les hôtes allongés sur leurs tapis",
              position: "50% 82%",
            }}
            tag="Après-midi"
            title="Afternoon Yoga"
          >
            Après l'eau : s'étirer, respirer et récupérer quand la lumière s'adoucit.
          </PhotoCard>
        </CardGrid>
        <Note centered>
          Les horaires suivent le planning de la semaine et les marées. Ils sont confirmés à la
          maison. Les postures montrées sont des exemples, pas un prérequis.
        </Note>
      </Section>
      <Separator />
      <Section id="recovery" labelledBy="h-fc" flush>
        <SectionHeading
          kick="Mobilité et récupération"
          title="Pourquoi le yoga et le surf vont ensemble."
          titleId="h-fc"
        />
        <Steps
          items={[
            {
              number: "1",
              title: "Mobilité",
              text: "Plus de liberté de mouvement pour la rame et le take-off.",
            },
            {
              number: "2",
              title: "Équilibre",
              text: "Une meilleure conscience du corps sur la planche.",
            },
            {
              number: "3",
              title: "Respiration",
              text: "Calme et contrôle, dans l'eau et en dehors.",
            },
            {
              number: "4",
              title: "Récupération",
              text: "Des muscles qui récupèrent entre les séances.",
            },
          ]}
        />
        <Note centered>
          Le yoga et le temps de récupération complètent le travail technique ; ils ne remplacent
          pas la pratique en mer.
        </Note>
      </Section>
      <Separator />
      <Section labelledBy="h-fsr" flush>
        <div className="grid2" style={{ marginTop: 0 }}>
          <div className="vol">
            <Kicker>Dans SurfRevive</Kicker>
            <h2 className="h2 rv" id="h-fsr" style={{ textAlign: "left" }}>
              Quatre heures de yoga dans votre semaine.
            </h2>
            <Body>
              SurfRevive comprend quatre séances de yoga d'une heure, réparties dans la semaine.
              L'une d'elles a lieu le mercredi, journée de récupération active sans séance de surf
              encadrée.
            </Body>
            <p className="rv" style={{ marginTop: 22 }}>
              <TextLink href="/fr/surfrevive">Découvrir SurfRevive →</TextLink>
            </p>
          </div>
          <div className="vol">
            <Kicker>Avec Original Stays</Kicker>
            <h2 className="h2 rv" style={{ textAlign: "left" }}>
              Le yoga, si vous le souhaitez.
            </h2>
            <Body>
              Avec Original Stays, les cours de yoga sont en option. Ajoutez-les à la réservation,
              ou plus tard avec Personnaliser votre séjour.
            </Body>
            <Body>
              Les cours disponibles à vos dates, et leurs prix, sont confirmés avec vous avant tout
              ajout.
            </Body>
            <p className="rv" style={{ marginTop: 22 }}>
              <TextLink href="/fr/upgrade">Personnaliser votre séjour →</TextLink>
            </p>
          </div>
        </div>
      </Section>
      <Separator />
      <ClosingHero
        image={{
          src: "/img/fl-hero.webp",
          alt: "Une hôte sur la terrasse face au soleil bas",
          mobileSrc: "/img/fl-hero-m.webp",
          ratio: 1.7778,
          mobileRatio: 0.9395,
        }}
        eyebrow="Feel Light"
        title="Se sentir léger."
        lead="Le yoga est inclus dans SurfRevive et en option avec Original Stays."
      >
        <Button href="/fr/surfrevive">Découvrir SurfRevive</Button>
        <TextLink href="/fr/original-stays">Voir Original Stays</TextLink>
      </ClosingHero>
      <MobileBookBar>Réserver</MobileBookBar>
    </>
  );
}
