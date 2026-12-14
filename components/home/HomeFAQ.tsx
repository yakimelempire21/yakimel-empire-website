"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useLanguage, type Lang } from "@/lib/language";

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    allLink: string;
    questions: { q: string; a: string }[];
  }
> = {
  en: {
    eyebrow: "FAQ",
    heading: "Common questions",
    allLink: "All questions →",
    questions: [
      {
        q: "How much does a website or online store cost?",
        a: "Business websites are $1,500 setup + $199/month (live in 7 days). Clinic & booking sites are $3,000 + $399/month (14 days). Full Shopify store rebuilds are $2,500 + $149/month (with starter Shopify setups from $799). Custom apps and AI systems start at $8,000.",
      },
      {
        q: "What does the monthly plan include?",
        a: "Hosting, SSL security, automated backups, software updates and small content edits (text, prices, photos). You never pay surprise maintenance fees. Domain names and third-party platform subscriptions (such as Shopify) are billed separately.",
      },
      {
        q: "Is the first consultation call really free?",
        a: "Yes. Every project starts with a free 20-minute discovery call to understand your business and send a fixed written quote. Standalone 45-minute strategy & tech audits without a build project are $75.",
      },
      {
        q: "How do payments work?",
        a: "50% of the setup fee to start and 50% when your site is ready to launch. The monthly plan starts after launch and can be cancelled anytime with 30 days' notice.",
      },
      {
        q: "Do you work with clients in Haiti, the US and Canada?",
        a: "Yes. We are based in New York and work with businesses across the US, Canada, Haiti and the diaspora. Our team speaks English, Kreyòl, and Français.",
      },
    ],
  },
  ht: {
    eyebrow: "Kesyon Yo Poze Souvan",
    heading: "Repons klè pou kesyon ou yo",
    allLink: "Tout kesyon yo →",
    questions: [
      {
        q: "Konbyen yon sit entènèt oswa yon boutik an liy koute?",
        a: "Sit biznis se $1,500 + $199/mwa (prè nan 7 jou). Sit klinik ak randevou se $3,000 + $399/mwa (14 jou). Boutik Shopify konplè se $2,500 + $149/mwa (gen opsyon starter depi $799). Aplikasyon ak AI kòmanse a $8,000.",
      },
      {
        q: "Kisa plan chak mwa a kouvri?",
        a: "Hosting, sekirite SSL, backup otomatik, mizajou ak ti chanjman (tèks, pri, foto). Non domèn ak abònman ekstèn tankou Shopify peye apa.",
      },
      {
        q: "Èske premye apèl la gratis tout bon?",
        a: "Wi. Chak pwojè kòmanse ak yon apèl gratis 20 minit pou n konprann biznis ou epi voye yon devis klè. Se sèlman yon sesyon odit teknik 45 minit apa ki koute $75.",
      },
      {
        q: "Kijan pèman yo fèt?",
        a: "50% pou kòmanse travay la epi 50% lè sit la prè pou ale an liy. Plan chak mwa a kòmanse apre lansman epi ou ka anile l ak yon avi 30 jou.",
      },
      {
        q: "Èske nou travay ak biznis ann Ayiti ak nan dyaspora a?",
        a: "Wi. Nou baze New York epi nou travay ak biznis Ozetazini, Kanada, Ayiti ak nan dyaspora a. Ekip nou an pale Kreyòl, Angle ak Franse.",
      },
    ],
  },
  fr: {
    eyebrow: "FAQ",
    heading: "Questions fréquentes",
    allLink: "Toutes les questions →",
    questions: [
      {
        q: "Combien coûte un site web ou une boutique en ligne ?",
        a: "Site vitrine : 1 500 $ + 199 $/mois (livré en 7 jours). Site clinique & réservation : 3 000 $ + 399 $/mois (14 jours). Refonte Shopify complète : 2 500 $ + 149 $/mois (offre démarrage dès 799 $). Apps et IA sur mesure dès 8 000 $.",
      },
      {
        q: "Que comprend le forfait mensuel ?",
        a: "L'hébergement, la sécurité SSL, les sauvegardes, les mises à jour techniques et les petites modifications (textes, tarifs, photos). Le nom de domaine et les abonnements tiers (ex. Shopify) restent séparés.",
      },
      {
        q: "Le premier appel est-il vraiment gratuit ?",
        a: "Oui. Chaque projet débute par un appel découverte gratuit de 20 minutes suivi d'un devis écrit. Seule une session d'audit technique indépendante de 45 minutes est facturée 75 $.",
      },
      {
        q: "Comment se déroule le paiement ?",
        a: "50 % au démarrage du projet et 50 % à la mise en ligne. Le forfait mensuel débute après le lancement et reste résiliable avec un préavis de 30 jours.",
      },
      {
        q: "Travaillez-vous avec des entreprises en Haïti, aux États-Unis et au Canada ?",
        a: "Oui. Basés à New York, nous accompagnons des entreprises aux États-Unis, au Canada, en Haïti et dans la diaspora, en Français, Kreyòl et Anglais.",
      },
    ],
  },
};

export default function HomeFAQ() {
  const [lang] = useLanguage();
  const c = COPY[lang];

  return (
    <section className="border-t border-ink/10 bg-surface px-6 py-24 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.55fr]">
        <div>
          <p className="text-sm font-medium text-gold">{c.eyebrow}</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-medium leading-[1.08] text-ink md:text-5xl">
            {c.heading}
          </h2>
          <Link
            href="/faq"
            className="mt-6 inline-block text-sm font-semibold text-brand underline decoration-ink/20 underline-offset-8 transition-colors hover:decoration-brand"
          >
            {c.allLink}
          </Link>
        </div>

        <div className="divide-y divide-ink/12 border-y border-ink/12">
          {c.questions.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-medium text-ink [&::-webkit-details-marker]:hidden md:text-xl">
                {item.q}
                <Plus
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-gold transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-dim md:text-[15px]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
