"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Calendar, CheckCircle2, Clock, MessageCircle, Phone } from "lucide-react";
import { LanguageSwitch, useLanguage, type Lang } from "@/lib/language";
import { SITE, whatsappUrl } from "@/lib/site";

const PROJECT_OPTIONS = [
  { id: "Website", label: "Business Website ($1,500)" },
  { id: "Clinic & Booking", label: "Clinic & Booking ($3,000)" },
  { id: "E-commerce Website", label: "Shopify Store ($2,500)" },
  { id: "Mobile App", label: "App or AI System" },
  { id: "Other", label: "Redesign / Other" },
];

const CALL_SLOTS = [
  "Morning (9am–12pm EST)",
  "Afternoon (12pm–5pm EST)",
  "Evening (5pm–8pm EST)",
  "WhatsApp / Email only",
];

const COPY: Record<
  Lang,
  {
    eyebrow: string;
    heading: string;
    sub: string;
    whatYouGet: string;
    bullets: string[];
    preferChat: string;
    chatNow: string;
    callDirect: string;
    stepType: string;
    stepTime: string;
    preferredDate: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    noteLabel: string;
    notePlaceholder: string;
    moreDetails: string;
    companyLabel: string;
    budgetLabel: string;
    existingSiteLabel: string;
    submit: string;
    sending: string;
    sentTitle: string;
    sentRef: string;
    sentBody: string;
    backHome: string;
    errorLead: string;
    whatsappFallback: string;
  }
> = {
  en: {
    eyebrow: "Free 20-Minute Discovery Call",
    heading: "Book your free call in 30 seconds.",
    sub: "Pick a time window and tell us briefly what you need. No obligation — you get a fixed written quote within 24 hours.",
    whatYouGet: "What happens on the call",
    bullets: [
      "We review your business goals and walk through a live demo",
      "You get an exact launch date (7–14 days) and fixed price in writing",
      "Available in English, Kreyòl, or Français",
    ],
    preferChat: "Prefer messaging right now?",
    chatNow: "Message us on WhatsApp",
    callDirect: "Or call directly",
    stepType: "1. What would you like us to build?",
    stepTime: "2. Best time for your free 20-min call",
    preferredDate: "Preferred day (optional)",
    nameLabel: "Full Name *",
    emailLabel: "Email *",
    phoneLabel: "Phone or WhatsApp *",
    noteLabel: "Tell us briefly about your business *",
    notePlaceholder: "Example: I run a salon in Brooklyn and want online booking like the Studio Nails demo.",
    moreDetails: "Add optional details (business name, budget, current website)",
    companyLabel: "Business / Company Name",
    budgetLabel: "Estimated Budget",
    existingSiteLabel: "Current Website (if any)",
    submit: "Book My Free Call",
    sending: "Sending request...",
    sentTitle: "Call request received",
    sentRef: "Reference number",
    sentBody:
      "We received your request and will confirm your 20-minute call slot within 24 business hours. You can also message us directly on WhatsApp if you'd like to talk sooner.",
    backHome: "Back to Home",
    errorLead:
      "Our email form couldn't send right now, but your message is ready — send it directly to our team on WhatsApp with one tap:",
    whatsappFallback: "Send Request via WhatsApp",
  },
  ht: {
    eyebrow: "Apèl Gratis 20 Minit",
    heading: "Rezeve apèl gratis ou a nan 30 segonn.",
    sub: "Chwazi kilè ki pi bon pou ou epi di nou an bref kisa w bezwen. San angajman — w ap resevwa yon pri fiks ekri nan 24 èdtan.",
    whatYouGet: "Sa k ap fèt pandan apèl la",
    bullets: [
      "Nou gade bezwen biznis ou epi nou montre w yon demo vivan",
      "Nou ba ou dat egzak livrezon (7–14 jou) ak pri fiks ekri",
      "Nou pale Kreyòl, Angle, ak Franse",
    ],
    preferChat: "Ou prefere ekri kounye a?",
    chatNow: "Ekri nou sou WhatsApp",
    callDirect: "Oswa rele dirèkteman",
    stepType: "1. Kisa ou vle nou bati pou ou?",
    stepTime: "2. Ki lè ki pi bon pou apèl gratis 20 minit la?",
    preferredDate: "Jou ou prefere (opsyonèl)",
    nameLabel: "Non konplè *",
    emailLabel: "Imèl *",
    phoneLabel: "Telefòn oswa WhatsApp *",
    noteLabel: "Pale nou an bref de biznis ou *",
    notePlaceholder: "Egzanp: Mwen gen yon restoran epi mwen vle yon sit ak meni ak kòmand an liy.",
    moreDetails: "Ajoute plis detay (non biznis, bidjè, sit aktyèl)",
    companyLabel: "Non Biznis / Konpayi",
    budgetLabel: "Bidjè ou prevwa",
    existingSiteLabel: "Sit aktyèl (si w genyen)",
    submit: "Rezeve Apèl Gratis Mwen An",
    sending: "Ap voye demann lan...",
    sentTitle: "Nou resevwa demann ou a",
    sentRef: "Nimewo referans",
    sentBody:
      "Nou resevwa demann ou a epi n ap konfime lè apèl 20 minit la nan mwens ke 24 èdtan. Ou ka ekri nou sou WhatsApp tou si w vle pale pi vit.",
    backHome: "Retounen sou Akèy",
    errorLead:
      "Fòm imèl la gen yon ti pwoblèm kounye a, men mesaj ou a deja prè — voye l dirèkteman sou WhatsApp nou an ak yon sèl klik:",
    whatsappFallback: "Voye Demann lan sou WhatsApp",
  },
  fr: {
    eyebrow: "Appel Découverte Gratuit (20 min)",
    heading: "Réservez votre appel gratuit en 30 secondes.",
    sub: "Choisissez un créneau et décrivez brièvement votre besoin. Sans engagement — vous recevez un devis fixe sous 24 heures.",
    whatYouGet: "Au programme de cet appel",
    bullets: [
      "Analyse de votre activité et visite d'une démo adaptée",
      "Date de mise en ligne précise (7 à 14 jours) et tarif fixe écrit",
      "Échange en Français, Kreyòl ou Anglais",
    ],
    preferChat: "Vous préférez nous écrire tout de suite ?",
    chatNow: "Écrire sur WhatsApp",
    callDirect: "Ou appelez directement",
    stepType: "1. Que souhaitez-vous lancer ?",
    stepTime: "2. Meilleur créneau pour votre appel gratuit",
    preferredDate: "Jour souhaité (facultatif)",
    nameLabel: "Nom complet *",
    emailLabel: "Adresse e-mail *",
    phoneLabel: "Téléphone ou WhatsApp *",
    noteLabel: "Parlez-nous brièvement de votre activité *",
    notePlaceholder: "Exemple : Je gère une clinique et je souhaite la prise de rendez-vous en ligne.",
    moreDetails: "Ajouter des détails facultatifs (entreprise, budget, site actuel)",
    companyLabel: "Nom de l'entreprise",
    budgetLabel: "Budget estimé",
    existingSiteLabel: "Site web actuel (si existant)",
    submit: "Réserver mon appel gratuit",
    sending: "Envoi en cours...",
    sentTitle: "Demande bien reçue",
    sentRef: "Numéro de référence",
    sentBody:
      "Nous avons bien reçu votre demande et confirmerons votre créneau sous 24 heures ouvrées. Vous pouvez aussi nous écrire sur WhatsApp pour une réponse immédiate.",
    backHome: "Retour à l'accueil",
    errorLead:
      "Le formulaire e-mail est momentanément indisponible, mais votre message est prêt — envoyez-le directement sur notre WhatsApp :",
    whatsappFallback: "Envoyer ma demande sur WhatsApp",
  },
};

function guessInitialType(presetType: string, presetService: string): string {
  const combined = `${presetType} ${presetService}`.toLowerCase();
  if (combined.includes("clinic") || combined.includes("bonsante")) return "Clinic & Booking";
  if (combined.includes("shopify") || combined.includes("store") || combined.includes("commerce") || combined.includes("dropshipping")) {
    return "E-commerce Website";
  }
  if (combined.includes("app") || combined.includes("ai") || combined.includes("software")) return "Mobile App";
  if (combined.includes("redesign") || combined.includes("audit") || combined.includes("training")) return "Other";
  if (combined.includes("website") || combined.includes("cafe") || combined.includes("nail") || combined.includes("aurum")) {
    return "Website";
  }
  return "Website";
}

function ConsultationForm() {
  const [lang] = useLanguage();
  const c = COPY[lang];
  const searchParams = useSearchParams();
  const presetType = searchParams.get("type") || "";
  const presetService = searchParams.get("service") || "";

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [ticketNumber, setTicketNumber] = useState("");

  const [projectType, setProjectType] = useState(() => guessInitialType(presetType, presetService));
  const [callSlot, setCallSlot] = useState(CALL_SLOTS[0]);
  const [preferredDate, setPreferredDate] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState(
    presetService ? `Interested in: ${presetService}. ` : ""
  );
  const [companyName, setCompanyName] = useState("");
  const [budget, setBudget] = useState("");
  const [existingWebsite, setExistingWebsite] = useState("");
  const [website, setWebsite] = useState("");

  const summaryForWhatsapp = [
    `Hi Yakimel Empire! I'd like to book a free 20-min call.`,
    `Name: ${fullName || "—"}`,
    `Project: ${projectType}`,
    `Preferred call time: ${callSlot}${preferredDate ? ` (${preferredDate})` : ""}`,
    phone ? `Phone: ${phone}` : "",
    email ? `Email: ${email}` : "",
    description ? `Details: ${description}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const waFallback = whatsappUrl(summaryForWhatsapp);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          projectType,
          budget,
          timeline: preferredDate ? `${preferredDate} · ${callSlot}` : callSlot,
          description,
          existingWebsite,
          additionalInfo: [
            presetService ? `Package/Demo: ${presetService}` : "",
            `Language: ${lang.toUpperCase()}`,
            `Preferred call slot: ${callSlot}${preferredDate ? ` on ${preferredDate}` : ""}`,
          ]
            .filter(Boolean)
            .join("\n"),
          website,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");

      setTicketNumber(data.ticketNumber);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border border-ink/12 bg-white p-10 text-center shadow-sm">
        <CheckCircle2 size={44} className="mx-auto text-brand" aria-hidden="true" />
        <p className="mt-4 font-display text-2xl font-bold text-ink">{c.sentTitle}</p>
        <p className="mt-2 text-sm text-dim">
          {c.sentRef}: <span className="font-mono font-semibold text-brand">{ticketNumber}</span>
        </p>
        <p className="mt-4 leading-relaxed text-dim">{c.sentBody}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {waFallback && (
            <a
              href={waFallback}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              {c.chatNow} ↗
            </a>
          )}
          <Link
            href="/"
            className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-brand"
          >
            {c.backHome}
          </Link>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-dim/60 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-ink/12 bg-white p-7 shadow-[0_24px_60px_-40px_rgba(14,59,50,0.45)] md:p-9"
    >
      <input
        type="text"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px" }}
        aria-hidden="true"
      />

      <div>
        <span className="block text-sm font-semibold text-ink">{c.stepType}</span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {PROJECT_OPTIONS.map((opt) => {
            const active = projectType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setProjectType(opt.id)}
                aria-pressed={active}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? "border-brand bg-brand text-white"
                    : "border-ink/15 bg-cream/60 text-ink hover:border-brand/60"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <span className="flex items-center gap-1.5 text-sm font-semibold text-ink">
          <Clock size={15} className="text-brand" aria-hidden="true" />
          {c.stepTime}
        </span>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {CALL_SLOTS.map((slot) => {
            const active = callSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setCallSlot(slot)}
                aria-pressed={active}
                className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${
                  active
                    ? "border-brand bg-sky/45 font-semibold text-ink"
                    : "border-ink/15 bg-white text-dim hover:border-brand/50 hover:text-ink"
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
        <div className="mt-3">
          <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-dim">
            <Calendar size={13} aria-hidden="true" /> {c.preferredDate}
          </label>
          <input
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className={`${inputClass} sm:max-w-xs`}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-semibold text-ink">{c.nameLabel}</label>
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your name"
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-ink">{c.phoneLabel}</label>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 123-4567"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-ink">{c.emailLabel}</label>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@business.com"
          className={inputClass}
        />
      </div>

      <div>
        <label className="mb-1 block text-xs font-semibold text-ink">{c.noteLabel}</label>
        <textarea
          required
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={c.notePlaceholder}
          className={`${inputClass} resize-none`}
        />
      </div>

      <details className="rounded-xl border border-ink/10 bg-cream/50 px-4 py-3">
        <summary className="cursor-pointer text-xs font-semibold text-brand select-none">
          + {c.moreDetails}
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-dim">{c.companyLabel}</label>
            <input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-dim">{c.budgetLabel}</label>
            <input
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g. $1,500 – $3,000"
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium text-dim">{c.existingSiteLabel}</label>
            <input
              value={existingWebsite}
              onChange={(e) => setExistingWebsite(e.target.value)}
              placeholder="https://"
              className={inputClass}
            />
          </div>
        </div>
      </details>

      {status === "error" && (
        <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-ink">
          <p>{c.errorLead}</p>
          {waFallback && (
            <a
              href={waFallback}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-95"
            >
              <MessageCircle size={16} aria-hidden="true" />
              {c.whatsappFallback} ↗
            </a>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-brand py-4 text-base font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      >
        {status === "sending" ? c.sending : c.submit}
      </button>
    </form>
  );
}

export default function ConsultationPage() {
  const [lang] = useLanguage();
  const c = COPY[lang];
  const wa = whatsappUrl("Hi Yakimel Empire, I'd like to book a free 20-minute call.");

  return (
    <main className="min-h-screen bg-bg-dark px-6 pb-24 pt-28 text-ink-invert md:pt-36">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-semibold text-brand">{c.eyebrow}</p>
          <LanguageSwitch tone="light" />
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-8">
            <div>
              <h1 className="text-balance font-display text-3xl font-bold leading-tight md:text-5xl">
                {c.heading}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-dim-invert md:text-lg">
                {c.sub}
              </p>
            </div>

            <div className="border-t border-ink/12 pt-6">
              <h2 className="font-display text-lg font-bold text-ink">{c.whatYouGet}</h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-dim">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-ink/12 bg-white/75 p-6">
              <p className="font-display text-base font-bold text-ink">{c.preferChat}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {wa && (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    {c.chatNow} ↗
                  </a>
                )}
                {SITE.phone && (
                  <a
                    href={`tel:${SITE.phone}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-ink/20 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand"
                  >
                    <Phone size={15} aria-hidden="true" />
                    {SITE.phoneDisplay}
                  </a>
                )}
              </div>
              <p className="mt-3 text-xs text-dim">
                {c.callDirect}: {SITE.email} · {SITE.location}
              </p>
            </div>
          </div>

          <Suspense fallback={<div className="h-[520px] rounded-3xl bg-white/60" aria-hidden="true" />}>
            <ConsultationForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}