import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, ImageOff } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { faqs, features, links, plans, steps, type Faq } from "@/content/site";
import { showTeamPlaceholders, team, type TeamMember, type TeamRole } from "@/content/team";
import { cn } from "@/lib/utils";

import { PalmFrond } from "./Brand";
import { Reveal } from "./Reveal";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-sm font-semibold uppercase tracking-[0.14em] text-primary", className)}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  id,
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  id?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className="mt-3 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-[2.75rem] sm:leading-[1.1]"
      >
        {title}
      </h2>
      {intro && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}

/** Top-of-page heading block for the inner pages. */
export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  return (
    <section className="hero-wash relative overflow-hidden border-b border-border/60">
      <PalmFrond className="absolute -right-24 -top-16 size-[30rem] text-primary opacity-[0.06]" />
      <div className="container-page relative py-16 sm:py-24">
        <div className="max-w-3xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl sm:leading-[1.05]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {intro}
          </p>
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/** An illustrative photograph. Never give it a caption naming a person, title or registration. */
export function Photo({
  src,
  alt,
  className,
  ratio = "aspect-[3/2]",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("overflow-hidden rounded-[1.75rem] bg-muted shadow-lift", ratio, className)}>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className="size-full object-cover"
      />
    </div>
  );
}

export function StepsList({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className={cn("grid gap-4", !detailed && "lg:grid-cols-5")}>
      {steps.map((step, i) => (
        <li key={step.title} className="h-full">
          <Reveal delay={detailed ? 0 : i * 70} className="h-full">
            <div
              className={cn(
                "h-full rounded-3xl border border-border/70 bg-card p-6 shadow-soft",
                detailed && "grid gap-4 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-7 sm:p-8",
              )}
            >
              <span
                aria-hidden="true"
                className="flex size-11 items-center justify-center rounded-full bg-secondary text-base font-semibold text-primary-deep"
              >
                {i + 1}
              </span>
              <div className={cn(!detailed && "mt-5")}>
                <h3 className={cn("font-semibold text-foreground", detailed ? "text-2xl" : "text-lg")}>
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p
                  className={cn(
                    "mt-2 leading-relaxed text-muted-foreground",
                    detailed ? "text-lg text-foreground/85" : "text-[0.9375rem]",
                  )}
                >
                  {step.body}
                </p>
                {detailed && (
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{step.detail}</p>
                )}
              </div>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function FeatureGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((feature, i) => (
        <li key={feature.title} className="h-full">
          <Reveal delay={(i % 4) * 70} className="h-full">
            <div className="h-full rounded-3xl border border-border/70 bg-card p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
                <feature.icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

const placeholderRoles: TeamRole[] = ["Coordinator", "Doctor", "Nurse"];

function TeamCard({ member, role }: { member?: TeamMember; role: TeamRole }) {
  return (
    <div className="h-full overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft">
      {member?.photo ? (
        <img
          src={member.photo}
          alt={`${member.name}, ${member.role}`}
          loading="lazy"
          className="aspect-[4/3] w-full object-cover"
        />
      ) : (
        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 bg-secondary text-primary-deep">
          <ImageOff aria-hidden="true" className="size-7 opacity-60" strokeWidth={1.5} />
          <span className="text-sm font-medium">Photo coming soon</span>
        </div>
      )}
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{role}</p>
        {member ? (
          <>
            <h3 className="mt-2 text-xl font-semibold text-foreground">{member.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{member.city}</p>
            {member.registration && (
              <p className="mt-3 text-sm font-medium text-foreground/80">
                Registration: {member.registration}
              </p>
            )}
          </>
        ) : (
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {role === "Doctor" && "Name, city and MDCN registration number to be added."}
            {role === "Nurse" && "Name, city and NMCN registration number to be added."}
            {role === "Coordinator" && "Name and city to be added."}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * "Meet our team". Fill src/content/team.ts with real people. Until then it shows
 * placeholder cards (or nothing, if showTeamPlaceholders is false).
 */
export function TeamSection() {
  if (team.length === 0 && !showTeamPlaceholders) return null;
  return (
    <section aria-labelledby="team-title" className="container-page py-20 sm:py-28">
      <SectionHeading
        id="team-title"
        eyebrow="Meet our team"
        title="The people who will look after your parent"
        intro={
          team.length === 0
            ? "We will introduce our coordinators, doctors and nurses here, each with their name, city and registration number. These cards are placeholders until then."
            : "Coordinators, doctors and nurses, each named, with the registration we have checked."
        }
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {team.length === 0
          ? placeholderRoles.map((role, i) => (
              <li key={role}>
                <Reveal delay={i * 70} className="h-full">
                  <TeamCard role={role} />
                </Reveal>
              </li>
            ))
          : team.map((member, i) => (
              <li key={`${member.name}-${member.role}`}>
                <Reveal delay={(i % 3) * 70} className="h-full">
                  <TeamCard member={member} role={member.role} />
                </Reveal>
              </li>
            ))}
      </ul>
    </section>
  );
}

function Answer({ text }: { text: string }) {
  const marker = "/delete-account/";
  const at = text.indexOf(marker);
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <a
        href={links.deleteAccount}
        className="font-medium text-primary underline underline-offset-4 hover:text-primary-deep"
      >
        {marker}
      </a>
      {text.slice(at + marker.length)}
    </>
  );
}

export function FaqList({ items = faqs }: { items?: Faq[] }) {
  return (
    <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border/70 bg-card shadow-soft">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-left text-lg font-semibold text-foreground transition-colors hover:bg-secondary/60 focus-visible:outline-offset-[-4px] sm:px-8 [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown
              aria-hidden="true"
              className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
            />
          </summary>
          <p
            className={cn(
              "max-w-3xl px-6 pb-6 leading-relaxed sm:px-8",
              item.q.includes("emergency") ? "font-medium text-emergency" : "text-muted-foreground",
            )}
          >
            <Answer text={item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}

export function PlanCards({ compact = false }: { compact?: boolean }) {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {plans.map((plan, i) => (
        <li key={plan.name} className="h-full">
          <Reveal delay={i * 70} className="h-full">
            <div className="flex h-full flex-col rounded-3xl border border-border/70 bg-card p-7 shadow-soft sm:p-8">
              <h3 className="text-xl font-semibold text-foreground">{plan.name}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">{plan.who}</p>
              <p className="mt-6 inline-flex w-fit items-center rounded-full border border-dashed border-primary/40 bg-secondary px-4 py-2 text-sm font-semibold text-primary-deep">
                Price to be confirmed
              </p>
              {!compact && (
                <>
                  <p className="mt-2 text-sm text-muted-foreground">Charged monthly, by card.</p>
                  <ul className="mt-7 space-y-3 border-t border-border pt-7 text-[0.9375rem] text-foreground/85">
                    {plan.includes.map((line) => (
                      <li key={line} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                        <Check aria-hidden="true" className="mt-0.5 size-5 text-primary" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function ArrowLink({
  to,
  children,
}: {
  to: "/how-it-works" | "/families-abroad" | "/pricing" | "/work-with-us" | "/faq";
  children: ReactNode;
}) {
  return (
    <Button asChild variant="outline" size="xl">
      <Link to={to}>
        {children}
        <ArrowRight aria-hidden="true" />
      </Link>
    </Button>
  );
}

/** The two main buttons: "Get the app" and "Talk to us". */
export function CtaButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <Button asChild size="xl">
        <a href="#get-the-app">Get the app</a>
      </Button>
      <Button asChild size="xl" variant="outline">
        <a href="#contact">Talk to us</a>
      </Button>
    </div>
  );
}

/** Privacy promise, on palm green. */
export function PrivacyPromise() {
  const points = [
    "The person being cared for decides what family see.",
    "They can keep any matter private.",
    "Family are told that something is private, never what.",
    "Nothing clinical happens without their own consent, and they can withdraw it at any time.",
  ];
  return (
    <section aria-labelledby="privacy-title" className="on-dark green-wash relative overflow-hidden text-primary-foreground">
      <PalmFrond className="absolute -bottom-24 -left-20 size-[30rem] rotate-180 text-mint opacity-[0.1]" />
      <div className="container-page relative grid gap-12 py-20 sm:py-28 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mint">
            Our privacy promise
          </p>
          <h2
            id="privacy-title"
            className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-[2.75rem] sm:leading-[1.1]"
          >
            Your mother stays in charge of her own health.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
            You may be paying, but it is her care. The same goes for your father, or anyone else we
            look after. We built that in from the start.
          </p>
        </Reveal>
        <ul className="grid gap-3">
          {points.map((point, i) => (
            <li key={point}>
              <Reveal delay={i * 70}>
                <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.06] px-5 py-4">
                  <Check aria-hidden="true" className="mt-0.5 size-5 text-mint" />
                  <span className="text-[1.0625rem] leading-relaxed">{point}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
