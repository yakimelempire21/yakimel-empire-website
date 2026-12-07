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
  image?: string;
  theme?: { bg: string; accent: string; ink: string; soft: string };
};

const DEMOS: DemoShowcaseItem[] = [
  {
    slug: "cafe",
    name: "Lakay Coffee",
    businessType: "Café & Ordering",
    category: "food",
    pkgLabel: "Business Website · $1,500 + $199/mo",
    summary: "Interactive coffee & pastry menu with live cart and pickup ordering on mobile.",
    highlights: "Live menu · Cart & checkout · Mobile-first",
    image: "/demos/cafe/hero.jpg",
  },
  {
    slug: "nails",
    name: "Studio Nails",
    businessType: "Nail & Beauty Studio",
    category: "booking",
    pkgLabel: "Business Website · $1,500 + $199/mo",
    summary: "Service menu with pricing, photo gallery and instant online appointment booking.",
    highlights: "Online booking · Gallery · Clear policies",
    image: "/demos/nails/hero.jpg",
  },
  {
    slug: "aurum",
    name: "Aurum",
    businessType: "Restaurant & Reservations",
    category: "food",
    pkgLabel: "Business Website · $1,500 + $199/mo",
    summary: "Editorial dining showcase with interactive table booking and menu exploration.",
    highlights: "Table booking · Photo showcase · Google Maps",
    image: "/template-aurum.png",
  },
  {
    slug: "clinic",
    name: "Bonsante Family Clinic",
    businessType: "Medical Clinic",
    category: "booking",
    pkgLabel: "Clinic Package · $3,000 + $399/mo",
    summary: "Online patient booking, specialty listings, and digital intake forms.",
    highlights: "24/7 booking · Patient intake · Multilingual",
    theme: { bg: "#F5FAFB", accent: "#0E7C86", ink: "#0B2E3C", soft: "#DDF1F2" },
  },
  {
    slug: "store",
    name: "Velora Online Store",
    businessType: "Shopify E-Commerce",
    category: "commerce",
    pkgLabel: "Shopify Rebuild · $2,500 + $149/mo",
    summary: "Product catalog with category filters, shopping bag and fast mobile checkout.",
    highlights: "Category filters · Cart drawer · Free shipping bar",
    image: "/template-velora.png",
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
    heading: "Try your future website before you pay.",
    sub: "Click into real working demos — test online booking, add items to cart, and see how your customers will experience your business on phone and desktop.",
    allDemos: "See all 7 live demos",
    concepts: "Concept designs",
    openDemo: "Open live demo",
    wantThis: "I want this",
    filters: { all: "All demos", booking: "Booking & Clinic", food: "Food & Café", commerce: "Online Store" },
  },
  ht: {
    eyebrow: "Demo Vivan Entèraktif",
    heading: "Teste sit biznis ou a anvan ou peye.",
    sub: "Klike sou demo reyèl sa yo — eseye pran randevou, pase kòmand, epi wè egzakteman sa kliyan ou yo ap wè sou telefòn ak òdinatè.",
    allDemos: "Wè tout 7 demo yo",
    concepts: "Lòt modèl konsepsyon",
    openDemo: "Louvri demo a",
    wantThis: "Mwen vle sa",
    filters: { all: "Tout demo yo", booking: "Randevou & Klinik", food: "Restoran & Kafe", commerce: "Boutik an liy" },
  },
  fr: {
    eyebrow: "Démos Interactives",
    heading: "Testez votre futur site avant de vous engager.",
    sub: "Cliquez sur nos démos fonctionnelles : prenez un rendez-vous, ajoutez au panier et découvrez l'expérience réelle de vos clients sur mobile et ordinateur.",
    allDemos: "Voir les 7 démos",
    concepts: "Concepts visuels",
    openDemo: "Ouvrir la démo",
    wantThis: "Je veux ce modèle",
    filters: { all: "Toutes les démos", booking: "Réservation & Clinique", food: "Resto & Café", commerce: "Boutique en ligne" },
  },
};

export default function HomeWork() {
  const [lang] = useLanguage();
  const [filter, setFilter] = useState<Category>("all");
  const c = COPY[lang];

  const items = filter === "all" ? DEMOS : DEMOS.filter((d) => d.category === filter);

  return (
    <section id="demos" className="scroll-mt-20 bg-cream px-6 py-24 text-ink md:py-32">
      <div className="mx-auto max-w-7xl md:px-4">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand">{c.eyebrow}</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-semibold md:text-5xl">
              {c.heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-dim">{c.sub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/demo"
              className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              {c.allDemos} <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/templates"
              className="whitespace-nowrap text-sm font-medium text-dim underline-offset-4 hover:text-ink hover:underline"
            >
              {c.concepts}
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-1 rounded-xl border border-ink/10 bg-white p-1 w-fit">
          {(["all", "food", "booking", "commerce"] as const).map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={active}
                className={`whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  active ? "bg-brand text-white" : "text-dim hover:text-ink"
                }`}
              >
                {c.filters[key]}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((d, idx) => (
            <article
              key={d.slug}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-ink/12 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/50 ${
                filter === "all" && idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <Link
                href={`/demo/${d.slug}`}
                className={`relative block overflow-hidden bg-sky/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
                  filter === "all" && idx === 0 ? "aspect-[16/9]" : "aspect-[16/10]"
                }`}
                aria-label={`${c.openDemo}: ${d.name}`}
              >
                {d.image ? (
                  <Image
                    src={d.image}
                    alt={`${d.name} — ${d.businessType} live demo`}
                    fill
                    sizes={idx === 0 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col justify-between p-6"
                    style={{
                      background: `radial-gradient(120% 90% at 85% 0%, ${d.theme?.soft ?? "#DDF1F2"}, ${d.theme?.bg ?? "#F5FAFB"} 60%)`,
                      color: d.theme?.ink ?? "#0B2E3C",
                    }}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="font-display text-lg font-bold">{d.name}</span>
                      <span className="underline underline-offset-4">Book appointment →</span>
                    </div>
                    <p className="max-w-sm font-display text-2xl font-bold leading-tight">
                      Care for the whole family, close to home.
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="rounded-lg bg-white/85 px-3 py-2 text-xs font-medium">Primary Care</div>
                      <div className="rounded-lg bg-white/85 px-3 py-2 text-xs font-medium">Pediatrics</div>
                      <div className="rounded-lg px-3 py-2 text-xs font-semibold text-white" style={{ background: d.theme?.accent ?? "#0E7C86" }}>
                        Book Now
                      </div>
                    </div>
                  </div>
                )}
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-medium text-dim">
                  {d.businessType} · <span className="tabular-nums text-brand">{d.pkgLabel}</span>
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-ink">{d.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{d.summary}</p>
                <p className="mt-3 text-xs text-ink/65">{d.highlights}</p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-4 mt-5">
                  <Link
                    href={`/demo/${d.slug}`}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {c.openDemo}
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/consultation?service=${encodeURIComponent(d.name)}`}
                    className="whitespace-nowrap text-sm font-medium text-dim underline-offset-4 hover:text-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                  >
                    {c.wantThis}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
