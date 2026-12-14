"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useLanguage, type Lang } from "@/lib/language";

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    sub: string;
    cta: string;
    caption: string;
    steps: { title: string; body: string }[];
  }
> = {
  en: {
    eyebrow: "How We Work",
    heading: "From first conversation to launch in four disciplined steps.",
    sub: "No endless agencies, no vague retainers. You know the exact scope, timeline and investment before we write a line of code.",
    cta: "Start with a free 20-min call",
    caption: "New York engineering & design studio · Serving businesses across the US, Canada & Haiti",
    steps: [
      {
        title: "Book a free 20-min discovery call",
        body: "Tell us about your business, your customers and which live demo fits your vision. We speak English, Kreyòl and Français.",
      },
      {
        title: "Receive a fixed written proposal",
        body: "Within 24 hours you receive an exact scope, fixed price and guaranteed launch date. Pay 50% to begin — zero hidden fees.",
      },
      {
        title: "Custom design & live preview",
        body: "We craft your mobile-first website or store around your photography and brand, then share a live staging link for your revisions.",
      },
      {
        title: "Launch & ongoing monthly care",
        body: "Once you approve, settle the final 50% and go live. Hosting, SSL security, backups and small monthly edits are all handled for you.",
      },
    ],
  },
  ht: {
    eyebrow: "Kijan Nou Travay",
    heading: "Depi premye konvèsasyon an rive sou lansman an nan 4 etap klè.",
    sub: "Pa gen pèdi tan ni frè kache. Ou konnen egzakteman sa n ap bati, konbyen l koute ak ki jou l ap an liy anvan menm nou kòmanse.",
    cta: "Kòmanse ak yon apèl gratis (20 min)",
    caption: "Estidyo konsepsyon ak enjenyeri New York · Ozetazini, Kanada & Ayiti",
    steps: [
      {
        title: "Rezeve yon apèl gratis 20 minit",
        body: "Pale nou de biznis ou, kliyan ou yo ak ki demo ou pi renmen. Nou disponib an Kreyòl, Angle oswa Franse.",
      },
      {
        title: "Resevwa yon pri fiks ekri",
        body: "Nou voye detay travay la, pri egzak la ak dat livrezon an nan 24 èdtan. Ou peye 50% pou kòmanse — san frè kache.",
      },
      {
        title: "Konsepsyon sou mezi ak preview vivan",
        body: "Nou bati sit la oswa boutik la pou telefòn an premye, epi nou voye yon lyen pou w wè l epi mande ajisteman anvan lansman.",
      },
      {
        title: "Lansman ak sipò chak mwa",
        body: "Lè w satisfè, ou peye rès 50% la epi sit la ale an liy. Plan chak mwa a kouvri hosting, sekirite, backup ak ti chanjman.",
      },
    ],
  },
  fr: {
    eyebrow: "Notre Méthode",
    heading: "Du premier échange à la mise en ligne en quatre étapes.",
    sub: "Un processus transparent, sans surprise. Vous connaissez le périmètre exact, le calendrier et le tarif fixe avant le démarrage.",
    cta: "Démarrer par un appel gratuit (20 min)",
    caption: "Studio digital & ingénierie à New York · États-Unis, Canada & Haïti",
    steps: [
      {
        title: "Appel découverte gratuit (20 min)",
        body: "Présentez-nous votre activité, vos clients et la démo qui vous plaît. Échange possible en Français, Kreyòl ou Anglais.",
      },
      {
        title: "Proposition écrite à prix fixe",
        body: "Vous recevez le périmètre exact, le tarif fixe et la date de livraison sous 24 h. 50 % au démarrage, sans frais cachés.",
      },
      {
        title: "Design sur mesure et prévisualisation",
        body: "Nous créons votre site ou boutique mobile-first et vous partageons un lien de prévisualisation pour vos retours.",
      },
      {
        title: "Lancement et suivi mensuel",
        body: "Dès validation, vous réglez les 50 % restants et nous mettons en ligne. Hébergement, sécurité et petites retouches inclus.",
      },
    ],
  },
};

export default function HomeProcess() {
  const [lang] = useLanguage();
  const c = COPY[lang];

  return (
    <section className="bg-brand px-6 py-24 text-white md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="text-sm font-medium text-[#DFBE7F]">{c.eyebrow}</p>
            <h2 className="mt-2 max-w-lg text-balance font-display text-3xl font-medium leading-[1.08] text-white md:text-[2.75rem]">
              {c.heading}
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed tracking-[0.005em] text-white/75 md:text-base">
              {c.sub}
            </p>
            <Link
              href="/consultation"
              className="mt-7 inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#DFBE7F] underline decoration-[#DFBE7F]/40 underline-offset-8 transition-colors hover:text-white hover:decoration-white"
            >
              {c.cta} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 bg-brand-dark">
            <Image
              src="/redesign/studio-craft.jpg"
              alt="Yakimel Empire Manhattan design and engineering studio at golden hour"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
            />
            <p className="absolute bottom-3.5 left-4 right-4 text-xs text-white/90">
              {c.caption}
            </p>
          </div>
        </div>

        <ol className="divide-y divide-white/15 border-y border-white/15 lg:col-span-7">
          {c.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.04 * i} className="grid gap-4 py-8 sm:grid-cols-[72px_1fr] md:py-10">
              <span className="font-mono text-sm font-medium tabular-nums text-[#DFBE7F]">
                {String(i + 1).padStart(2, "0")}.
              </span>
              <div>
                <h3 className="font-display text-2xl font-medium leading-snug text-white">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed tracking-[0.005em] text-white/75 md:text-[15px]">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
