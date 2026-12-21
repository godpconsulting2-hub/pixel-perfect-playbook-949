import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, CalendarClock, Mail, Wallet } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { PageHero, SectionHeading } from "@/components/site/Sections";
import { Button } from "@/components/ui/button";
import { contact } from "@/content/site";

const TITLE = "Work with us | Part-time work for nurses and doctors in Nigeria | Well Palm";
const DESCRIPTION =
  "Nurses and doctors in Nigeria: work part-time with Well Palm. Flexible hours, paid per home visit or per video or phone consultation. We check MDCN and NMCN registration.";

export const Route = createFileRoute("/work-with-us")({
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
  component: WorkWithUs,
});

const terms = [
  {
    icon: CalendarClock,
    title: "Part-time, flexible hours",
    body: "Work alongside your current job. You tell us when you are available.",
  },
  {
    icon: Wallet,
    title: "Paid per visit or consultation",
    body: "Nurses are paid for each home visit. Doctors are paid for each consultation.",
  },
  {
    icon: BadgeCheck,
    title: "Registration checked",
    body: "We check every registration ourselves: MDCN for doctors, NMCN for nurses.",
  },
];

const roles = [
  {
    title: "Nurses",
    body: "You visit people at home to take readings, such as blood pressure. You are often the person they see most, so kindness and patience matter as much as skill.",
    need: "Current registration with the Nursing and Midwifery Council of Nigeria.",
  },
  {
    title: "Doctors",
    body: "You see the same people over months, by video or phone call. This is not a marketplace: we assign you to people, and you get to know them.",
    need: "Current registration with the Medical and Dental Council of Nigeria.",
  },
];

function WorkWithUs() {
  const mailto = `mailto:${contact.careersEmail}?subject=${encodeURIComponent("Working with Well Palm")}`;
  return (
    <>
      <PageHero
        eyebrow="Work with us"
        title="For nurses and doctors in Nigeria"
        intro="We look after people at home, usually older adults, over months rather than minutes. If you want part-time work where you get to know the people you care for, we would like to hear from you."
      >
        <Button asChild size="xl">
          <a href={mailto}>
            <Mail aria-hidden="true" />
            Email us
          </a>
        </Button>
        {!contact.confirmed && (
          <p className="mt-3 text-sm text-muted-foreground">
            {contact.careersEmail} is a placeholder address. The real one is to be confirmed.
          </p>
        )}
      </PageHero>

      <section aria-labelledby="terms-title" className="container-page py-20 sm:py-28">
        <SectionHeading id="terms-title" eyebrow="The terms" title="How the work is set up" />
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {terms.map((item, i) => (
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
      </section>

      <section aria-labelledby="roles-title" className="border-t border-border/60 bg-muted/40">
        <div className="container-page py-20 sm:py-28">
          <SectionHeading id="roles-title" eyebrow="The roles" title="Who we are looking for" />
          <ul className="mt-12 grid gap-4 lg:grid-cols-2">
            {roles.map((role, i) => (
              <li key={role.title} className="h-full">
                <Reveal delay={i * 70} className="h-full">
                  <div className="h-full rounded-3xl border border-border/70 bg-card p-7 shadow-soft sm:p-9">
                    <h3 className="text-2xl font-semibold text-foreground">{role.title}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{role.body}</p>
                    <p className="mt-6 border-t border-border pt-5 text-[0.9375rem] font-medium text-foreground/85">
                      You need: {role.need}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
