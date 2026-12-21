import { createFileRoute } from "@tanstack/react-router";

import { EmergencyNote } from "@/components/site/EmergencyNote";
import { Reveal } from "@/components/site/Reveal";
import { ArrowLink, FaqList, PageHero } from "@/components/site/Sections";
import { faqs } from "@/content/site";

const TITLE = "Questions and answers | Telemedicine and home care in Nigeria | Well Palm";
const DESCRIPTION =
  "Is Well Palm a telemedicine app? Who are the online doctors? Can my mother refuse? Answers about video consultations, consent, privacy, payments and deleting your account.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Questions"
        title="Plain answers to what families ask"
        intro="If your question is not here, talk to us. A coordinator will answer it."
      />
      <section aria-label="Questions and answers" className="container-page py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <EmergencyNote className="mb-6" />
            <FaqList />
          </Reveal>
          <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ArrowLink to="/how-it-works">How it works</ArrowLink>
            <ArrowLink to="/pricing">See the plans</ArrowLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
