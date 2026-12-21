import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { nav } from "@/content/site";

import { Wordmark } from "./Brand";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
        <Link to="/" aria-label="Well Palm home" className="rounded-xl text-primary-deep">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary-deep"
                  activeProps={{ className: "bg-secondary text-primary-deep", "aria-current": "page" }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="lg" className="hidden sm:inline-flex">
            <a href="#get-the-app">Get the app</a>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon-lg" className="lg:hidden" aria-label="Open menu">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[88vw] max-w-sm bg-background p-6">
              <SheetHeader className="p-0 text-left">
                <SheetTitle className="text-primary-deep">
                  <Wordmark />
                </SheetTitle>
                <SheetDescription className="sr-only">Site menu</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="mt-8">
                <ul className="flex flex-col gap-1">
                  {[{ to: "/", label: "Home" } as const, ...nav].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className="block rounded-2xl px-4 py-3.5 text-lg font-medium text-foreground hover:bg-secondary"
                        activeOptions={{ exact: true }}
                        activeProps={{
                          className: "bg-secondary text-primary-deep",
                          "aria-current": "page",
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-8 flex flex-col gap-3">
                <Button asChild size="xl">
                  <a href="#get-the-app" onClick={() => setOpen(false)}>
                    Get the app
                  </a>
                </Button>
                <Button asChild size="xl" variant="outline">
                  <a href="#contact" onClick={() => setOpen(false)}>
                    Talk to us
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
