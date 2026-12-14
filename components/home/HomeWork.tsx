"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useLanguage, type Lang } from "@/lib/language";

type Category = "all" | "booking" | "food" | "commerce";

type DemoShowcaseItem = {
  slug: string;
  name: string;
  businessType: string;
  category: Exclude<Category, "all">;
  pkgLabel: string;
  summary: string;
  highlights: string;
  image: string;
};

const DEMOS: DemoShowcaseItem[] = [
  {
    slug: "cafe",
    name: "Lakay Coffee",
    businessType: "Café & Ordering",
    category: "food",
    pkgLabel: "Business Website · $1,500 + $199/mo",
    summary: "Interactive coffee and pastry menu with live shopping bag and mobile pickup ordering.",
    highlights: "Live menu · Cart & checkout · Mobile-first",
    image: "/demos/cafe/hero.jpg",
  },
  {
    slug: "clinic",
    name: "Bonsante Family Clinic",
    businessType: "Medical Clinic",
    category: "booking",
    pkgLabel: "Clinic Package · $3,000 + $399/mo",
    summary: "Online patient appointment booking, specialty listings, and digital intake forms.",
    highlights: "24/7 booking · Patient intake · Multilingual",
    image: "/redesign/service-clinic.jpg",
  },
  {
    slug: "nails",
    name: "Studio Nails",
    businessType: "Nail & Beauty Studio",
    category: "booking",
    pkgLabel: "Business Website · $1,500 + $199/mo",
    summary: "Service menu with clear pricing, photo lookbook, and instant online booking.",
    highlights: "Online booking · Gallery · Clear policies",
    image: "/demos/nails/hero.jpg",
  },
  {
    slug: "store",
    name: "Velora Online Store",
    businessType: "Shopify E-Commerce",
    category: "commerce",
    pkgLabel: "Shopify Rebuild · $2,500 + $149/mo",
    summary: "Curated product catalog with collection filters, slide-out cart, and fast mobile checkout.",
    highlights: "Collection filters · Cart drawer · Free shipping bar",
    image: "/redesign/service-shopify.jpg",
  },
  {
    slug: "aurum",
    name: "Aurum",
    businessType: "Restaurant & Reservations",
    category: "food",
    pkgLabel: "Business Website · $1,500 + $199/mo",
    summary: "Editorial dining showcase with interactive table reservations and seasonal menu.",
    highlights: "Table booking · Photo showcase · Google Maps",
    image: "/template-aurum.png",
  },
];

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    sub: string;
    allDemos: string;
    concepts: string;
    openDemo: string;
    wantThis: string;
    filters: Record<Category, string>;
  }
> = {
  en: {
    eyebrow: "Interactive Live Demos",
    heading: "Experience your future website before you pay.",
    sub: "Open real working prototypes — book an appointment, browse menus, add items to cart, and see how your customers will interact with your brand on phone and desktop.",
    allDemos: "See all 7 live demos",
    concepts: "Concept designs",
    openDemo: "Open live demo",
    wantThis: "Request this style",
    filters: { all: "All demos", food: "Food & Café", booking: "Booking & Clinic", commerce: "Online Store" },
  },
  ht: {
    eyebrow: "Demo Vivan Entèraktif",
    heading: "Teste sit biznis ou a anvan ou peye.",
    sub: "Klike sou demo reyèl sa yo — eseye pran randevou, pase kòmand, epi wè egzakteman sa kliyan ou yo ap wè sou telefòn ak òdinatè.",
    allDemos: "Wè tout 7 demo yo",
    concepts: "Lòt modèl konsepsyon",
    openDemo: "Louvri demo a",
    wantThis: "Mwen vle stil sa a",
    filters: { all: "Tout demo yo", food: "Restoran & Kafe", booking: "Randevou & Klinik", commerce: "Boutik an liy" },
  },
  fr: {
    eyebrow: "Démos Interactives",
    heading: "Testez votre futur site avant de vous engager.",
    sub: "Parcourez nos démos fonctionnelles : prenez un rendez-vous, ajoutez au panier et découvrez l'expérience réelle de vos clients sur mobile et ordinateur.",
    allDemos: "Voir les 7 démos",
    concepts: "Concepts visuels",
    openDemo: "Ouvrir la démo",
    wantThis: "Demander ce modèle",
    filters: { all: "Toutes les démos", food: "Resto & Café", booking: "Réservation & Clinique", commerce: "Boutique en ligne" },
  },
};

export default function HomeWork() {
  const [lang] = useLanguage();
  const [filter, setFilter] = useState<Category>("all");
  const c = COPY[lang];

  const items = filter === "all" ? DEMOS : DEMOS.filter((d) => d.category === filter);

  return (
    <section id="demos" className="scroll-mt-20 border-t border-ink/10 bg-cream px-6 py-24 text-ink md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gold">{c.eyebrow}</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-medium leading-[1.08] text-ink md:text-5xl">
              {c.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-dim">{c.sub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/demo"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand underline decoration-ink/20 underline-offset-8 transition-colors hover:decoration-brand"
            >
              {c.allDemos} <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/templates"
              className="shrink-0 whitespace-nowrap text-sm font-medium text-dim underline-offset-8 transition-colors hover:text-ink hover:underline"
            >
              {c.concepts}
            </Link>
          </div>
        </Reveal>

        {/* Functional segmented category control */}
        <div className="mt-9 inline-flex flex-wrap items-center gap-1 rounded-xl border border-ink/10 bg-surface p-1">
          {(["all", "food", "booking", "commerce"] as const).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={active}
                className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  active ? "bg-brand text-white" : "text-dim hover:text-ink"
                }`}
              >
                {c.filters[key]}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((d, idx) => {
            const featured = filter === "all" && idx === 0;
            return (
              <article
                key={d.slug}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface transition-colors duration-200 hover:border-brand/40 ${
                  featured ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                <Link
                  href={`/demo/${d.slug}`}
                  className={`relative block overflow-hidden bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                    featured ? "aspect-[16/9]" : "aspect-[4/3]"
                  }`}
                  aria-label={`${c.openDemo}: ${d.name}`}
                >
                  <Image
                    src={d.image}
                    alt={`${d.name} — ${d.businessType} live demo`}
                    fill
                    sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <p className="text-xs text-dim">
                    <span>{d.businessType}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-brand">{d.pkgLabel}</span>
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-ink">{d.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{d.summary}</p>
                  <p className="mt-3 text-xs text-ink/60">{d.highlights}</p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-4 mt-6">
                    <Link
                      href={`/demo/${d.slug}`}
                      className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      {c.openDemo}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/consultation?service=${encodeURIComponent(d.name)}`}
                      className="shrink-0 whitespace-nowrap text-xs font-medium text-dim underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      {c.wantThis}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
