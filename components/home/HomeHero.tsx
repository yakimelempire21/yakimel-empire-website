"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LanguageSwitch, useLanguage, type Lang } from "@/lib/language";

const ease = [0.16, 1, 0.3, 1] as const;

const COPY: Record<
  Lang,
  {
    location: string;
    title: string;
    body: string;
    primaryCta: string;
    demoCta: string;
    footnote: string;
    caption: string;
    guarantees: { stat: string; title: string; body: string }[];
  }
> = {
  en: {
    location: "New York Digital Studio · US, Canada & Haiti",
    title: "Websites, stores and apps crafted to win clients.",
    body: "Explore live working demos before you spend a dollar. We launch custom business websites in 7 days and Shopify stores or clinic booking systems in 14 days — with hosting, security and monthly care handled for you.",
    primaryCta: "Book a Free 20-Min Call",
    demoCta: "Explore 7 live demos",
    footnote: "50% to start · 50% at launch · Fixed written quote within 24 hours",
    caption: "Bespoke desktop & mobile craft · Yakimel Empire LLC",
    guarantees: [
      { stat: "7 days", title: "Rapid launch", body: "Custom 5-page business websites delivered live in one week." },
      { stat: "7 demos", title: "Try before you buy", body: "Test real menus, online booking and checkout right now." },
      { stat: "50 / 50", title: "Clear payment terms", body: "Half to begin, half when you approve the final launch." },
      { stat: "3 langs", title: "Direct multilingual team", body: "Full project support in English, Kreyòl and Français." },
    ],
  },
  ht: {
    location: "Estidyo Dijital New York · Etazini, Kanada & Ayiti",
    title: "Sit entènèt, boutik ak aplikasyon ki fèt pou rale kliyan.",
    body: "Teste demo vivan nou yo anvan ou depanse yon goud. Nou mete sit biznis ou an liy nan 7 jou, epi boutik Shopify ak sistèm randevou klinik nan 14 jou — ak hosting, sekirite epi sipò chak mwa enkli.",
    primaryCta: "Rezeve yon apèl gratis (20 min)",
    demoCta: "Teste 7 demo vivan",
    footnote: "50% pou kòmanse · 50% lè sit la an liy · Devis klè nan 24 èdtan",
    caption: "Konsepsyon sou mezi pou telefòn ak òdinatè · Yakimel Empire LLC",
    guarantees: [
      { stat: "7 jou", title: "Lansman rapid", body: "Sit biznis 5 paj prè epi an liy nan yon sèl semèn." },
      { stat: "7 demo", title: "Teste anvan ou peye", body: "Eseye meni, randevou ak pèman an liy dirèkteman kounye a." },
      { stat: "50 / 50", title: "Kondisyon klè", body: "Mwatye pou kòmanse, mwatye lè ou valide rezilta final la." },
      { stat: "3 lang", title: "Ekip ki pale lang ou", body: "Akonpayman konplè an Kreyòl, Angle ak Franse." },
    ],
  },
  fr: {
    location: "Studio Digital New York · États-Unis, Canada & Haïti",
    title: "Sites web, boutiques et apps conçus pour convaincre.",
    body: "Testez nos démos interactives avant de vous engager. Nous livrons votre site vitrine en 7 jours et votre boutique Shopify ou portail de réservation en 14 jours — hébergement, sécurité et suivi mensuel inclus.",
    primaryCta: "Réserver un appel gratuit (20 min)",
    demoCta: "Essayer les 7 démos",
    footnote: "50 % au démarrage · 50 % à la mise en ligne · Devis écrit sous 24 h",
    caption: "Design sur mesure mobile & desktop · Yakimel Empire LLC",
    guarantees: [
      { stat: "7 jours", title: "Mise en ligne rapide", body: "Site professionnel 5 pages livré et en ligne en une semaine." },
      { stat: "7 démos", title: "Essayez avant d'acheter", body: "Testez réservation, menu et panier en conditions réelles." },
      { stat: "50 / 50", title: "Paiement transparent", body: "La moitié au démarrage, le solde à la validation finale." },
      { stat: "3 langues", title: "Équipe dédiée", body: "Accompagnement direct en Français, Kreyòl et Anglais." },
    ],
  },
};

export default function HomeHero() {
  const [lang] = useLanguage();
  const c = COPY[lang];

  return (
    <>
      <section className="relative overflow-hidden bg-bg pb-16 pt-28 text-ink md:pb-24 md:pt-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Quiet editorial utility line + language selector */}
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-ink/10 pb-5">
            <p className="text-xs font-medium tracking-wide text-dim sm:text-sm">
              {c.location}
            </p>
            <LanguageSwitch tone="light" />
          </div>

          {/* Balanced 2-column asymmetric split with items-stretch */}
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between py-2 lg:col-span-5">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease }}
                  className="max-w-xl text-balance font-display text-[2.5rem] font-medium leading-[1.04] text-ink sm:text-[3.35rem] lg:text-[3.6rem]"
                >
                  {c.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.08 }}
                  className="mt-6 max-w-lg text-base leading-relaxed text-dim md:text-[17px]"
                >
                  {c.body}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease, delay: 0.14 }}
                  className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
                >
                  <Link
                    href="/consultation"
                    className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  >
                    {c.primaryCta}
                    <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    href="/demo"
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap py-2 text-sm font-semibold text-ink underline decoration-gold/70 underline-offset-8 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                  >
                    {c.demoCta}
                    <span aria-hidden="true">→</span>
                  </Link>
                </motion.div>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.22 }}
                className="mt-10 border-t border-ink/10 pt-5 text-xs text-dim"
              >
                {c.footnote}
              </motion.p>
            </div>

            {/* Dominant 16:9 Studio Photography Carrier */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease, delay: 0.12 }}
              className="relative min-h-[300px] overflow-hidden rounded-2xl border border-ink/10 bg-cream sm:min-h-[420px] lg:col-span-7 lg:h-full"
            >
              <Image
                src="/redesign/hero-studio.jpg"
                alt="Sunlit New York digital design studio desk displaying a Yakimel Empire client website on laptop and mobile"
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-xs font-medium tracking-wide text-white/90">
                {c.caption}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Full-width architectural proof strip below the hero split */}
      <section className="border-y border-ink/10 bg-cream px-6 py-12 text-ink md:px-10 md:py-14">
        <div className="mx-auto max-w-7xl">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ink/10">
            {c.guarantees.map((g, i) => (
              <li
                key={g.title}
                className={i === 0 ? "lg:pr-8" : i === 3 ? "lg:pl-8" : "lg:px-8"}
              >
                <p className="font-mono text-2xl font-semibold tabular-nums text-brand">
                  {g.stat}
                </p>
                <p className="mt-2 font-display text-lg font-medium text-ink">
                  {g.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-dim">
                  {g.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
