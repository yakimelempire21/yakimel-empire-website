"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { NAV_LINKS, whatsappUrl } from "@/lib/site";
import { consultationHref } from "@/lib/services";

const PRIMARY_NAV = NAV_LINKS.filter((l) => l.href !== "/careers");

const SERVICES_MENU = [
  { index: "01", title: "Business Website", body: "$1,500 + $199/mo · Live in 7 days", href: "/pricing" },
  { index: "02", title: "Shopify Store Rebuild", body: "$2,500 + $149/mo · Live in 14 days", href: "/pricing" },
  { index: "03", title: "Clinic & Booking", body: "$3,000 + $399/mo · Online booking", href: "/demo/clinic" },
  { index: "04", title: "Custom Apps & AI", body: "From $8,000 · Software & automation", href: consultationHref("Custom App & AI Systems") },
];

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand";

function Logo() {
  return (
    <Link href="/" className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-md ${focus}`} aria-label="Yakimel Empire — home">
      <Image src="/yakimel-icon.png" alt="" width={34} height={34} priority className="h-8 w-8 object-contain" />
      <span className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap">
        Yakimel Empire
      </span>
    </Link>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const wa = whatsappUrl("Hi Yakimel Empire, I'd like to talk about a project.");

  const isActive = (href: string) => !href.includes("#") && (pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServicesSoon = () => {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 120);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
          scrolled
            ? "border-b border-ink/10 bg-bg/92 backdrop-blur-xl"
            : "border-b border-ink/[0.06] bg-bg/75 backdrop-blur-md"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 md:px-10"
        >
          {/* Zone 1: Brand wordmark */}
          <Logo />

          {/* Zone 2: 5 clean single-line text links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {PRIMARY_NAV.map((link) => {
              const active = isActive(link.href);
              if (link.href === "/services") {
                return (
                  <li key={link.label} className="relative" onMouseEnter={openServices} onMouseLeave={closeServicesSoon}>
                    <button
                      type="button"
                      aria-expanded={servicesOpen}
                      aria-haspopup="true"
                      onClick={() => setServicesOpen((v) => !v)}
                      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-1 text-sm font-medium transition-colors ${focus} ${
                        active || servicesOpen ? "text-brand" : "text-ink/80 hover:text-ink"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform duration-150 ${servicesOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-1/2 top-full w-[520px] -translate-x-1/2 pt-4"
                        >
                          <div className="rounded-2xl border border-ink/12 bg-surface p-3 shadow-[0_24px_56px_-24px_rgba(11,38,32,0.28)]">
                            <ul className="grid grid-cols-2 gap-1">
                              {SERVICES_MENU.map((s) => (
                                <li key={s.title}>
                                  <Link
                                    href={s.href}
                                    onClick={() => setServicesOpen(false)}
                                    className={`block rounded-xl p-3.5 transition-colors hover:bg-bg ${focus}`}
                                  >
                                    <span className="font-mono text-[11px] font-medium text-gold">{s.index}.</span>
                                    <span className="mt-1 block text-sm font-semibold text-ink">{s.title}</span>
                                    <span className="mt-0.5 block text-xs tabular-nums text-dim">{s.body}</span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                            <Link
                              href="/services"
                              onClick={() => setServicesOpen(false)}
                              className={`mt-2 flex items-center justify-between rounded-xl border-t border-ink/8 bg-bg px-4 py-3 text-sm font-semibold text-brand transition-colors hover:bg-cream ${focus}`}
                            >
                              <span>Explore all packages &amp; pricing</span>
                              <ArrowRight size={15} aria-hidden="true" />
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              }
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`block shrink-0 whitespace-nowrap py-1 text-sm font-medium underline-offset-8 transition-colors hover:text-ink hover:underline ${focus} ${
                      active ? "text-brand underline decoration-gold" : "text-ink/80"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Zone 3: 1 primary CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href="/consultation"
              className={`inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark ${focus}`}
            >
              Book a Free Call
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className={`flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5 lg:hidden ${focus}`}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </nav>
      </header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-bg lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex items-center justify-between border-b border-ink/10 px-6 py-4">
              <Logo />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className={`flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-ink/5 ${focus}`}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>

            <ul className="flex-1 px-6 pt-4">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.04 * i }}
                  className="border-b border-ink/10"
                >
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className={`flex items-center justify-between py-4 font-display text-2xl font-medium ${
                      isActive(link.href) ? "text-brand" : "text-ink"
                    }`}
                  >
                    {link.label}
                    <ArrowRight size={18} aria-hidden="true" className="text-ink/40" />
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="space-y-3 px-6 pb-10 pt-6">
              <Link
                href="/consultation"
                onClick={() => setMenuOpen(false)}
                className="block w-full rounded-full bg-brand px-8 py-4 text-center text-sm font-semibold text-white"
              >
                Book a Free Call
              </Link>
              {wa && (
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-full border border-ink/20 px-8 py-4 text-center text-sm font-semibold text-ink"
                >
                  Chat on WhatsApp ↗
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
