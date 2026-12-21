import { createFileRoute } from "@tanstack/react-router";
import { CreditCard, FileText, PhoneCall, ShieldCheck } from "lucide-react";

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

const TITLE = "For families abroad | Care for your parents in Nigeria | Well Palm";
const DESCRIPTION =
  "Living in the UK, US, Europe or Canada with a parent in Nigeria? Well Palm gives them their own online doctor by video consultation, nurses at home and a coordinator, and sends you a report each month.";

export const Route = createFileRoute("/families-abroad")({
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
  component: FamiliesAbroad,
});

const points = [
  {
    icon: PhoneCall,
    title: "One person to call",
    body: "A named coordinator who knows your mother or father, and knows what happened this week. They call back within the hour during the day.",
  },
  {
    icon: FileText,
    title: "A report you can read",
    body: "Every month: the readings, what happened, and what needs attention. Checked by a person before it reaches you.",
  },
  {
    icon: CreditCard,
    title: "Pay from where you are",
    body: "By card through Paystack, charged monthly. Nothing is charged until a coordinator has spoken to your parent and taken them on.",
  },
  {
    icon: ShieldCheck,
    title: "Receipts for everything",
    body: "Medicines and lab tests are arranged for them, and each one comes with a receipt. You can see where the money went.",
  },
];

function FamiliesAbroad() {
  return (
    <>
      <PageHero
        eyebrow="For families abroad"
        title="You can't be there. We can."
        intro="You are in London, Houston, Toronto or Dublin. Your mother is in Nigeria. Well Palm gives her a doctor of her own, seen by video or phone call, nurses who come to the house, and a coordinator who keeps you in the picture."
      >
        <CtaButtons />
      </PageHero>

      <section aria-labelledby="worry-title" className="container-page py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div>
            <SectionHeading
              id="worry-title"
              eyebrow="The worry"
              title="The phone call you are always half expecting"
            />
            <Reveal className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
              <p>
                You send money. You ring on Sundays. You ask a neighbour to look in. It still
                isn't the same as someone qualified keeping an eye on her.
              </p>
              <p>
                With Well Palm, her blood pressure is checked. Her doctor knows her history. If
                something needs attention, a coordinator follows it up, and you read about it in
                the monthly report instead of hearing it third-hand.
              </p>
              <p className="font-medium text-foreground">
                The care happens in Nigeria. You can be anywhere.
              </p>
            </Reveal>
          </div>
          <Reveal>
            <Photo src={photos.daughter.src} alt={photos.daughter.alt} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="abroad-points-title" className="border-y border-border/60 bg-muted/40">
        <div className="container-page py-20 sm:py-28">
          <SectionHeading
            id="abroad-points-title"
            eyebrow="What you get"
            title="Built for a son or daughter far away"
          />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {points.map((item, i) => (
              <li key={item.title} className="h-full">
                <Reveal delay={(i % 2) * 70} className="h-full">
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
        </div>
      </section>

      <section aria-labelledby="abroad-steps-title" className="container-page py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="abroad-steps-title"
              eyebrow="How it works"
              title="You sign up. We speak to them."
              intro="Your father or mother has to agree to it themselves. A coordinator calls them, explains who we are, and asks for their consent before anything else happens."
            />
            <Reveal className="mt-8">
              <Photo src={photos.father.src} alt={photos.father.alt} />
            </Reveal>
            <Reveal className="mt-8">
              <ArrowLink to="/how-it-works">How it works, in full</ArrowLink>
            </Reveal>
          </div>
          <StepsList detailed />
        </div>
      </section>

      <PrivacyPromise />
    </>
  );
}
