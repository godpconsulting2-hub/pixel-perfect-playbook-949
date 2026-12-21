import { createFileRoute } from "@tanstack/react-router";

import { Reveal } from "@/components/site/Reveal";
import { ArrowLink, PageHero, PlanCards, SectionHeading } from "@/components/site/Sections";

const TITLE = "Pricing | Well Palm care plans in Nigeria";
const DESCRIPTION =
  "Well Palm plans for one person, two people, or paying for yourself. Each includes an online doctor by video or phone consultation, home nurse visits and a coordinator. Prices to be confirmed.";

export const Route = createFileRoute("/pricing")({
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
  component: Pricing,
});

const payment = [
  {
    title: "Charged monthly, by card",
    body: "Payments are taken by card through Paystack.",
  },
  {
    title: "Nothing charged up front",
    body: "Nothing is charged until a coordinator has spoken to the person and taken them on.",
  },
  {
    title: "Receipts for extras",
    body: "Medicines and lab tests are arranged for them, each with a receipt.",
  },
];

function Pricing() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Three plans. One monthly payment."
        intro="We are finalising our prices and will publish them here. Each plan covers a named coordinator, their own doctor by video or phone call, and nurses who visit at home."
      />

      <section aria-labelledby="plans-title" className="container-page py-20 sm:py-28">
        <h2 id="plans-title" className="sr-only">
          Plans
        </h2>
        <PlanCards />
      </section>

      <section aria-labelledby="payment-title" className="border-t border-border/60 bg-muted/40">
        <div className="container-page py-20 sm:py-28">
          <SectionHeading id="payment-title" eyebrow="Paying" title="How payments work" />
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {payment.map((item, i) => (
              <li key={item.title} className="h-full">
                <Reveal delay={i * 70} className="h-full">
                  <div className="h-full rounded-3xl border border-border/70 bg-card p-7 shadow-soft">
                    <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{item.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal className="mt-10">
            <ArrowLink to="/faq">More questions</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
