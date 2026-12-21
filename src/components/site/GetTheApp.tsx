import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";

import { PalmFrond } from "./Brand";
import { Reveal } from "./Reveal";
import { StoreBadges } from "./StoreBadges";

/** Final call to action, shown at the bottom of every page. */
export function GetTheApp() {
  return (
    <section id="get-the-app" aria-labelledby="get-the-app-title" className="container-page py-16 sm:py-24">
      <Reveal>
        <div className="on-dark green-wash relative overflow-hidden rounded-[2rem] px-6 py-14 text-primary-foreground shadow-lift sm:px-14 sm:py-20">
          <PalmFrond className="absolute -right-16 -top-10 size-[26rem] text-mint opacity-[0.14]" />
          <div className="relative max-w-2xl">
            <h2
              id="get-the-app-title"
              className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl"
            >
              You can't be there. We can.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-foreground/85">
              Get the app, tell us who you want looked after, and a coordinator will call them.
              Nothing is charged until we have spoken to them and taken them on.
            </p>
            <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-mint">
              Get the app
            </p>
            <StoreBadges onDark className="mt-3" />
            <div className="mt-8">
              <Button asChild variant="onDark" size="xl">
                <a href="#contact">
                  <MessageCircle aria-hidden="true" />
                  Talk to us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
