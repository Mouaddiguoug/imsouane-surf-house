import type { Metadata } from "next";
import { Block } from "@/components/detail/Block";
import { Disclosure } from "@/components/detail/Disclosure";
import { SketchCard, SketchRow } from "@/components/detail/SketchCards";
import { WeekRhythm } from "@/components/detail/WeekRhythm";
import { WeekSchedule } from "@/components/detail/WeekSchedule";
import { MobileBookBar } from "@/components/layout/MobileBookBar";
import { Faq } from "@/components/sections/Faq";
import { PageHero } from "@/components/sections/PageHero";
import { SharedTableSketch, SurfboardSketch, YogaMatSketch } from "@/components/sketches";
import { Photo } from "@/components/ui/Photo";
import { SmartLink } from "@/components/ui/SmartLink";
import { Button, InlineLink } from "@/components/ui/links";
import { Note } from "@/components/ui/text";

export const metadata: Metadata = {
  title: "SurfRevive — Sept nuits avec l'Imsouane Surf Academy",
  description:
    "SurfRevive : sept nuits à Imsouane Surf House avec 12 heures de coaching surf, un ratio garanti d'un coach pour quatre surfeurs, yoga, surfskate, Surf Lab et demi-pension Surfuel. À partir de 590 € par personne.",
};

export default function SurfrevivePage() {
  return (
    <>
      <div className="hb v2">
        <PageHero
          image={{
            src: "/img/surfrevive.webp",
            alt: "Des surfeurs entrent dans la mer avec leurs planches, des mouettes sur la plage",
            ratio: 1.442,
            mobileRatio: 1.442,
          }}
          eyebrow="Stage de surf à Imsouane · Débutants et intermédiaires"
          title="SurfRevive"
          facts="7 nuits · Arrivée le samedi ou le dimanche · 12 h de surf encadré"
          price="Dès 590 € par personne en dortoir partagé"
          option="Option Classic Longboard pour intermédiaires : +100 € par personne"
        >
          <Button
            href="https://imsouane-surf-house.bookinglayer.com/fr/product/the-foundation-surf-roots-and-reset"
            arrow
          >
            Voir les disponibilités
          </Button>
          <a className="sec" href="#tracks">
            Comparer les deux parcours
          </a>
        </PageHero>
        <Block kick="La semaine" title="Surfer, respirer, bien manger." titleId="h-wk">
          <SketchRow>
            <SketchCard sketch={<SurfboardSketch />} title="Surfer">
              12 h de surf encadré avec la Surf Academy
            </SketchCard>
            <SketchCard sketch={<YogaMatSketch />} title="Respirer">
              4 séances de yoga d'une heure avec Feel Light
            </SketchCard>
            <SketchCard sketch={<SharedTableSketch />} title="Manger">
              Petit-déjeuner et dîner chaque jour avec Surfuel
            </SketchCard>
          </SketchRow>
          <div className="scene">
            <p className="rv">
              Le vendredi soir, un grand couscous au milieu de la table partagée.
            </p>
            <Photo src="/img/couscous.webp" alt="Un couscous traditionnel aux légumes" />
          </div>
        </Block>
        <Block
          id="tracks"
          kick="Un programme, une option"
          title="Deux parcours, les mêmes 12 heures."
          titleId="h-tk"
        >
          <div className="cmpw" style={{ marginTop: 30 }}>
            <Photo
              src="/img/lb-glide.webp"
              alt="Un longboarder marche sur sa planche sur une petite vague, en noir et blanc"
              style={{ aspectRatio: "10/7" }}
            />
            <div className="rv">
              <table className="cmp">
                <caption>
                  Comparatif Surf Progression et Classic Longboard. Prix par personne, 7 nuits en
                  dortoir partagé.
                </caption>
                <thead>
                  <tr>
                    <td></td>
                    <th scope="col">Surf Progression</th>
                    <th scope="col">Classic Longboard</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Niveau</th>
                    <td>Débutant, Intermédiaire I ou II</td>
                    <td>Intermédiaire</td>
                  </tr>
                  <tr>
                    <th scope="row">Séances collectives</th>
                    <td>6 × 2 h, 4 élèves maximum par coach</td>
                    <td>4 × 2 h, 4 élèves maximum par coach</td>
                  </tr>
                  <tr>
                    <th scope="row">Séances individuelles</th>
                    <td>—</td>
                    <td>2 × 2 h avec votre coach</td>
                  </tr>
                  <tr>
                    <th scope="row">Coaching au total</th>
                    <td>12 h</td>
                    <td>12 h</td>
                  </tr>
                  <tr className="prc">
                    <th scope="row">Prix dès</th>
                    <td>590 €</td>
                    <td>
                      690 €<span className="dl">+100 € par personne</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <Note>
                Pour choisir Classic Longboard, sélectionnez l'option « Surf Longboard » pendant la
                réservation de SurfRevive. Niveau intermédiaire requis.
              </Note>
            </div>
          </div>
        </Block>
        <Block id="rhythm" kick="Le rythme" title="Du lundi au vendredi." titleId="h-rk">
          <WeekRhythm
            days={[
              { day: "Lun", sessions: 2, note: "2 séances" },
              { day: "Mar", sessions: 1, note: "1 séance" },
              { day: "Mer", sessions: 0, note: "récupération" },
              { day: "Jeu", sessions: 1, note: "1 séance" },
              { day: "Ven", sessions: 2, note: "2 séances" },
            ]}
          />
          <p className="note2 rv">
            Les deux arrivées rejoignent le même programme. Les évaluations font partie des six
            séances. Les conditions peuvent modifier l'organisation.
          </p>
          <details className="sb-detail" style={{ marginTop: 28 }}>
            <summary>Voir la semaine jour par jour</summary>
            <div className="in">
              <WeekSchedule
                label="Voir la semaine jour par jour"
                columns={[
                  "Jour",
                  "Surf : séance et objectif",
                  "Autres activités et vie de la maison",
                ]}
                tracks={[
                  {
                    id: "sp",
                    label: "Surf Progression",
                    days: [
                      {
                        day: "Samedi / dimanche",
                        surf: "Arrivée, accueil et présentation du séjour. Pas de cours de surf programmé.",
                        other:
                          "Rencontre du groupe, immersion locale, premier dîner. Society Sunset le samedi ; dîner local le dimanche.",
                      },
                      {
                        day: "Lundi",
                        surf: (
                          <>
                            <b>Matin :</b> évaluation diagnostique (2 h). <b>Après-midi :</b>{" "}
                            coaching en groupe, adapté à vos objectifs (2 h).
                          </>
                        ),
                        other:
                          "Briefings avant les deux séances ; débrief de 30 minutes avant le dîner.",
                      },
                      {
                        day: "Mardi",
                        surf: "Coaching technique (2 h), objectifs individuels.",
                        other:
                          "Surf Lab 1 h ; surfskate 2 h (créneau cible 17 h–19 h) ; débrief de 30 minutes.",
                      },
                      {
                        day: "Mercredi",
                        surf: "Pas de séance de surf encadrée : récupération active.",
                        other: "Yoga 1 h, analyse vidéo nº 1, temps libre et découverte locale.",
                      },
                      {
                        day: "Jeudi",
                        surf: "Consolidation des acquis (2 h) et adaptation des exercices.",
                        other:
                          "Surf Lab 1 h ; surfskate 2 h (créneau cible 17 h–19 h) ; débrief de 30 minutes.",
                      },
                      {
                        day: "Vendredi",
                        surf: (
                          <>
                            <b>Matin :</b> coaching et autonomie (2 h). <b>Après-midi :</b>{" "}
                            évaluation pratique finale (2 h).
                          </>
                        ),
                        other:
                          "Analyse vidéo nº 2 ; bilan individuel d'au moins 30 minutes ; carnet de progression et certificat selon les acquis ; couscous.",
                      },
                      {
                        day: "Samedi / dimanche",
                        surf: "Départ après 7 nuits.",
                        other:
                          "Dernier petit-déjeuner et départ ; si votre séjour inclut le samedi, vous partagez le rythme de la maison avant le départ du dimanche.",
                      },
                    ],
                  },
                  {
                    id: "lb",
                    label: "Classic Longboard",
                    days: [
                      {
                        day: "Samedi / dimanche",
                        surf: "Arrivée, accueil et présentation du séjour. Pas de cours de surf programmé.",
                        other:
                          "Rencontre du groupe, immersion locale, premier dîner. Society Sunset le samedi ; dîner local le dimanche.",
                      },
                      {
                        day: "Lundi",
                        surf: (
                          <>
                            <b>Matin ·</b> Évaluation en groupe (2 h). <b>Après-midi ·</b> Coaching
                            longboard en groupe (2 h).
                          </>
                        ),
                        other:
                          "Briefings avant les deux séances ; débrief de 30 minutes avant le dîner.",
                      },
                      {
                        day: "Mardi",
                        surf: "Coaching individuel de longboard (2 h), avec votre coach.",
                        other:
                          "Surf Lab 1 h ; surfskate 2 h (créneau cible 17 h–19 h) ; débrief de 30 minutes.",
                      },
                      {
                        day: "Mercredi",
                        surf: "Récupération active. Aucune séance de surf encadrée.",
                        other: "Yoga 1 h, analyse vidéo nº 1, temps libre et découverte locale.",
                      },
                      {
                        day: "Jeudi",
                        surf: "Coaching individuel de longboard (2 h), avec votre coach.",
                        other:
                          "Surf Lab 1 h ; surfskate 2 h (créneau cible 17 h–19 h) ; débrief de 30 minutes.",
                      },
                      {
                        day: "Vendredi",
                        surf: (
                          <>
                            <b>Matin ·</b> Coaching longboard en groupe (2 h). <b>Après-midi ·</b>{" "}
                            Évaluation finale en groupe (2 h).
                          </>
                        ),
                        other:
                          "Analyse vidéo nº 2 ; bilan individuel d'au moins 30 minutes, distinct de vos séances individuelles dans l'eau ; carnet de progression et certificat selon les acquis ; couscous.",
                      },
                      {
                        day: "Samedi / dimanche",
                        surf: "Départ après 7 nuits.",
                        other:
                          "Dernier petit-déjeuner et départ ; si votre séjour inclut le samedi, vous partagez le rythme de la maison avant le départ du dimanche.",
                      },
                    ],
                  },
                ]}
              />
              <Note>
                Chaque jour : Sunset Tea, temps de repos et vie à la maison. Les quatre séances de
                yoga sont réparties dans la semaine, dont une le mercredi. Les horaires dans l'eau
                suivent les conditions : les marées et la sécurité priment. Les deux évaluations
                font partie des six séances de surf. Les séances individuelles sont prévues le mardi
                et le jeudi. Les jours et les horaires peuvent changer selon les marées et les
                conditions en mer. Votre semaine comprend six séances de deux heures, dont deux en
                tête-à-tête avec votre coach.
              </Note>
            </div>
          </details>
        </Block>
        <Block
          id="included-week"
          kick="Ce qui est compris"
          title="Tout est prévu, sauf le déjeuner."
          titleId="h-ik"
        >
          <div className="incl">
            <p className="rv">
              Logement, demi-pension, surf, yoga, surfskate, Surf Lab, analyse vidéo et bilan.
            </p>
            <Disclosure summary="Voir tout ce qui est compris">
              <ul className="ilist">
                <li>
                  7 nuits, 7 petits-déjeuners et 7 dîners, du dîner d'arrivée au petit-déjeuner du
                  départ
                </li>
                <li>12 h de surf encadré et 4 séances de yoga d'une heure</li>
                <li>Surfskate : 2 séances de 2 h</li>
                <li>Surf Lab : 2 séances d'une heure</li>
                <li>2 analyses vidéo, 3 débriefings et un bilan individuel final</li>
                <li>Votre carnet de progression et, selon vos acquis, un certificat interne</li>
                <li>
                  Matériel de surf et de surfskate : accès libre selon disponibilité et sécurité,
                  adapté à votre niveau, lycra prêté
                </li>
              </ul>
            </Disclosure>
            <Note style={{ marginTop: 18 }}>
              <b>Non compris :</b> le déjeuner et le transfert aéroport, une option réglée
              directement au chauffeur. Le service du soir est prévu à partir du 15 janvier 2027,
              sous réserve de préparation.
            </Note>
          </div>
        </Block>
        <Block kick="Avant de choisir" title="Où l'on dort" titleId="h-bk">
          <div className="split">
            <Photo
              src="/img/os-dorm.webp"
              alt="Le dortoir partagé, lits superposés en bois"
              className="phv"
              style={{ aspectRatio: "3/4" }}
            />
            <div className="txt rv">
              <p>
                Le dortoir partagé, où commence le tarif. Le type de chambre et le prix final
                dépendent de votre réservation.
              </p>
              <p>
                <InlineLink href="/fr/original-stays#rooms">Voir les chambres →</InlineLink>
              </p>
              <figure className="quote" style={{ marginTop: 28, textAlign: "left" }}>
                <blockquote lang="en">
                  “The surf lesson was also outstanding and so much fun.”
                </blockquote>
                <figcaption>Sabine B. · Google · avis en anglais</figcaption>
              </figure>
            </div>
          </div>
        </Block>
        <div className="faqw">
          <Faq
            kick="Questions"
            title="Avant de réserver"
            items={[
              {
                question: "Faut-il savoir surfer ?",
                answer:
                  "Non. SurfRevive accueille les débutants comme les surfeurs qui veulent progresser. Votre niveau est évalué le lundi matin.",
              },
              {
                question: "Quand dois-je arriver ?",
                answer:
                  "Le samedi ou le dimanche. Les deux arrivées rejoignent le même programme du lundi au vendredi.",
              },
              {
                question: "Que se passe-t-il si les conditions ne sont pas bonnes ?",
                answer:
                  "Les séances sont adaptées, déplacées ou interrompues si nécessaire. Les horaires dans l'eau suivent les marées, et la sécurité prime.",
              },
              {
                question: "Un proche peut-il venir sans surfer ?",
                answer: (
                  <>
                    Écrivez-nous sur{" "}
                    <SmartLink href="https://wa.me/212688144646">WhatsApp</SmartLink> avec vos dates
                    : nous étudions chaque situation.
                  </>
                ),
              },
            ]}
          />
        </div>
        <section className="endc" id="end" aria-labelledby="h-end">
          <h2 id="h-end">Votre semaine à Imsouane.</h2>
          <p className="pri">Dès 590 € par personne en dortoir partagé</p>
          <p className="small" style={{ marginTop: 6 }}>
            Option Classic Longboard pour intermédiaires : +100 € par personne
          </p>
          <div className="acts2">
            <Button
              href="https://imsouane-surf-house.bookinglayer.com/fr/product/the-foundation-surf-roots-and-reset"
              arrow
            >
              Voir les disponibilités
            </Button>
          </div>
          <p className="small" style={{ marginTop: 22 }}>
            <InlineLink href="/fr/academy">Comment on vous accompagne →</InlineLink>
          </p>
        </section>
      </div>
      <MobileBookBar
        href="https://imsouane-surf-house.bookinglayer.com/fr/product/the-foundation-surf-roots-and-reset"
        note="Dès 590 € par personne en dortoir partagé"
      >
        Voir les disponibilités
      </MobileBookBar>
    </>
  );
}
