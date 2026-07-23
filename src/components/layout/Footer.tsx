import { Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/ui/BrandIcons";
import { Logo } from "@/components/ui/Logo";
import { navLinks } from "@/lib/data";
import { site, whatsappHref } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-soft">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg-muted">
              {site.tagline}. Excelência técnica, transparência e paixão por
              alta performance.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Stop Car Blu"
                className="inline-flex size-10 items-center justify-center rounded-full border border-line-soft text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <InstagramIcon className="size-4.5" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da Stop Car Blu"
                className="inline-flex size-10 items-center justify-center rounded-full border border-line-soft text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <FacebookIcon className="size-4.5" />
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp da Stop Car Blu"
                className="inline-flex size-10 items-center justify-center rounded-full border border-line-soft text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
              >
                <MessageCircle className="size-4.5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-fg">
              Navegação
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-fg-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-fg">
              Contato
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-fg-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent" />
                <a
                  href={site.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-accent"
                >
                  {site.address.street}, {site.address.district}
                  <br />
                  {site.address.city} – {site.address.state}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="size-4 shrink-0 text-accent" />
                <a href={`tel:${site.phoneE164}`} className="transition-colors hover:text-accent">
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-fg">
              Horários
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-fg-muted">
              {site.hours.map((h) => (
                <li key={h.day} className="flex items-center gap-2.5">
                  <Clock className="size-4 shrink-0 text-accent" />
                  <span>
                    {h.day}: {h.time}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 aspect-[21/6] w-full overflow-hidden rounded-2xl border border-line grayscale contrast-125 transition-[filter] duration-500 hover:grayscale-0">
          <iframe
            title={`Mapa — ${site.name}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              `${site.address.street}, ${site.address.city}`
            )}&output=embed`}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-xs text-fg-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <p>Feito com precisão de engenharia.</p>
        </div>
      </div>
    </footer>
  );
}
