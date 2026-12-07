"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LanguageSwitch, useLanguage, type Lang } from "@/lib/language";

const ease = [0.22, 1, 0.36, 1] as const;

const COPY: Record<
  Lang,
  {
    kicker: string;
    title: string;
    body: string;
    primaryCta: string;
    demoCta: string;
    pricingCta: string;
    stripTitle: string;
    guarantees: { stat: string; title: string; body: string }[];
  }
> = {
  en: {
    kicker: "New York · US, Canada & Haiti · English · Kreyòl · Français",
    title: "Websites, stores & apps built to bring you clients.",
    body: "Try a live demo before you pay. We launch business websites in 7 days, Shopify stores and clinic booking systems in 14 days — with hosting, security and monthly updates handled for you.",
    primaryCta: "Book a Free 20-Min Call",
    demoCta: "Try 7 live demos",
    pricingCta: "See pricing",
    stripTitle: "Clear scope, clear pricing, no guesswork.",
    guarantees: [
      { stat: "7 days", title: "Fast launch", body: "Business websites delivered live in one week." },
      { stat: "7 demos", title: "Try before you buy", body: "Test real booking, menus & checkout right now." },
      { stat: "50 / 50", title: "Simple payment", body: "Half to start, half when your site goes live." },
      { stat: "3 langs", title: "We speak your language", body: "Full support in English, Kreyòl & Français." },
    ],
  },
  ht: {
    kicker: "New York · Etazini, Kanada & Ayiti · English · Kreyòl · Français",
    title: "Sit entènèt, boutik ak aplikasyon ki fèt pou rale kliyan.",
    body: "Teste yon demo vivan anvan ou peye. Nou mete sit biznis ou an liy nan 7 jou, boutik Shopify ak sistèm randevou klinik nan 14 jou — ak hosting, sekirite epi mizajou chak mwa enkli.",
    primaryCta: "Rezeve yon apèl gratis (20 min)",
    demoCta: "Teste 7 demo vivan",
    pricingCta: "Wè pri yo",
    stripTitle: "Travay klè, pri klè, san sipriz.",
    guarantees: [
      { stat: "7 jou", title: "Lansman rapid", body: "Sit biznis ou prè epi an liy nan yon sèl semèn." },
      { stat: "7 demo", title: "Teste anvan ou achte", body: "Eseye randevou, meni ak kòmand dirèkteman kounye a." },
      { stat: "50 / 50", title: "Pèman senp", body: "Mwatye pou kòmanse, mwatye lè sit la an liy." },
      { stat: "3 lang", title: "Nou pale lang ou", body: "Sèvis konplè an Kreyòl, Angle ak Franse." },
    ],
  },
  fr: {
    kicker: "New York · États-Unis, Canada & Haïti · English · Kreyòl · Français",
    title: "Sites web, boutiques et apps conçus pour attirer des clients.",
    body: "Testez une démo interactive avant de payer. Nous lançons votre site professionnel en 7 jours et vos boutiques Shopify ou systèmes de réservation en 14 jours — hébergement et mises à jour inclus.",
    primaryCta: "Réserver un appel gratuit (20 min)",
    demoCta: "Essayer 7 démos",
    pricingCta: "Voir les tarifs",
    stripTitle: "Un cadre clair, des tarifs transparents, zéro surprise.",
    guarantees: [
      { stat: "7 jours", title: "Mise en ligne rapide", body: "Votre site vitrine livré et en ligne en une semaine." },
      { stat: "7 démos", title: "Essayez avant d'acheter", body: "Testez réservation, menu et paiement dès maintenant." },
      { stat: "50 / 50", title: "Paiement simple", body: "50 % au démarrage, 50 % à la mise en ligne." },
      { stat: "3 langues", title: "À votre écoute", body: "Accompagnement en Français, Kreyòl et Anglais." },
    ],
  },
};

export default function HomeHero() {
  const [lang] = useLanguage();
  const c = COPY[lang];

  return (
    <>
      <section className="relative overflow-hidden bg-sky pt-28 text-ink md:pt-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.65),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <div className="mb-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="text-xs font-medium tracking-wide text-ink/75 sm:text-sm"
            >
              {c.kicker}
            </motion.p>
            <LanguageSwitch tone="light" />
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease }}
            className="mx-auto max-w-4xl text-balance font-display text-[2.65rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.5rem]"
          >
            {c.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.12 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/80 md:text-xl"
          >
            {c.body}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.22 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            <Link
              href="/consultation"
              className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-8 py-4 text-base font-semibold text-white shadow-[0_14px_30px_-12px_rgba(14,59,50,0.6)] transition-all hover:-translate-y-0.5 hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {c.primaryCta}
              <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 whitespace-nowrap py-3 text-base font-semibold text-ink underline decoration-brand/40 underline-offset-4 transition-colors hover:text-brand hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {c.demoCta}
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/pricing"
              className="whitespace-nowrap py-3 text-base font-medium text-ink/75 underline-offset-4 transition-colors hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {c.pricingCta}
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.28 }}
          className="relative mx-auto mt-12 max-w-6xl px-2 md:mt-14"
        >
          <Image
            src="/hero-devices.webp"
            alt="DigiMarket, a platform built by Yakimel Empire, shown on a laptop and a phone"
            width={1450}
            height={517}
            priority
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="h-auto w-full [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          />
        </motion.div>
      </section>

      <section className="border-t border-ink/10 bg-cream px-6 py-12 text-ink md:py-14">
        <div className="mx-auto max-w-7xl md:px-4">
          <div className="mb-8 flex flex-col justify-between gap-3 border-b border-ink/10 pb-6 md:flex-row md:items-end">
            <h2 className="font-display text-2xl font-bold leading-tight md:text-3xl">
              {c.stripTitle}
            </h2>
            <p className="text-sm text-dim">
              Yakimel Empire LLC · New York
            </p>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {c.guarantees.map((g) => (
              <li key={g.title} className="space-y-1.5">
                <p className="font-mono text-2xl font-bold tabular-nums text-brand">{g.stat}</p>
                <p className="font-display text-lg font-bold text-ink">{g.title}</p>
                <p className="text-sm leading-relaxed text-dim">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
