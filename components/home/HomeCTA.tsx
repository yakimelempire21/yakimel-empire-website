"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ContactWidget from "@/components/ContactWidget";
import { Reveal } from "@/components/motion/Reveal";
import { useLanguage, type Lang } from "@/lib/language";
import { whatsappUrl } from "@/lib/site";

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    body: string;
    primaryCta: string;
    whatsappCta: string;
    questionCta: string;
  }
> = {
  en: {
    eyebrow: "Start Your Project · English · Kreyòl · Français",
    heading: "Ready for a website your customers trust on sight?",
    body: "Book a free 20-minute call or message our New York studio on WhatsApp. You'll receive a fixed written proposal within 24 hours.",
    primaryCta: "Book a Free 20-Min Call",
    whatsappCta: "Chat on WhatsApp",
    questionCta: "Ask a Question",
  },
  ht: {
    eyebrow: "Kòmanse Pwojè Ou · Kreyòl · English · Français",
    heading: "Ou prè pou gen yon sit kliyan ou yo fè konfyans touswit?",
    body: "Rezeve yon apèl gratis 20 minit oswa ekri estidyo New York nou an sou WhatsApp. W ap resevwa yon devis klè nan 24 èdtan.",
    primaryCta: "Rezeve yon apèl gratis",
    whatsappCta: "Ekri nou sou WhatsApp",
    questionCta: "Poze yon kesyon",
  },
  fr: {
    eyebrow: "Démarrez Votre Projet · Français · Kreyòl · English",
    heading: "Prêt pour un site qui inspire confiance dès le premier regard ?",
    body: "Réservez un appel gratuit de 20 minutes ou écrivez à notre studio de New York sur WhatsApp. Devis fixe sous 24 heures.",
    primaryCta: "Réserver un appel gratuit",
    whatsappCta: "Écrire sur WhatsApp",
    questionCta: "Poser une question",
  },
};

export default function HomeCTA() {
  const [lang] = useLanguage();
  const c = COPY[lang];
  const wa = whatsappUrl("Hi Yakimel Empire, I'd like to talk about a website or app for my business.");

  return (
    <section id="contact" className="scroll-mt-20 bg-bg px-6 py-20 text-ink md:px-10 md:py-28">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand-dark px-6 py-16 text-center text-white md:px-16 md:py-24">
        <Image
          src="/redesign/studio-craft.jpg"
          alt=""
          fill
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="pointer-events-none object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07241D]/80 via-[#07241D]/88 to-[#07241D]/95"
        />
        <div className="relative mx-auto max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#DFBE7F]">{c.eyebrow}</p>
          <h2 className="mt-4 text-balance font-display text-3xl font-medium leading-[1.06] text-white md:text-5xl">
            {c.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed tracking-[0.005em] text-white/80 md:text-lg">
            {c.body}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Link
              href="/consultation"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-bg px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {c.primaryCta}
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            {wa && (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 whitespace-nowrap py-2 text-sm font-semibold text-white underline decoration-[#DFBE7F]/60 underline-offset-8 transition-colors hover:text-[#DFBE7F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {c.whatsappCta} ↗
              </a>
            )}
            <ContactWidget
              label={c.questionCta}
              className="shrink-0 whitespace-nowrap py-2 text-sm font-medium text-white/80 underline-offset-8 transition-colors hover:text-white hover:underline"
            />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
