import { createFileRoute } from "@tanstack/react-router";
import { FileText, PhoneCall, Stethoscope } from "lucide-react";

import { EmergencyNote } from "@/components/site/EmergencyNote";
import { Reveal } from "@/components/site/Reveal";
import {
  ArrowLink,
  CtaButtons,
  PageHero,
  Photo,
  PrivacyPromise,
  SectionHeading,
  StepsList,
} from "@/components/site/Sections";
import { photos } from "@/content/photos";

const TITLE = "How it works | Online doctor, home nurses and a coordinator | Well Palm";
const DESCRIPTION =
  "How Well Palm looks after your parent in Nigeria: sign up, a coordinator calls for their consent, we assign their own doctor for video consultations, nurses visit at home, and you get a monthly report.";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorks,
});

const people = [
  {
    icon: PhoneCall,
    title: "The coordinator",
    body: "A named person who knows your family. They make the first call, follow up after consultations and visits, and call back within the hour during the day.",
  },
  {
    icon: Stethoscope,
    title: "The doctor",
    body: "Registered with the Medical and Dental Council of Nigeria. We check the registration ourselves. They see your parent by video or phone call, and stay with them over months.",
  },
  {
    icon: FileText,
    title: "The monthly report",
    body: "Readings over the month, what happened, and what needs attention. A person checks it before it is sent to you.",
  },
];

function HowItWorks() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="From the first call to the monthly report"
        intro="Well Palm is care management, not a doctor marketplace. Nobody browses or picks doctors. We assign one who gets to know your parent, and we organise everything around them."
      >
        <CtaButtons />
      </PageHero>

      <section aria-labelledby="steps-title" className="container-page py-20 sm:py-28">
        <SectionHeading
          id="steps-title"
          eyebrow="Step by step"
          title="What happens after you sign up"
        />
        <div className="mt-12 max-w-4xl">
          <StepsList detailed />
        </div>
      </section>

      <section aria-labelledby="online-title" className="border-y border-border/60 bg-muted/40">
        <div className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <SectionHeading
              id="online-title"
              eyebrow="Online and in person"
              title="What happens online, and what happens at home"
            />
            <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                <strong className="font-semibold text-foreground">Online:</strong> consultations
                with the doctor. This is telemedicine: a video consultation, or a phone call, from
                their own chair. No travel and no queues.
              </p>
              <p>
                <strong className="font-semibold text-foreground">At home:</strong> nurses visit
                to take readings. Medicines are delivered to the house.
              </p>
              <p>
                <strong className="font-semibold text-foreground">Every day:</strong> a blood
                pressure check-in from the app. A dangerous reading alerts a coordinator at once.
              </p>
            </Reveal>
            <Reveal className="mt-8">
              <EmergencyNote />
            </Reveal>
          </div>
          <div className="grid gap-4">
            <Reveal>
              <Photo src={photos.doctor.src} alt={photos.doctor.alt} />
            </Reveal>
            <Reveal delay={90}>
              <Photo src={photos.nurse.src} alt={photos.nurse.alt} />
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="people-title" className="container-page py-20 sm:py-28">
        <SectionHeading
          id="people-title"
          eyebrow="Who does what"
          title="Three things that hold it together"
        />
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {people.map((item, i) => (
            <li key={item.title} className="h-full">
              <Reveal delay={i * 70} className="h-full">
                <div className="h-full rounded-3xl border border-border/70 bg-card p-7 shadow-soft sm:p-8">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                    <item.icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ArrowLink to="/pricing">See the plans</ArrowLink>
          <ArrowLink to="/faq">Read the questions</ArrowLink>
        </Reveal>
      </section>

      <PrivacyPromise />
    </>
  );
}
