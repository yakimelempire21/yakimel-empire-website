"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Star } from "lucide-react";
import type { PublicReview } from "@/lib/reviews";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { useLanguage, type Lang } from "@/lib/language";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={16}
          aria-hidden="true"
          className={n <= rating ? "fill-amber-400 text-amber-400" : "text-ink/20"}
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
    points: { label: string; title: string; body: string }[];
  }
> = {
  en: {
    eyebrow: "Client Reviews",
    reviewsTitle: "What our clients say",
    proofEyebrow: "Why Businesses Trust Us",
    proofTitle: "Real engineering. Transparent terms. Zero guesswork.",
    proofSub:
      "We build and operate our own software platforms alongside client sites — so every business we work with gets production-grade speed, security and ongoing support.",
    googleCta: "View & review us on Google",
    leaveReview: "Worked with us? Leave a review",
    points: [
      {
        label: "01. Own platforms in production",
        title: "Built by engineers who ship real products",
        body: "We build and operate our own platforms like DigiMarket, bringing the same reliability to every client website and online store.",
      },
      {
        label: "02. Zero upfront risk",
        title: "Test live demos & get a written quote first",
        body: "Click through 7 live working demos before you spend a dollar. Every project begins with a free 20-minute call and a written scope.",
      },
      {
        label: "03. Ongoing partnership",
        title: "Support in English, Kreyòl & Français",
        body: "Reach our New York team directly on WhatsApp, phone or email. Hosting, security backups and small edits are handled every month.",
      },
    ],
  },
  ht: {
    eyebrow: "Avi Kliyan Yo",
    reviewsTitle: "Sa kliyan nou yo di",
    proofEyebrow: "Poukisa Biznis Yo Fè Nou Konfyans",
    proofTitle: "Travay serye. Kondisyon klè. Pa gen sipriz.",
    proofSub:
      "Nou bati epi jere pwòp platfòm lojisyèl pa nou tankou DigiMarket — sa ki bay chak biznis nou sèvi menm kalite vitès, sekirite ak sipò serye a.",
    googleCta: "Wè epi kite yon avi sou Google",
    leaveReview: "Ou deja travay avèk nou? Kite yon avi",
    points: [
      {
        label: "01. Pwòp platfòm an pwodiksyon",
        title: "Enjenyè ki bati pwodui reyèl",
        body: "Nou devlope epi jere pwòp platfòm nou yo tankou DigiMarket, epi nou mete menm kalite sa a nan sit entènèt ak boutik kliyan nou yo.",
      },
      {
        label: "02. Zewo risk anvan ou peye",
        title: "Teste demo yo epi resevwa yon pri ekri anvan",
        body: "Eseye 7 demo vivan anvan ou depanse yon goud. Chak pwojè kòmanse ak yon apèl gratis 20 minit ak yon devis klè.",
      },
      {
        label: "03. Sipò dirèk chak mwa",
        title: "Ekip ki pale Kreyòl, Angle & Franse",
        body: "Kontakte ekip New York nou an dirèkteman sou WhatsApp, telefòn oswa imèl. Hosting, sekirite ak ti chanjman yo jere pou ou.",
      },
    ],
  },
  fr: {
    eyebrow: "Avis Clients",
    reviewsTitle: "Ce que disent nos clients",
    proofEyebrow: "Pourquoi Les Entreprises Nous Choisissent",
    proofTitle: "Ingénierie réelle. Conditions claires. Zéro mauvaise surprise.",
    proofSub:
      "Nous concevons et exploitons nos propres plateformes logicielles comme DigiMarket — chaque client bénéficie de la même exigence de rapidité, sécurité et suivi.",
    googleCta: "Voir et laisser un avis sur Google",
    leaveReview: "Déjà client ? Laissez votre avis",
    points: [
      {
        label: "01. Nos propres plateformes en ligne",
        title: "Des ingénieurs qui livrent de vrais produits",
        body: "Nous créons et gérons nos propres plateformes comme DigiMarket, avec le même niveau de fiabilité pour chaque site client.",
      },
      {
        label: "02. Aucun risque au départ",
        title: "Testez nos démos et recevez un devis écrit",
        body: "Parcourez 7 démos fonctionnelles avant de vous engager. Chaque projet commence par un appel découverte gratuit de 20 minutes.",
      },
      {
        label: "03. Suivi durable",
        title: "Support en Français, Kreyòl et Anglais",
        body: "Échangez directement avec notre équipe de New York sur WhatsApp, par téléphone ou e-mail. Hébergement, sécurité et mises à jour inclus.",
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
      <section aria-labelledby="testimonials-title" className={`bg-white px-6 py-20 text-ink md:py-24 ${className}`}>
        <div className="mx-auto max-w-7xl md:px-4">
          <p className="text-sm font-semibold text-brand">{c.eyebrow}</p>
          <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 id="testimonials-title" className="text-balance font-display text-3xl font-semibold md:text-5xl">
              {c.reviewsTitle}
            </h2>
            <div className="flex flex-col items-start gap-3 md:items-end">
              {reviews.length >= 3 && (
                <p className="flex items-center gap-2 text-sm tabular-nums text-dim">
                  <Stars rating={Math.round(average)} />
                  <span>
                    {average.toFixed(1)} average from {reviews.length} reviews
                  </span>
                </p>
              )}
              {googleReviewUrl && (
                <a
                  href={googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-brand px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-brand hover:text-white"
                >
                  {c.googleCta} <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <RevealGroup className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <RevealItem key={r.id} className="flex flex-col rounded-2xl border border-ink/12 bg-surface p-6">
                <Stars rating={r.rating} />
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink/90">
                  <p>“{r.body}”</p>
                </blockquote>
                <footer className="mt-5 border-t border-ink/10 pt-4">
                  <p className="font-medium text-ink">{r.name}</p>
                  {(r.role || r.company) && (
                    <p className="text-sm text-dim">{[r.role, r.company].filter(Boolean).join(", ")}</p>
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
    <section aria-labelledby="trust-proof-title" className={`bg-white px-6 py-20 text-ink md:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl md:px-4">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-brand">{c.proofEyebrow}</p>
            <h2 id="trust-proof-title" className="mt-2 text-balance font-display text-3xl font-semibold md:text-5xl">
              {c.proofTitle}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-dim">{c.proofSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {googleReviewUrl && (
              <a
                href={googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-brand px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              >
                {c.googleCta} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <Link
              href="/review"
              className="whitespace-nowrap text-sm font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              {c.leaveReview} →
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.points.map((pt) => (
            <article key={pt.label} className="flex flex-col rounded-2xl border border-ink/12 bg-cream/60 p-7">
              <p className="font-mono text-xs font-medium text-brand">{pt.label}</p>
              <h3 className="mt-3 font-display text-xl font-bold text-ink">{pt.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-dim">{pt.body}</p>
              <div className="mt-auto pt-5 text-xs font-medium text-ink/70 flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-brand shrink-0" aria-hidden="true" />
                <span>Yakimel Empire LLC · Registered in New York</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
