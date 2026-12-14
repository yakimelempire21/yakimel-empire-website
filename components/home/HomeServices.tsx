"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { consultationHref, services } from "@/lib/services";
import { Reveal } from "@/components/motion/Reveal";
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
    eyebrow: "Capabilities & Fixed Pricing",
    heading: "What we craft, and exactly what it costs.",
    allLink: "Compare all packages",
    demoLink: "Try live demo",
    getStarted: "Book a free call",
    addonsLabel: "Additional services & standalone options",
    note: "50% to start, 50% at launch. Monthly care plans include hosting, security, backups and small edits. Domain name and third-party platform subscriptions (like Shopify) are billed separately.",
  },
  ht: {
    eyebrow: "Pake & Pri Fiks",
    heading: "Sa nou bati, ak pri egzak chak pake.",
    allLink: "Konpare tout pake yo",
    demoLink: "Teste demo",
    getStarted: "Rezeve apèl gratis",
    addonsLabel: "Lòt sèvis ak opsyon adisyonèl",
    note: "50% pou kòmanse, 50% lè sit la an liy. Plan chak mwa a gen hosting, sekirite, backup ak ti chanjman enkli. Non domèn ak abònman ekstèn (tankou Shopify) peye apa.",
  },
  fr: {
    eyebrow: "Offres & Tarifs Fixes",
    heading: "Ce que nous créons, à prix clair et transparent.",
    allLink: "Comparer tous les forfaits",
    demoLink: "Voir la démo",
    getStarted: "Appel gratuit",
    addonsLabel: "Prestations complémentaires",
    note: "50 % au démarrage, 50 % à la mise en ligne. Le forfait mensuel couvre l'hébergement, la sécurité, les sauvegardes et les petites modifications. Nom de domaine et abonnements tiers (ex. Shopify) facturés séparément.",
  },
};

const BENTO_SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export default function HomeServices() {
  const [lang] = useLanguage();
  const c = COPY[lang];
  const featured = pick(FEATURED);
  const extras = pick(EXTRAS);

  return (
    <section id="services" className="scroll-mt-20 bg-surface px-6 py-24 text-ink md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-medium text-gold">{c.eyebrow}</p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-medium leading-[1.08] text-ink md:text-5xl">
              {c.heading}
            </h2>
          </div>
          <Link
            href="/pricing"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-semibold text-brand underline decoration-ink/20 underline-offset-8 transition-colors hover:decoration-brand"
          >
            {c.allLink} <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Reveal>

        {/* Asymmetric 12-column editorial bento grid (7/5 + 5/7) */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {featured.map((s, idx) => {
            const wide = idx === 0 || idx === 3;
            return (
              <article
                key={s.slug}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-bg transition-colors duration-200 hover:border-brand/40 ${BENTO_SPANS[idx]}`}
              >
                <div className={`relative overflow-hidden bg-cream ${wide ? "aspect-[16/9]" : "aspect-[4/3]"}`}>
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes={wide ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, 100vw"}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-medium text-gold">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <h3 className="font-display text-2xl font-medium text-ink">
                        {s.title}
                      </h3>
                    </div>
                    <p className="font-mono text-lg font-semibold tabular-nums text-brand">
                      {s.price}
                      {s.unit && (
                        <span className="ml-1.5 font-body text-xs font-medium text-dim">
                          {s.unit}
                        </span>
                      )}
                    </p>
                  </div>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-dim md:text-[15px]">
                    {s.description}
                  </p>

                  <ul className="mt-5 grid gap-1.5 text-xs text-ink/75 sm:grid-cols-2">
                    {s.details.slice(0, 4).map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5 mt-6">
                    <Link
                      href={consultationHref(s.title)}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      {c.getStarted}
                      <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    {s.demoHref && (
                      <Link
                        href={s.demoHref}
                        className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-dim underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                      >
                        {c.demoLink}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Hairline add-on ledger */}
        <div className="mt-14 border-t border-ink/12 pt-10">
          <p className="text-xs font-medium text-dim">{c.addonsLabel}</p>
          <ul className="mt-5 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ink/10">
            {extras.map((s, i) => (
              <li
                key={s.slug}
                className={i === 0 ? "lg:pr-7" : i === 3 ? "lg:pl-7" : "lg:px-7"}
              >
                <Link
                  href={consultationHref(s.title)}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  <p className="font-display text-lg font-medium text-ink transition-colors group-hover:text-brand">
                    {s.title}
                  </p>
                  <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-brand">
                    {s.priceLabel ? `${s.priceLabel} ` : ""}
                    {s.price}
                    {s.unit ? <span className="font-body text-xs font-normal text-dim"> {s.unit}</span> : null}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-dim">{s.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-dim">{c.note}</p>
      </div>
    </section>
  );
}
