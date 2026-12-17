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
  title: "SurfRevive — Seven nights with Imsouane Surf Academy",
  description:
    "SurfRevive: seven nights at Imsouane Surf House with 12 hours of surf coaching, a guaranteed ratio of one coach for four surfers, yoga, surfskate, Surf Lab and Surfuel half board. From €590 per person.",
};

export default function SurfrevivePage() {
  return (
    <>
      <div className="hb v2">
        <PageHero
          image={{
            src: "/img/surfrevive.webp",
            alt: "Surfers walking into the sea with their boards, seagulls on the shore",
            ratio: 1.442,
            mobileRatio: 1.442,
          }}
          eyebrow="Surf camp in Imsouane · Beginners and intermediates"
          title="SurfRevive"
          facts="7 nights · Arrive on Saturday or Sunday · 12 hours of coached surf"
          price="From €590 per person in a shared dorm"
          option="Classic Longboard option for intermediates: +€100 per person"
        >
          <Button
            href="https://imsouane-surf-house.bookinglayer.com/en/product/the-foundation-surf-roots-and-reset"
            arrow
          >
            Check availability
          </Button>
          <a className="sec" href="#tracks">
            Compare the two tracks
          </a>
        </PageHero>
        <Block kick="The week" title="Surf, breathe, eat well." titleId="h-wk">
          <SketchRow>
            <SketchCard sketch={<SurfboardSketch />} title="Surf">
              12 hours of coached surf with the Surf Academy
            </SketchCard>
            <SketchCard sketch={<YogaMatSketch />} title="Breathe">
              Four 1-hour yoga sessions with Feel Light
            </SketchCard>
            <SketchCard sketch={<SharedTableSketch />} title="Eat">
              Breakfast and dinner every day with Surfuel
            </SketchCard>
          </SketchRow>
          <div className="scene">
            <p className="rv">
              On Friday evening, a big couscous in the middle of the shared table.
            </p>
            <Photo src="/img/couscous.webp" alt="A traditional vegetable couscous" />
          </div>
        </Block>
        <Block
          id="tracks"
          kick="One programme, one option"
          title="Two tracks, the same 12 hours."
          titleId="h-tk"
        >
          <div className="cmpw" style={{ marginTop: 30 }}>
            <Photo
              src="/img/lb-glide.webp"
              alt="A longboarder walking the board on a small wave, in black and white"
              style={{ aspectRatio: "10/7" }}
            />
            <div className="rv">
              <table className="cmp">
                <caption>
                  Surf Progression and Classic Longboard compared. Prices per person, 7 nights in a
                  shared dorm.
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
                    <th scope="row">Level</th>
                    <td>Beginner, Intermediate I or II</td>
                    <td>Intermediate</td>
                  </tr>
                  <tr>
                    <th scope="row">Group sessions</th>
                    <td>6 × 2 h, up to 4 students per coach</td>
                    <td>4 × 2 h, up to 4 students per coach</td>
                  </tr>
                  <tr>
                    <th scope="row">One-to-one sessions</th>
                    <td>—</td>
                    <td>2 × 2 h with your coach</td>
                  </tr>
                  <tr>
                    <th scope="row">Total coaching</th>
                    <td>12 h</td>
                    <td>12 h</td>
                  </tr>
                  <tr className="prc">
                    <th scope="row">From</th>
                    <td>€590</td>
                    <td>
                      €690<span className="dl">+€100 per person</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <Note>
                To choose Classic Longboard, select “Surf Longboard” when booking SurfRevive.
                Intermediate surfers only.
              </Note>
            </div>
          </div>
        </Block>
        <Block id="rhythm" kick="The rhythm" title="Monday to Friday." titleId="h-rk">
          <WeekRhythm
            days={[
              { day: "Mon", sessions: 2, note: "2 sessions" },
              { day: "Tue", sessions: 1, note: "1 session" },
              { day: "Wed", sessions: 0, note: "recovery" },
              { day: "Thu", sessions: 1, note: "1 session" },
              { day: "Fri", sessions: 2, note: "2 sessions" },
            ]}
          />
          <p className="note2 rv">
            Both arrivals join the same programme. The assessments are part of the six sessions.
            Conditions may change the organisation.
          </p>
          <details className="sb-detail" style={{ marginTop: 28 }}>
            <summary>See the week day by day</summary>
            <div className="in">
              <WeekSchedule
                label="See the week day by day"
                columns={["Day", "Surf: session and goal", "Other activities and house life"]}
                tracks={[
                  {
                    id: "sp",
                    label: "Surf Progression",
                    days: [
                      {
                        day: "Saturday / Sunday",
                        surf: "Arrival, welcome and presentation of the stay. No surf lesson scheduled.",
                        other:
                          "Meeting the group, local immersion, first dinner. Society Sunset on Saturday; local dinner on Sunday.",
                      },
                      {
                        day: "Monday",
                        surf: (
                          <>
                            <b>Morning:</b> diagnostic assessment (2 h). <b>Afternoon:</b> group
                            coaching, adapted to your goals (2 h).
                          </>
                        ),
                        other: "Briefings before both sessions; 30-minute debrief before dinner.",
                      },
                      {
                        day: "Tuesday",
                        surf: "Technical coaching (2 h), individual goals.",
                        other:
                          "Surf Lab 1 h; surfskate 2 h (target slot 5–7 pm); 30-minute debrief.",
                      },
                      {
                        day: "Wednesday",
                        surf: "No coached surf session: active recovery.",
                        other: "Yoga 1 h, video analysis no. 1, free time and local discovery.",
                      },
                      {
                        day: "Thursday",
                        surf: "Consolidating your skills (2 h) and adapting the exercises.",
                        other:
                          "Surf Lab 1 h; surfskate 2 h (target slot 5–7 pm); 30-minute debrief.",
                      },
                      {
                        day: "Friday",
                        surf: (
                          <>
                            <b>Morning:</b> coaching and autonomy (2 h). <b>Afternoon:</b> final
                            practical assessment (2 h).
                          </>
                        ),
                        other:
                          "Video analysis no. 2; individual review of at least 30 minutes; progress log and certificate according to skills; couscous.",
                      },
                      {
                        day: "Saturday / Sunday",
                        surf: "Departure after 7 nights.",
                        other:
                          "Last breakfast and departure; if your stay includes Saturday, you share the rhythm of the house before leaving on Sunday.",
                      },
                    ],
                  },
                  {
                    id: "lb",
                    label: "Classic Longboard",
                    days: [
                      {
                        day: "Saturday / Sunday",
                        surf: "Arrival, welcome and presentation of the stay. No surf lesson scheduled.",
                        other:
                          "Meeting the group, local immersion, first dinner. Society Sunset on Saturday; local dinner on Sunday.",
                      },
                      {
                        day: "Monday",
                        surf: (
                          <>
                            <b>Morning ·</b> Group assessment (2 hours). <b>Afternoon ·</b> Group
                            longboard coaching (2 hours).
                          </>
                        ),
                        other: "Briefings before both sessions; 30-minute debrief before dinner.",
                      },
                      {
                        day: "Tuesday",
                        surf: "One-to-one longboard coaching (2 hours).",
                        other:
                          "Surf Lab 1 h; surfskate 2 h (target slot 5–7 pm); 30-minute debrief.",
                      },
                      {
                        day: "Wednesday",
                        surf: "Active recovery. No coached surf session.",
                        other: "Yoga 1 h, video analysis no. 1, free time and local discovery.",
                      },
                      {
                        day: "Thursday",
                        surf: "One-to-one longboard coaching (2 hours).",
                        other:
                          "Surf Lab 1 h; surfskate 2 h (target slot 5–7 pm); 30-minute debrief.",
                      },
                      {
                        day: "Friday",
                        surf: (
                          <>
                            <b>Morning ·</b> Group longboard coaching (2 hours). <b>Afternoon ·</b>{" "}
                            Final group assessment (2 hours).
                          </>
                        ),
                        other:
                          "Video analysis no. 2; individual review of at least 30 minutes, separate from your one-to-one sessions in the water; progress log and certificate according to skills; couscous.",
                      },
                      {
                        day: "Saturday / Sunday",
                        surf: "Departure after 7 nights.",
                        other:
                          "Last breakfast and departure; if your stay includes Saturday, you share the rhythm of the house before leaving on Sunday.",
                      },
                    ],
                  },
                ]}
              />
              <Note>
                Every day: Sunset Tea, rest and life at the house. The four yoga sessions are spread
                over the week, one of them on Wednesday. Times in the water follow the conditions:
                tides and safety come first. The two assessments are part of the six surf sessions.
                Your one-to-one sessions are planned for Tuesday and Thursday. Days and times may
                change with the tides and sea conditions. Your week includes six two-hour sessions,
                two of them with a coach all to yourself.
              </Note>
            </div>
          </details>
        </Block>
        <Block
          id="included-week"
          kick="What is included"
          title="Everything is planned, except lunch."
          titleId="h-ik"
        >
          <div className="incl">
            <p className="rv">
              Accommodation, half board, surf, yoga, surfskate, Surf Lab, video analysis and review.
            </p>
            <Disclosure summary="See everything included">
              <ul className="ilist">
                <li>
                  7 nights, 7 breakfasts and 7 dinners, from the arrival dinner to the departure
                  breakfast
                </li>
                <li>12 hours of coached surf and four 1-hour yoga sessions</li>
                <li>Surfskate: 2 sessions of 2 hours</li>
                <li>Surf Lab: 2 sessions of 1 hour</li>
                <li>2 video analysis sessions, 3 debriefs and a final individual review</li>
                <li>Your progress log and, according to your skills, an internal certificate</li>
                <li>
                  Surf and surfskate equipment: open access subject to availability and safety,
                  adapted to your level, lycra lent
                </li>
              </ul>
            </Disclosure>
            <Note style={{ marginTop: 18 }}>
              <b>Not included:</b> lunch and the airport transfer, an option paid directly to the
              driver. Evening service is planned from 15 January 2027, subject to preparation.
            </Note>
          </div>
        </Block>
        <Block kick="Before you choose" title="Where you sleep" titleId="h-bk">
          <div className="split">
            <Photo
              src="/img/os-dorm.webp"
              alt="The shared dorm, wooden bunk beds"
              className="phv"
              style={{ aspectRatio: "3/4" }}
            />
            <div className="txt rv">
              <p>
                The shared dorm, where the price starts. Room type and final price depend on your
                booking.
              </p>
              <p>
                <InlineLink href="/original-stays#rooms">See the rooms →</InlineLink>
              </p>
              <figure className="quote" style={{ marginTop: 28, textAlign: "left" }}>
                <blockquote lang="en">
                  “The surf lesson was also outstanding and so much fun.”
                </blockquote>
                <figcaption>Sabine B. · Google</figcaption>
              </figure>
            </div>
          </div>
        </Block>
        <div className="faqw">
          <Faq
            kick="Questions"
            title="Before you book"
            items={[
              {
                question: "Do I need to know how to surf?",
                answer:
                  "No. SurfRevive welcomes beginners as well as surfers who want to progress. Your level is assessed on Monday morning.",
              },
              {
                question: "When do I arrive?",
                answer:
                  "On Saturday or Sunday. Both arrivals join the same programme from Monday to Friday.",
              },
              {
                question: "What happens if the conditions are not right?",
                answer:
                  "Sessions are adapted, moved or interrupted when necessary. Times in the water follow the tides, and safety comes first.",
              },
              {
                question: "Can someone join me without surfing?",
                answer: (
                  <>
                    Send us your dates on{" "}
                    <SmartLink href="https://wa.me/212688144646">WhatsApp</SmartLink>: we look at
                    each situation individually.
                  </>
                ),
              },
            ]}
          />
        </div>
        <section className="endc" id="end" aria-labelledby="h-end">
          <h2 id="h-end">Your week in Imsouane.</h2>
          <p className="pri">From €590 per person in a shared dorm</p>
          <p className="small" style={{ marginTop: 6 }}>
            Classic Longboard option for intermediates: +€100 per person
          </p>
          <div className="acts2">
            <Button
              href="https://imsouane-surf-house.bookinglayer.com/en/product/the-foundation-surf-roots-and-reset"
              arrow
            >
              Check availability
            </Button>
          </div>
          <p className="small" style={{ marginTop: 22 }}>
            <InlineLink href="/academy">How we coach →</InlineLink>
          </p>
        </section>
      </div>
      <MobileBookBar
        href="https://imsouane-surf-house.bookinglayer.com/en/product/the-foundation-surf-roots-and-reset"
        note="From €590 per person in a shared dorm"
      >
        Check availability
      </MobileBookBar>
    </>
  );
}
