"use client";

import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import type { PublicReview } from "@/lib/reviews";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { useLanguage, type Lang } from "@/lib/language";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={15}
          aria-hidden="true"
          className={n <= rating ? "fill-gold text-gold" : "text-ink/20"}
        />
      ))}
    </span>
  );
}

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    reviewsTitle: string;
    proofEyebrow: string;
    proofTitle: string;
    proofSub: string;
    googleCta: string;
    leaveReview: string;
    points: { index: string; title: string; body: string; meta: string }[];
  }
> = {
  en: {
    eyebrow: "Client Reviews",
    reviewsTitle: "What our clients say.",
    proofEyebrow: "Why Businesses Trust Us",
    proofTitle: "Real engineering. Transparent terms. Zero guesswork.",
    proofSub:
      "We design and operate our own software platforms alongside client sites — so every business we partner with gets production-grade speed, security and ongoing care.",
    googleCta: "View & review us on Google",
    leaveReview: "Worked with us? Leave a review",
    points: [
      {
        index: "01",
        title: "Built by engineers who ship real products",
        body: "We build and operate our own platforms like DigiMarket, bringing the same reliability and polish to every client website and online store.",
        meta: "Production engineering · New York",
      },
      {
        index: "02",
        title: "Test live demos & get a fixed quote first",
        body: "Explore 7 working interactive demos before you spend a dollar. Every engagement starts with a free 20-minute call and a written scope.",
        meta: "Zero upfront risk · Fixed scope",
      },
      {
        index: "03",
        title: "Direct support in English, Kreyòl & Français",
        body: "Reach our New York team directly on WhatsApp, phone or email. Hosting, security backups and monthly content edits are handled for you.",
        meta: "US, Canada & Haiti · Direct access",
      },
    ],
  },
  ht: {
    eyebrow: "Avi Kliyan Yo",
    reviewsTitle: "Sa kliyan nou yo di.",
    proofEyebrow: "Poukisa Biznis Yo Fè Nou Konfyans",
    proofTitle: "Travay serye. Kondisyon klè. Pa gen sipriz.",
    proofSub:
      "Nou bati epi jere pwòp platfòm lojisyèl pa nou tankou DigiMarket — sa ki bay chak biznis nou sèvi menm kalite vitès, sekirite ak sipò serye a.",
    googleCta: "Wè epi kite yon avi sou Google",
    leaveReview: "Ou deja travay avèk nou? Kite yon avi",
    points: [
      {
        index: "01",
        title: "Enjenyè ki bati pwodui reyèl",
        body: "Nou devlope epi jere pwòp platfòm nou yo tankou DigiMarket, epi nou mete menm kalite sa a nan sit entènèt ak boutik kliyan nou yo.",
        meta: "Enjenyeri pwodiksyon · New York",
      },
      {
        index: "02",
        title: "Teste demo yo epi resevwa yon pri ekri anvan",
        body: "Eseye 7 demo vivan anvan ou depanse yon goud. Chak pwojè kòmanse ak yon apèl gratis 20 minit ak yon devis klè.",
        meta: "Zewo risk · Pri fiks ekri",
      },
      {
        index: "03",
        title: "Ekip ki pale Kreyòl, Angle & Franse",
        body: "Kontakte ekip New York nou an dirèkteman sou WhatsApp, telefòn oswa imèl. Hosting, sekirite ak ti chanjman yo jere pou ou.",
        meta: "Etazini, Kanada & Ayiti · Sipò dirèk",
      },
    ],
  },
  fr: {
    eyebrow: "Avis Clients",
    reviewsTitle: "Ce que disent nos clients.",
    proofEyebrow: "Pourquoi Les Entreprises Nous Choisissent",
    proofTitle: "Ingénierie réelle. Conditions claires. Zéro surprise.",
    proofSub:
      "Nous concevons et exploitons nos propres plateformes logicielles comme DigiMarket — chaque client bénéficie de la même exigence de rapidité, sécurité et suivi.",
    googleCta: "Voir et laisser un avis sur Google",
    leaveReview: "Déjà client ? Laissez votre avis",
    points: [
      {
        index: "01",
        title: "Des ingénieurs qui livrent de vrais produits",
        body: "Nous créons et gérons nos propres plateformes comme DigiMarket, avec le même niveau de fiabilité pour chaque site client.",
        meta: "Ingénierie de production · New York",
      },
      {
        index: "02",
        title: "Testez nos démos et recevez un devis écrit",
        body: "Parcourez 7 démos fonctionnelles avant de vous engager. Chaque projet commence par un appel découverte gratuit de 20 minutes.",
        meta: "Sans risque · Tarif fixe",
      },
      {
        index: "03",
        title: "Support en Français, Kreyòl et Anglais",
        body: "Échangez directement avec notre équipe de New York sur WhatsApp, par téléphone ou e-mail. Hébergement, sécurité et mises à jour inclus.",
        meta: "États-Unis, Canada & Haïti",
      },
    ],
  },
};

export default function TestimonialsView({
  reviews,
  googleReviewUrl,
  className = "",
}: {
  reviews: PublicReview[];
  googleReviewUrl: string;
  className?: string;
}) {
  const [lang] = useLanguage();
  const c = COPY[lang];

  if (reviews.length > 0) {
    const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    return (
      <section aria-labelledby="testimonials-title" className={`bg-bg px-6 py-24 text-ink md:px-10 md:py-28 ${className}`}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 border-b border-ink/10 pb-10 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-gold">{c.eyebrow}</p>
              <h2 id="testimonials-title" className="mt-2 text-balance font-display text-3xl font-medium md:text-5xl">
                {c.reviewsTitle}
              </h2>
            </div>
            <div className="flex flex-col items-start gap-3 md:items-end">
              {reviews.length >= 3 && (
                <p className="flex items-center gap-2 text-sm tabular-nums text-dim">
                  <Stars rating={Math.round(average)} />
                  <span>
                    {average.toFixed(1)} average · {reviews.length} verified reviews
                  </span>
                </p>
              )}
              {googleReviewUrl && (
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-brand underline decoration-ink/20 underline-offset-8 transition-colors hover:decoration-brand"
                >
                  {c.googleCta} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <RevealItem key={r.id} className="flex flex-col rounded-2xl border border-ink/10 bg-surface p-7">
                <Stars rating={r.rating} />
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/90">
                  <p>“{r.body}”</p>
                </blockquote>
                <footer className="mt-6 border-t border-ink/10 pt-4">
                  <p className="font-display text-base font-medium text-ink">{r.name}</p>
                  {(r.role || r.company) && (
                    <p className="mt-0.5 text-xs text-dim">{[r.role, r.company].filter(Boolean).join(" · ")}</p>
                  )}
                </footer>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="trust-proof-title" className={`bg-bg px-6 py-24 text-ink md:px-10 md:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 border-b border-ink/10 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-gold">{c.proofEyebrow}</p>
            <h2 id="trust-proof-title" className="mt-2 text-balance font-display text-3xl font-medium leading-[1.08] md:text-5xl">
              {c.proofTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-dim">{c.proofSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            {googleReviewUrl && (
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-ink/20 bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {c.googleCta} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <Link
              href="/review"
              className="shrink-0 whitespace-nowrap text-sm font-semibold text-brand underline decoration-ink/20 underline-offset-8 transition-colors hover:decoration-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {c.leaveReview} →
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/10">
          {c.points.map((pt, i) => (
            <article
              key={pt.index}
              className={`flex flex-col ${i === 0 ? "md:pr-9" : i === 2 ? "md:pl-9" : "md:px-9"}`}
            >
              <span className="font-mono text-xs font-medium text-gold">{pt.index}.</span>
              <h3 className="mt-3 font-display text-2xl font-medium leading-snug text-ink">{pt.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-dim">{pt.body}</p>
              <p className="mt-6 border-t border-ink/10 pt-4 text-xs text-ink/60">{pt.meta}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
