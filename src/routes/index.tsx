import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Globe, House, MapPin, Stethoscope, UserRound, Video } from "lucide-react";

import { PalmFrond } from "@/components/site/Brand";
import { EmergencyNote } from "@/components/site/EmergencyNote";
import { Reveal } from "@/components/site/Reveal";
import {
  ArrowLink,
  CtaButtons,
  Eyebrow,
  FaqList,
  FeatureGrid,
  Photo,
  PlanCards,
  PrivacyPromise,
  SectionHeading,
  StepsList,
  TeamSection,
} from "@/components/site/Sections";
import { photos } from "@/content/photos";
import { faqs } from "@/content/site";

const TITLE = "Well Palm | Online doctors, home nurses and care for your parents in Nigeria";
const DESCRIPTION =
  "Care management for your parents in Nigeria: their own online doctor by video consultation or phone call, nurses who visit at home, a named coordinator and a monthly report for the family.";

export const Route = createFileRoute("/")({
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
  component: Home,
});

const audiences = [
  {
    icon: Globe,
    title: "You live abroad",
    body: "In the UK, the US, Europe or Canada, with a parent at home in Nigeria. You pay from where you are. We look after them where they are.",
    to: "/families-abroad",
    link: "For families abroad",
  },
  {
    icon: MapPin,
    title: "You live in another city",
    body: "You are in Nigeria, but hours from your parents. We are the ones who visit, call and follow up between your trips home.",
    to: "/how-it-works",
    link: "How it works",
  },
  {
    icon: UserRound,
    title: "You are arranging your own care",
    body: "An adult in Nigeria who wants one doctor who knows you, seen from home, and someone to keep track of it all.",
    to: "/pricing",
    link: "See the plans",
  },
] as const;

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-wash relative overflow-hidden">
        <PalmFrond className="absolute -left-28 top-24 size-[34rem] -rotate-12 text-primary opacity-[0.05]" />
        <div className="container-page relative grid gap-12 pb-16 pt-12 sm:pb-24 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
          <div>
            <Eyebrow>Care management in Nigeria</Eyebrow>
            <h1 className="mt-4 text-[2.25rem] font-semibold leading-[1.08] tracking-tight text-balance text-foreground sm:text-5xl lg:text-[3.5rem]">
              Your parent's own doctor, by video call. Nurses at home. A coordinator who keeps it
              all together.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Well Palm looks after people in Nigeria, usually ageing parents. Doctors see them
              online, by video or phone call. Nurses visit in person. You get a written report
              every month.
            </p>
            <CtaButtons className="mt-8" />
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-foreground/80">
              <li className="flex items-center gap-2">
                <Video aria-hidden="true" className="size-4 text-primary" />
                Video or phone consultations
              </li>
              <li className="flex items-center gap-2">
                <House aria-hidden="true" className="size-4 text-primary" />
                Nurses who visit at home
              </li>
              <li className="flex items-center gap-2">
                <Stethoscope aria-hidden="true" className="size-4 text-primary" />
                The same doctor each time
              </li>
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -z-0 rotate-2 rounded-[2.25rem] bg-mint/35 sm:-inset-5"
            />
            <Photo
              src={photos.mother.src}
              alt={photos.mother.alt}
              ratio="aspect-[4/5]"
              priority
              className="relative"
            />
          </div>
        </div>
      </section>

      {/* The problem */}
      <section aria-labelledby="problem-title" className="container-page py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <Photo src={photos.daughter.src} alt={photos.daughter.alt} />
          </Reveal>
          <div>
            <SectionHeading
              id="problem-title"
              eyebrow="Distance and worry"
              title="You can't be there. We can."
            />
            <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                She says she is fine. She always says she is fine. You hear about the hospital
                visit a week later, from a cousin.
              </p>
              <p>
                You don't know what the doctor said, which tablets she is taking, or whether her
                blood pressure is being checked at all. And you are a flight away.
              </p>
              <p className="font-medium text-foreground">
                Well Palm gives her one doctor who knows her, a nurse who comes to the house, and
                one person you can call who knows what is going on.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section aria-labelledby="audiences-title" className="border-y border-border/60 bg-muted/40">
        <div className="container-page py-20 sm:py-28">
          <SectionHeading
            id="audiences-title"
            eyebrow="Who it is for"
            title="For the person in Nigeria, whoever is paying"
            intro="Care always happens in Nigeria. The person paying can be anywhere."
          />
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {audiences.map((item, i) => (
              <li key={item.title} className="h-full">
                <Reveal delay={i * 70} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-7 shadow-soft sm:p-8">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                      <item.icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{item.body}</p>
                    <Link
                      to={item.to}
                      className="mt-6 inline-flex w-fit items-center gap-2 rounded font-semibold text-primary underline-offset-4 hover:text-primary-deep hover:underline"
                    >
                      {item.link}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-6">
            <p className="rounded-3xl border border-dashed border-primary/30 bg-card/60 px-7 py-5 text-foreground/85">
              Are you a nurse or a doctor in Nigeria? We offer part-time work with flexible hours.{" "}
              <Link
                to="/work-with-us"
                className="font-semibold text-primary underline underline-offset-4 hover:text-primary-deep"
              >
                Work with us
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title" className="container-page py-20 sm:py-28">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Five steps, and one person keeping track"
          intro="There is no list of doctors to browse. We assign a verified doctor who follows your parent over months."
        />
        <div className="mt-12">
          <StepsList />
        </div>
        <Reveal className="mt-10">
          <ArrowLink to="/how-it-works">How it works, in full</ArrowLink>
        </Reveal>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" className="border-y border-border/60 bg-muted/40">
        <div className="container-page py-20 sm:py-28">
          <SectionHeading
            id="features-title"
            eyebrow="What they get"
            title="Telemedicine, with real people around it"
            intro="An online doctor is only part of looking after someone. The rest is visits, follow-up and someone who notices."
          />
          <div className="mt-12">
            <FeatureGrid />
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            <Reveal>
              <Photo src={photos.nurse.src} alt={photos.nurse.alt} />
            </Reveal>
            <Reveal delay={90}>
              <Photo src={photos.doctor.src} alt={photos.doctor.alt} />
            </Reveal>
          </div>
        </div>
      </section>

      <PrivacyPromise />

      <TeamSection />

      {/* Plans teaser */}
      <section aria-labelledby="plans-title" className="container-page py-20 sm:py-28">
        <SectionHeading
          id="plans-title"
          eyebrow="Plans"
          title="Three plans, charged monthly"
          intro="Prices are being finalised. Nothing is charged until a coordinator has spoken to the person and taken them on."
        />
        <div className="mt-12">
          <PlanCards compact />
        </div>
        <Reveal className="mt-10">
          <ArrowLink to="/pricing">See what each plan includes</ArrowLink>
        </Reveal>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="border-t border-border/60 bg-muted/40">
        <div className="container-page grid gap-12 py-20 sm:py-28 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading id="faq-title" eyebrow="Questions" title="What families ask us first" />
            <Reveal className="mt-8 space-y-6">
              <EmergencyNote />
              <ArrowLink to="/faq">All questions</ArrowLink>
            </Reveal>
          </div>
          <Reveal>
            <FaqList items={faqs.slice(0, 5)} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
