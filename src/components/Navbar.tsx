import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { LogoWithName } from "@/components/Logo";
import { useServices } from "@/lib/useServices";
import { demoLink } from "@/lib/demoLink";
import { trackEvent } from "@/lib/analytics";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Our Work", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const SERVICES = useServices();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setServicesOpen(false);
      }
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-2.5 py-2 text-sm font-medium transition ${
      isActive ? "text-white" : "text-white/70 hover:text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl"
          : "bg-ink"
      }`}
    >
      <nav
        className="container-shell flex h-16 items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        <Link to="/" aria-label="Arhan Digital home" className="shrink-0">
          <LogoWithName />
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className={`flex items-center gap-1 rounded-full px-2.5 py-2 text-sm font-medium transition ${
                location.pathname.startsWith("/services")
                  ? "text-white"
                  : "text-white/70 hover:text-white"
              }`}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={(event) =>
                setServicesOpen(
                  event.detail > 0 &&
                    window.matchMedia("(hover: hover)").matches
                    ? true
                    : !servicesOpen,
                )
              }
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3">
                <div className="grid max-h-[75vh] grid-cols-2 gap-1 overflow-y-auto rounded-2xl border border-white/10 bg-ink/95 p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/services/${service.slug}`}
                      className="group rounded-xl px-4 py-3 transition hover:bg-white/5"
                    >
                      <span className="block text-sm font-semibold text-white">
                        <span className="mr-2 text-xs text-brand-400">
                          {service.number}
                        </span>
                        {service.shortName}
                      </span>
                      
                    </Link>
                  ))}
                  <Link
                    to="/services"
                    className="col-span-2 mt-1 flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    All services and prices
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link to="/#pricing" className="px-3 py-2 text-sm font-medium text-white/80 hover:text-white">Pricing</Link>
          {NAV_LINKS.slice(1).map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label === "ReviewQR" ? "ReviewQR" : link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden lg:block">
          <a
            href={demoLink(location.pathname)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:bg-stone-200"
            onClick={() => trackEvent("whatsapp_click", { location: "header" })}
          >
            WhatsApp demo
          </a>
        </div>

        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          onClick={(e) => {
            if ((e.target as Element).closest("a")) {
              setOpen(false);
              setServicesOpen(false);
            }
          }}
          className="border-t border-white/10 bg-ink/95 backdrop-blur-xl lg:hidden"
        >
          <div className="container-shell flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-4">
            <Link
              to="/"
              className="rounded-xl px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5"
            >
              Home
            </Link>
            <button
              type="button"
              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5"
              onClick={() => setServicesOpen((v) => !v)}
              aria-expanded={servicesOpen}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              />
            </button>
            {servicesOpen && (
              <div className="ml-3 flex flex-col gap-0.5 border-l border-white/10 pl-3">
                <Link
                  to="/services"
                  className="px-3 py-3 text-sm text-brand-300"
                >
                  All services and prices
                </Link>
                {SERVICES.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="rounded-lg px-3 py-2.5 text-sm text-white/70 hover:bg-white/5 hover:text-white"
                  >
                    {service.shortName}
                  </Link>
                ))}
              </div>
            )}
            <Link to="/#pricing" className="rounded-xl px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5">Pricing</Link>
            {NAV_LINKS.slice(1).map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-xl px-4 py-3 text-sm font-medium text-white/80 hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={demoLink(location.pathname)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-3"
              onClick={() =>
                trackEvent("whatsapp_click", { location: "mobile_menu" })
              }
            >
              WhatsApp demo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
