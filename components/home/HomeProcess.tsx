"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { useLanguage, type Lang } from "@/lib/language";

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    steps: { title: string; body: string }[];
  }
> = {
  en: {
    eyebrow: "How It Works",
    heading: "From first call to launch in four simple steps.",
    steps: [
      {
        title: "Book a free 20-min call",
        body: "Tell us about your business, your customers and which demo or features you like. Available in English, Kreyòl or Français.",
      },
      {
        title: "Get a fixed written quote",
        body: "Receive an exact scope, fixed price and launch date in writing within 24 hours. Pay 50% to start — no hidden fees.",
      },
      {
        title: "Design & build",
        body: "We build your mobile-first site or store around your brand and share a live preview link so you can request edits before launch.",
      },
      {
        title: "Launch & ongoing care",
        body: "Once you approve, pay the remaining 50% and go live. Your monthly care plan covers hosting, security, backups and small updates.",
      },
    ],
  },
  ht: {
    eyebrow: "Kijan Sa Mache",
    heading: "Depi premye apèl la rive sou lansman an nan 4 etap senp.",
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
        title: "Konsepsyon ak konstriksyon",
        body: "Nou bati sit la oswa boutik la pou telefòn an premye, epi nou voye yon lyen pou w wè l epi mande ajisteman anvan lansman.",
      },
      {
        title: "Lansman ak sipò chak mwa",
        body: "Lè w satisfè, ou peye rès 50% la epi sit la ale an liy. Plan chak mwa a kouvri hosting, sekirite, backup ak ti chanjman.",
      },
    ],
  },
  fr: {
    eyebrow: "Comment Ça Marche",
    heading: "Du premier appel à la mise en ligne en quatre étapes.",
    steps: [
      {
        title: "Appel découverte gratuit (20 min)",
        body: "Présentez-nous votre activité, vos clients et la démo qui vous plaît. Échange possible en Français, Kreyòl ou Anglais.",
      },
      {
        title: "Devis écrit et prix fixe",
        body: "Vous recevez le périmètre exact, le tarif fixe et la date de livraison sous 24 h. 50 % au démarrage, sans frais cachés.",
      },
      {
        title: "Design et développement",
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
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 55%"] });
  const line = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="bg-sky px-6 py-24 text-ink-invert md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 md:px-4 lg:grid-cols-[1fr_1.3fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="text-sm font-semibold text-brand">{c.eyebrow}</p>
            <h2 className="mt-2 max-w-xl text-balance font-display text-3xl font-semibold md:text-5xl">
              {c.heading}
            </h2>
          </Reveal>
        </div>

        <ol ref={list} className="relative space-y-6 pl-10 md:pl-14">
          <div aria-hidden="true" className="absolute bottom-2 left-[11px] top-2 w-px bg-ink-invert/10 md:left-[15px]">
            <motion.div style={{ height: line }} className="w-px bg-brand shadow-[0_0_12px_rgba(15,76,63,0.48)]" />
          </div>
          {c.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.05} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-10 top-7 flex h-6 w-6 items-center justify-center rounded-full border border-brand/60 bg-cream md:-left-14 md:h-8 md:w-8"
              >
                <span className="h-2 w-2 rounded-full bg-brand" />
              </span>
              <div className="rounded-2xl border border-ink-invert/15 bg-white/60 p-7 transition-colors hover:border-brand/40 md:p-8">
                <span className="font-mono text-sm font-semibold tabular-nums text-brand">
                  {String(i + 1).padStart(2, "0")}.
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-dim-invert">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
