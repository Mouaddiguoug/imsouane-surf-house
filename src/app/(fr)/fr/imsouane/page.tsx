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
  title: "Imsouane · Le lieu · Imsouane Surf House",
  description:
    "Imsouane, village de pêcheurs de la côte atlantique marocaine : la plus longue droite d'Afrique du Nord, le port, les racines amazighes et comment venir.",
};

export default function ImsouanePage() {
  return (
    <>
      <PageHero
        image={{
          src: "/img/ims-hero.webp",
          alt: "La baie d'Imsouane vue depuis les falaises, de longues lignes de houle",
          mobileSrc: "/img/ims-hero-m.webp",
          ratio: 1.7787,
          mobileRatio: 0.9395,
        }}
        eyebrow="Imsouane · Le lieu"
        title={
          <>
            Ici, l'océan
            <br />
            <i>donne le rythme.</i>
          </>
        }
        lead="Un port vivant, de longues vagues atlantiques et des racines amazighes. Venez pour l'océan, prenez le temps des gens."
        low
      >
        <BookButton>Réserver</BookButton>
      </PageHero>
      <Separator />
      <Section labelledBy="h-intro" flush>
        <SectionHeading
          kick="Plus qu'un spot de surf"
          title="Un village avec l'océan en son cœur."
          titleId="h-intro"
        >
          <Lead>
            Imsouane est un village de pêcheurs où le port et les vagues partagent le même cap. La
            baie ouverte, les petites rues et les collines rocheuses forment un seul paysage.
            L'océan donne le rythme, mais il ne raconte pas toute l'histoire.
          </Lead>
        </SectionHeading>
        <ChapterNav
          label="Chapitres"
          chapters={[
            {
              href: "#the-ocean",
              number: "01",
              title: "L'Océan",
              text: "Les vagues, la côte et ce que nous protégeons.",
            },
            {
              href: "#the-village",
              number: "02",
              title: "Le Village",
              text: "La vie quotidienne et la route qui vous y mène.",
            },
            {
              href: "#the-people",
              number: "03",
              title: "Les Gens d'Imsouane",
              text: "Les racines amazighes et la vie du port.",
            },
          ]}
        />
      </Section>
      <Separator />
      <ChapterTitle
        id="the-ocean"
        number="Chapitre 01"
        title="L'Océan"
        text="De longues lignes, des humeurs changeantes."
      />
      <Section id="bays-waves" labelledBy="h-bw" flush>
        <PhotoText
          image={{
            src: "/img/ims-waves.webp",
            alt: "Deux surfeurs assis sur les rochers regardent les vagues entrer dans la baie",
          }}
          kick="Baies et vagues"
          title="La plus longue droite d'Afrique du Nord."
          titleId="h-bw"
        >
          <Body>
            Dans la baie, la vague déroule le long de la pointe, pour des rides allant jusqu'à deux
            minutes. Les bons jours, elle laisse le temps de trouver son équilibre, de travailler sa
            trajectoire et de savourer la glisse.
          </Body>
          <Body>
            Autour du cap, trois spots, trois caractères. L'endroit où vous allez à l'eau dépend du
            jour et de votre niveau.
          </Body>
        </PhotoText>
      </Section>
      <Section label="The Bay, Cathedral, The Reef" flush>
        <CardGrid columns={3} className="spots">
          <PhotoCard
            tag="01 · La longue ligne"
            title="The Bay"
            keywords="Fluidité · Patience · Rythme"
          >
            Un long point break de droite, apprécié des longboarders et des surfeurs en
            apprentissage. Il peut y avoir du monde, du sable et des rochers au fond, et tous les
            jours ne sont pas des jours pour débutants.
          </PhotoCard>
          <PhotoCard
            tag="02 · L'océan ouvert"
            title="Cathedral"
            keywords="Énergie · Lecture · Respect"
          >
            Le côté d'Imsouane tourné vers le large, plus exposé à la houle, avec des vagues de
            plage et de pointe. Certaines sections sont réservées aux surfeurs expérimentés.
          </PhotoCard>
          <PhotoCard
            tag="03 · Le spot technique"
            title="The Reef"
            keywords="Connaissance · Prudence · Timing"
          >
            Un spot rocheux et exigeant. Pour surfeurs expérimentés uniquement, jamais un lieu
            d'apprentissage.
          </PhotoCard>
        </CardGrid>
        <Note centered>
          Aucune vague n'est sûre dans toutes les conditions. Vérifiez la houle, la marée et le
          vent, respectez les autres surfeurs, et demandez conseil à un coach avant d'aller à l'eau.
        </Note>
        <CenteredAction spacing={22}>
          <TextLink href="/fr/academy">Apprendre avec l'Academy →</TextLink>
        </CenteredAction>
      </Section>
      <Separator />
      <Section id="ocean-life" labelledBy="h-ol" flush>
        <PhotoText
          image={{ src: "/img/ims-ocean.webp", alt: "Un hôte accoudé à un balcon regarde la baie" }}
          kick="La vie de l'océan"
          title="Une côte à protéger."
          titleId="h-ol"
          reverse
        >
          <Body>
            Au-delà des spots, la côte appartient aux oiseaux et aux milieux littoraux. Les
            comprendre, c'est une autre façon d'apprendre à respecter ce lieu.
          </Body>
          <Body>
            L'ibis chauve, espèce menacée, possède d'importants habitats sur la côte atlantique
            voisine, notamment autour de Tamri. C'est une faune à protéger, pas une observation que
            l'on peut promettre : ne vous approchez jamais des oiseaux ni des zones de nidification.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <ChapterTitle
        id="the-village"
        number="Chapitre 02"
        title="Le Village"
        text="Un rythme donné par la mer."
      />
      <Section id="village-life" labelledBy="h-vl" flush>
        <PhotoText
          image={{
            src: "/img/ims-village.webp",
            alt: "Des calamars frits sur une table peinte en bleu, au village",
          }}
          kick="La vie du village"
          title="Un village vivant, pas seulement une vue."
          titleId="h-vl"
        >
          <Body>
            De petites rues, des restaurants locaux et des journées qui suivent l'état de la mer.
          </Body>
          <Body>
            Promenez-vous, goûtez un poisson dans le village et soutenez ceux qui y vivent. Imsouane
            est leur maison avant d'être une destination.
          </Body>
        </PhotoText>
      </Section>
      <Separator />
      <Section id="getting-here" labelledBy="h-gh" flush>
        <SectionHeading kick="Venir à Imsouane" title="Comment venir à Imsouane." titleId="h-gh">
          <Lead>
            Imsouane se trouve sur la route côtière atlantique, entre Agadir et Essaouira. La
            dernière partie quitte la route principale et descend vers le village et la baie.
          </Lead>
        </SectionHeading>
        <CardGrid columns={3} className="howto">
          <TextCard
            title="En voiture"
            text="Suivez la route côtière vers Imsouane, puis la route qui descend vers la baie. Utilisez une navigation à jour pour votre trajet."
          />
          <TextCard
            title="Sans voiture"
            text="Les transports publics et partagés évoluent. Vérifiez les services avant de partir, et prévoyez un taxi ou un transfert pour la dernière partie."
          />
          <TextCard
            title="Avant de partir"
            text="Écrivez-nous pour connaître le bon point de rendez-vous et les détails d'arrivée. Tout transfert, son prix et sa disponibilité vous sont d'abord confirmés."
          />
        </CardGrid>
        <CenteredAction spacing={36}>
          <Button href="https://wa.me/212688144646" variant="outline" arrow>
            Demander les détails d'arrivée
          </Button>
        </CenteredAction>
      </Section>
      <Separator />
      <ChapterTitle
        id="the-people"
        number="Chapitre 03"
        title="Les Gens d'Imsouane"
        text="Le village est la maison de ceux que vous y rencontrez."
      />
      <Section id="amazigh-roots" labelledBy="h-ar">
        <SectionHeading kick="Racines amazighes" title="Une culture vivante." titleId="h-ar">
          <Lead>
            La région du Souss-Massa porte un héritage amazigh bien vivant. Nous partageons ce que
            nous savons avec soin, sans transformer la culture en spectacle.
          </Lead>
        </SectionHeading>
        <CardGrid columns={3}>
          <TextCard
            tag="01 · La langue"
            title="Le tachelhit"
            text="Une langue amazighe du Souss, portée par les conversations du quotidien, la vie de famille et des générations de locuteurs."
          />
          <TextCard
            tag="02 · Le quotidien"
            title="Les savoirs du quotidien"
            text="La culture vit aussi dans la façon de travailler, de cuisiner, d'accueillir et de transmettre d'une génération à l'autre."
          />
          <TextCard
            tag="03 · Notre approche"
            title="Le respect d'abord"
            text="Écouter, demander avant de photographier quelqu'un, et se souvenir que le village est la maison de ceux que l'on rencontre."
          />
        </CardGrid>
      </Section>
      <Separator />
      <Section id="the-fishermen" labelledBy="h-fi" flush>
        <PhotoText
          image={{
            src: "/img/fi-beach.webp",
            alt: "Deux pêcheurs marchent sur la plage avec leurs cannes, suivis par des chiens",
          }}
          kick="Les pêcheurs"
          title="Le port et les rochers, chaque jour."
          titleId="h-fi"
          reverse
        >
          <Body>
            Les barques bleues et le port font partie de la vie de travail d'Imsouane. On prépare
            les filets, les bateaux vont et viennent, et la journée suit souvent la mer.
          </Body>
          <Body>
            D'autres pêchent à la canne, depuis la plage et les rochers, de l'aube au coucher du
            soleil.
          </Body>
          <Body>
            Au port, laissez de la place aux équipages, respectez les règles d'accès locales, et
            demandez toujours avant de photographier quelqu'un.
          </Body>
          <Note
            style={{
              marginTop: 18,
              letterSpacing: ".14em",
              textTransform: "uppercase",
              fontSize: 11,
            }}
          >
            Photos d'archives
          </Note>
        </PhotoText>
      </Section>
      <Section label="Les pêcheurs" flush>
        <PhotoArchive credit="Archives Imsouane Surf House">
          <ArchiveRow layout="landscapes">
            <ArchivePhoto src="/img/fi-hood.webp" alt="Un pêcheur et sa longue canne" />
            <ArchivePhoto src="/img/fi-tide.webp" alt="Un pêcheur traverse les rochers mouillés" />
          </ArchiveRow>
          <ArchiveRow layout="landscapes">
            <ArchivePhoto src="/img/fi-rocks.webp" alt="Trois pêcheurs sur les rochers" />
            <ArchivePhoto
              src="/img/fi-sunset.webp"
              alt="La pêche depuis les rochers au coucher du soleil"
            />
          </ArchiveRow>
        </PhotoArchive>
      </Section>
      <Section id="surf-pioneers" labelledBy="h-sp" flush>
        <SectionHeading kick="Les pionniers du surf" title="Notre histoire du surf." titleId="h-sp">
          <Lead>
            Ceux qui ont ramé les premiers dans cette baie, ce qu'elle a donné à un surfeur pour la
            vie, et ce que nous transmettons aujourd'hui.
          </Lead>
          <p className="rv" style={{ marginTop: 26 }}>
            <Button href="/fr/surf-pioneers" variant="outline" arrow>
              Lire l'histoire
            </Button>
          </p>
        </SectionHeading>
      </Section>
      <Separator />
      <Faq
        kick="Bon à savoir"
        title="Avant de venir"
        items={[
          {
            question: "Imsouane, c'est seulement pour les surfeurs ?",
            answer:
              "Non. Le port, les balades sur la côte, la cuisine locale et le rythme du village font partie de l'expérience, même sans jamais prendre une planche.",
          },
          {
            question: "Les débutants peuvent-ils surfer The Bay ?",
            answer:
              "Les bons jours, oui. Il peut y avoir des rochers, du monde et une houle changeante : un coach vérifie donc les conditions avant d'aller à l'eau.",
          },
          {
            question: "Peut-on visiter le port ?",
            answer:
              "Oui, en respectant l'espace de travail. Laissez de la place aux pêcheurs et demandez avant de photographier les gens.",
          },
          {
            question: "Verrai-je l'ibis chauve ?",
            answer:
              "Peut-être, mais ce n'est jamais garanti. Son habitat est protégé : gardez vos distances avec les oiseaux et les zones de nidification.",
          },
          {
            question: "Pouvez-vous m'aider à rejoindre la maison ?",
            answer:
              "Oui. Écrivez-nous avant votre départ pour les indications d'arrivée. Tout transfert est confirmé individuellement, avec son prix.",
          },
        ]}
      />
      <Separator />
      <ClosingHero
        image={{
          src: "/img/bay.webp",
          alt: "La baie d'Imsouane",
          mobileSrc: "/img/bay-m.webp",
          ratio: 1.4971,
          mobileRatio: 0.8977,
        }}
        eyebrow="Imsouane"
        title={
          <>
            Venez pour l'océan.
            <br />
            Sentez-vous chez vous.
          </>
        }
        lead="La baie, le village et la maison, à votre rythme."
      >
        <BookButton>Réserver</BookButton>
        <TextLink href="/fr/academy">Surf Academy</TextLink>
      </ClosingHero>
      <MobileBookBar>Réserver</MobileBookBar>
    </>
  );
}
