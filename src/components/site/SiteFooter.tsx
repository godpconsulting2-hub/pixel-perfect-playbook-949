import { Link } from "@tanstack/react-router";

import { contact, links, nav, tagline } from "@/content/site";

import { Wordmark } from "./Brand";
import { EmergencyNote } from "./EmergencyNote";

const footLink =
  "rounded text-foreground/80 underline-offset-4 hover:text-primary-deep hover:underline";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container-page py-14">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" aria-label="Well Palm home" className="inline-flex rounded-xl text-primary-deep">
              <Wordmark tagline={tagline} />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Care management in Nigeria. A named coordinator, their own doctor by video or phone
              call, nurses at home and a monthly report for the family.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-sm font-semibold text-foreground">Well Palm</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={footLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-foreground">Your account</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={links.privacy} className={footLink}>
                  Privacy policy
                </a>
              </li>
              <li>
                <a href={links.deleteAccount} className={footLink}>
                  Delete your account
                </a>
              </li>
            </ul>
          </div>

          <div id="contact" tabIndex={-1} className="scroll-mt-28">
            <h2 className="text-sm font-semibold text-foreground">Talk to us</h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground/80">
              <li>
                WhatsApp or phone:{" "}
                {contact.phone ? (
                  <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className={footLink}>
                    {contact.phone}
                  </a>
                ) : (
                  <span className="text-muted-foreground">number to be confirmed</span>
                )}
              </li>
              <li>
                Email:{" "}
                <a href={`mailto:${contact.email}`} className={footLink}>
                  {contact.email}
                </a>
                {!contact.confirmed && (
                  <span className="text-muted-foreground"> (placeholder address)</span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <EmergencyNote className="mt-12 max-w-2xl" />

        <div className="mt-8 flex flex-col gap-2 border-t border-border pt-6 text-xs leading-relaxed text-muted-foreground sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Well Palm. Care is provided in Nigeria only.</p>
          <p>
            Photographs on this site are illustrative. They do not show Well Palm staff or the
            people we look after.
          </p>
        </div>
      </div>
    </footer>
  );
}
