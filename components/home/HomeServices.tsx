"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { consultationHref, services } from "@/lib/services";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import Spotlight from "@/components/motion/Spotlight";
import { useLanguage, type Lang } from "@/lib/language";

const FEATURED = ["business-website", "clinic-website", "shopify-store-setup", "app-ai-development"];
const EXTRAS = ["website-redesign", "dropshipping-website", "website-maintenance", "business-consultation"];

const pick = (slugs: string[]) =>
  slugs.map((s) => services.find((x) => x.slug === s)).filter((x) => x !== undefined);

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    allLink: string;
    demoLink: string;
    getStarted: string;
    addonsLabel: string;
    note: string;
  }
> = {
  en: {
    eyebrow: "Packages & Pricing",
    heading: "What we build, and exactly what it costs.",
    allLink: "Compare all packages",
    demoLink: "Try demo",
    getStarted: "Book a free call",
    addonsLabel: "Also available",
    note: "50% to start, 50% at launch. Monthly care plans include hosting, security, backups and small edits. Domain name and third-party platform subscriptions (like Shopify) are billed separately.",
  },
  ht: {
    eyebrow: "Pake & Pri",
    heading: "Sa nou bati, ak pri egzak chak pake.",
    allLink: "Konpare tout pake yo",
    demoLink: "Teste demo",
    getStarted: "Rezeve apèl gratis",
    addonsLabel: "Lòt sèvis disponib",
    note: "50% pou kòmanse, 50% lè sit la an liy. Plan chak mwa a gen hosting, sekirite, backup ak ti chanjman enkli. Non domèn ak abònman ekstèn (tankou Shopify) peye apa.",
  },
  fr: {
    eyebrow: "Forfaits & Tarifs",
    heading: "Ce que nous créons, à prix clair et transparent.",
    allLink: "Comparer tous les forfaits",
    demoLink: "Voir la démo",
    getStarted: "Appel gratuit",
    addonsLabel: "Autres prestations",
    note: "50 % au démarrage, 50 % à la mise en ligne. Le forfait mensuel couvre l'hébergement, la sécurité, les sauvegardes et les petites modifications. Nom de domaine et abonnements tiers (ex. Shopify) facturés séparément.",
  },
};

export default function HomeServices() {
  const [lang] = useLanguage();
  const c = COPY[lang];
  const featured = pick(FEATURED);
  const extras = pick(EXTRAS);

  return (
    <section id="services" className="scroll-mt-20 bg-white px-6 py-24 text-ink-invert md:py-32">
      <div className="mx-auto max-w-7xl md:px-4">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold text-brand">{c.eyebrow}</p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-semibold md:text-5xl">
              {c.heading}
            </h2>
          </div>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            {c.allLink} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>

        <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s) => (
            <RevealItem key={s.slug}>
              <Spotlight className="h-full rounded-2xl">
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/12 bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50">
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                    <div className="mt-3">
                      {s.priceLabel && (
                        <span className="block text-xs text-dim">{s.priceLabel}</span>
                      )}
                      <p className="font-display text-3xl font-bold tabular-nums text-brand">
                        {s.price}
                        {s.unit && (
                          <span className="ml-1.5 font-body text-sm font-medium text-dim">
                            {s.unit}
                          </span>
                        )}
                      </p>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-dim">{s.description}</p>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/10 pt-4 mt-6">
                      <Link
                        href={consultationHref(s.title)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        {c.getStarted}
                        <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                      </Link>
                      {s.demoHref && (
                        <Link
                          href={s.demoHref}
                          className="whitespace-nowrap text-xs font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                        >
                          {c.demoLink} ↗
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </Spotlight>
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="mt-8">
          <p className="mb-3 text-xs font-semibold text-dim">{c.addonsLabel}</p>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink/12 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
            {extras.map((s) => (
              <li key={s.slug} className="bg-cream p-5">
                <Link
                  href={consultationHref(s.title)}
                  className="block transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <p className="font-display font-bold text-ink">{s.title}</p>
                  <p className="mt-1 text-sm tabular-nums text-dim">
                    {s.priceLabel ? `${s.priceLabel} ` : ""}
                    <span className="font-semibold text-brand">{s.price}</span>
                    {s.unit ? ` ${s.unit}` : ""}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 max-w-3xl text-sm text-dim">{c.note}</p>
      </div>
    </section>
  );
}
