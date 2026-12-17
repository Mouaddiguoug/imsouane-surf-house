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
  title: "Your Companion · Les personnes d'Imsouane Surf House",
  description:
    "Your Companion : les volontaires, l'équipe et le fondateur d'Imsouane Surf House. Écris-nous quand tu veux, rencontre l'équipe, ou rejoins-nous comme volontaire.",
};

export default function CompanionPage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/cp-hero.webp",
          alt: "La porte ouverte d'Imsouane Surf House, avec des planches de surf peintes sur le mur",
          mobileSrc: "/img/cp-hero-m.webp",
          ratio: 1.7787,
          mobileRatio: 0.9404,
        }}
        eyebrow="Soul Life · Your Companion"
        title={
          <>
            Votre compagnon
            <br />
            <i>à Imsouane.</i>
          </>
        }
        lead="Des visages différents. Des histoires différentes. Le même amour pour Imsouane."
        low
      >
        <span
          style={{ display: "inline-flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}
        >
          <Button href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20parler%20avec%20quelqu%27un%20de%20la%20maison.">
            Écris-nous
          </Button>
          <Button href="#join-us">Rejoindre l'équipe</Button>
        </span>
      </PageHero>
      <Separator />
      <Section labelledBy="h-ci" flush>
        <SectionHeading
          kick="Une personnalité collective"
          title="Pas un concierge. Des gens qui vivent ici."
          titleId="h-ci"
        >
          <Lead>
            Your Companion n'est ni une seule personne, ni un personnage. C'est l'esprit de la
            maison, porté par ceux qui la font vivre : nos volontaires surfeurs, l'équipe et le
            fondateur. Écris-nous quand tu veux : aucun formulaire à remplir, aucune question
            préalable.
          </Lead>
        </SectionHeading>
        <Pillars
          items={[
            {
              title: "Joy of Living",
              text: "Le plaisir de vivre, de surfer, de rire et de profiter des choses simples.",
            },
            {
              title: "Curiosity for People",
              text: "L'envie sincère de découvrir les autres : d'où ils viennent, et leurs histoires.",
            },
            {
              title: "Generosity of Spirit",
              text: "Le partage, l'entraide et l'attention aux autres, sans compter.",
            },
          ]}
        />
        <CenteredAction spacing={40}>
          <Button
            href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20parler%20avec%20quelqu%27un%20de%20la%20maison."
            arrow
          >
            Écris-nous
          </Button>
        </CenteredAction>
      </Section>
      <Separator />
      <Section id="digital-companion" labelledBy="h-dc" flush>
        <SectionHeading
          kick="Digital Companion"
          title="Quand nous sommes dans l'eau."
          titleId="h-dc"
        >
          <Lead>
            La personne qui répond à tes messages, c'est l'un de nous. Si personne ne répond tout de
            suite, c'est sans doute qu'on est à l'eau. Les tarifs, les disponibilités, les
            prestations et les réservations sont toujours confirmés par l'équipe.
          </Lead>
        </SectionHeading>
        <div className="automsg rv">
          <p className="l">Un mot avant d'aller à l'eau</p>
          <p>
            « Si je ne te réponds pas tout de suite, je suis peut-être parti surfer. Laisse-moi un
            message sur WhatsApp. Dès que je sors de l'eau, je te réponds personnellement. »
          </p>
          <div className="acts" style={{ marginTop: 18 }}>
            <Button
              href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20parler%20avec%20quelqu%27un%20de%20la%20maison."
              variant="outline"
              arrow
            >
              Écris-nous sur WhatsApp
            </Button>
          </div>
        </div>
      </Section>
      <Separator />
      <Section id="human-companion" labelledBy="h-hc" flush>
        <PhotoText
          image={{
            src: "/img/cp-porch.webp",
            alt: "Des hôtes et l'équipe sur le pas de la porte de la maison, avec le chien de la maison",
          }}
          kick="Human Companion"
          title="De vraies personnes, avant, pendant et après."
          titleId="h-hc"
        >
          <Body>
            Ceux qui te répondent sont ceux que tu rencontreras ici : les volontaires, l'équipe et
            le fondateur.
          </Body>
          <Body>
            De la première question à bien après la dernière vague, il y a toujours quelqu'un à qui
            parler.
          </Body>
          <p className="rv" style={{ marginTop: 24 }}>
            <Button
              href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20parler%20avec%20quelqu%27un%20de%20la%20maison."
              variant="outline"
              arrow
            >
              Écris-nous
            </Button>
          </p>
        </PhotoText>
      </Section>
      <Section label="Human Companion" flush>
        <CardGrid columns={3}>
          <TextCard
            title="Avant ton arrivée"
            text="Préparer ton voyage, choisir le séjour qui te convient, poser toutes tes questions, savoir comment venir."
          />
          <TextCard
            title="Pendant ton séjour"
            text="Découvrir Imsouane, recevoir des conseils locaux, trouver ce qui te fait envie, régler les petites choses du quotidien."
          />
          <TextCard
            title="Après ton départ"
            text="Garder le contact, retrouver un objet oublié, et rester dans la communauté."
          />
        </CardGrid>
      </Section>
      <Separator />
      <Section id="meet-us" labelledBy="h-mu" flush>
        <PhotoText
          image={{
            src: "/img/cp-founder.webp",
            alt: "Taoufik, fondateur d'Imsouane Surf House, sous le porche de la maison",
          }}
          kick="Meet Us"
          title="Les visages de la maison."
          titleId="h-mu"
          reverse
        >
          <Body>Taoufik, le fondateur. Surfeur d'abord, hôte depuis 2012.</Body>
        </PhotoText>
      </Section>
      <Section label="Meet Us" flush>
        <Photo
          src="/img/cp-trio.webp"
          alt="Trois amis rient sur le rooftop, le village derrière eux"
          position="30% 45%"
          className="cp-trio"
          style={{ marginBottom: 56 }}
        />
        <CardGrid columns={3} className="team">
          <TextCard
            tag="Co-gérant"
            title="Amen"
            text="Il a commencé ici comme volontaire et a rejoint l'équipe en 2023. Tu le trouveras à l'accueil, sur un skate ou sur son longboard jaune, souvent aux commandes de la musique, et derrière l'appareil photo."
          />
          <TextCard
            tag="Avec la maison depuis 2019"
            title="Abdullah"
            text="L'âme discrète des lieux. Il veille à tout, pour que tu te sentes en sécurité et à l'aise."
          />
          <TextCard
            tag="La mascotte de la maison"
            title="Poppy"
            text="La petite chatte de la maison. Tu la rencontreras à coup sûr : toujours partante pour un câlin, et très douée pour réclamer un morceau de ton assiette. Abdullah est son plus grand fan."
          >
            <Photo
              src="/img/poppy.webp"
              alt="Poppy toute petite, juste après sa naissance, endormie"
              reveal={false}
              style={{ aspectRatio: "4/3", marginTop: 18 }}
            />
          </TextCard>
          <TextCard
            tag="Quatre semaines ou plus"
            title="Les volontaires"
            text="Ils viennent du monde entier et font vivre la maison : accueil, animation, entretien, cuisine et art."
          />
        </CardGrid>
      </Section>
      <Separator />
      <Section id="our-stories" labelledBy="h-os" flush>
        <SectionHeading kick="Our Stories" title="Avec leurs mots." titleId="h-os" />
        <QuoteGrid layout="grid">
          <Quote by="Gigi, volontaire pendant plus d'un mois">
            “On s'y sent vraiment comme chez soi, loin de chez soi.”
          </Quote>
          <Quote by="Lachlan, volontaire pendant un mois">
            “Être volontaire à Imsouane Surf House, c'est l'équilibre parfait entre travail et vie.”
          </Quote>
          <Quote by="Kaylee, Canada">“C'est fou à quel point on se sent vite en famille.”</Quote>
          <Quote by="Erin, Californie, volontaire">
            “Tout le monde y est gentil, et fou de surf et de la vie !”
          </Quote>
          <Quote by="Cecilie, venue pour trois jours, restée une semaine">
            “Le mot de passe du wifi dit tout : «welcome home».”
          </Quote>
          <Quote by="Steff, six semaines à la maison">
            “Je cherchais un bon endroit pour cinq semaines de pause, et j'ai trouvé une maison loin
            de chez moi.”
          </Quote>
        </QuoteGrid>
        <Note centered>
          Des mots partagés par des hôtes et des volontaires qui ont séjourné chez nous, traduits de
          l'anglais.
        </Note>
        <CenteredAction spacing={24}>
          <TextLink href="/fr/soul-life#daily-rituals">La vie à la maison →</TextLink>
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
              Nos volontaires viennent vivre la maison de l'intérieur, surfer pendant leur temps
              libre et rencontrer des gens du monde entier.
            </Body>
            <Body>
              Le séjour commence à quatre semaines : c'est le temps qu'il faut pour apprendre la
              maison et trouver sa place. En dessous, c'est plutôt des vacances.
            </Body>
            <Note>
              Nous ne prenons pas de volontaires comme moniteurs de surf : l'encadrement reste à
              Imsouane Surf Academy.
            </Note>
          </div>
          <div>
            <ul className="ilist" style={{ gridTemplateColumns: "1fr", marginTop: 0 }}>
              <li>Accueil des hôtes</li>
              <li>Animation</li>
              <li>Entretien</li>
              <li>Aide en cuisine</li>
              <li>Artistes</li>
            </ul>
            <Body style={{ marginTop: 24 }}>
              Pour postuler, écris-nous avec quelques mots sur toi, tes compétences et ce que tu
              aimes faire, tes dates et ta flexibilité.
            </Body>
            <div className="acts rv" style={{ marginTop: 22 }}>
              <Button
                href="mailto:imsouanesurfhouse@gmail.com?subject=Candidature%20volontaire"
                arrow
              >
                Proposer ma candidature
              </Button>
            </div>
            <Note>
              Les tâches, les horaires et les conditions sont convenus avec toi avant ton arrivée.
            </Note>
          </div>
        </div>
      </Section>
      <ClosingNote
        title={
          <>
            À bientôt
            <br />
            <i>à Imsouane.</i>
          </>
        }
      >
        <Button
          href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20parler%20avec%20quelqu%27un%20de%20la%20maison."
          arrow
        >
          Écris-nous
        </Button>
        <TextLink href="#join-us">Rejoindre l'équipe</TextLink>
      </ClosingNote>
      <MobileBookBar href="https://wa.me/212688144646?text=Bonjour%20%21%20J%27aimerais%20parler%20avec%20quelqu%27un%20de%20la%20maison.">
        Écris-nous
      </MobileBookBar>
    </>
  );
}
