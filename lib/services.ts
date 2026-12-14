export type Service = {
  slug: string;
  title: string;
  /** Small label above the price, e.g. "Starting at". Empty when not applicable. */
  priceLabel: string;
  /** Display price, e.g. "$1,500" or "From $8,000". */
  price: string;
  /** Shown after the price, e.g. "+ $199/mo" or "/ 45 min". */
  unit?: string;
  description: string;
  buttonLabel: string;
  image: string;
  details: string[];
  /** Optional live demo link so visitors can try before buying. */
  demoHref?: string;
  /** "link" goes straight to the consultation form; "modal" opens a details dialog. */
  action: "link" | "modal";
};

export const SERVICES_PAGE = {
  metaTitle: "Services & Pricing | Yakimel Empire LLC",
  metaDescription:
    "Clear packages for small businesses, clinics, and online stores. Live in 7–14 days with ongoing care and support in English, Kreyòl, and Français.",
  eyebrow: "Services & Pricing",
  title: "Clear packages. Fixed prices. Fast launch.",
  subtitle:
    "Every project starts with a free 20-minute call and a written quote. No hidden fees, no surprises.",
  heroCta: { label: "Book a Free 20-Min Call", href: "/consultation" },
  heroImage: "/redesign/hero-studio.jpg",
  heroImageAlt: "A sunlit New York design studio desk showing a bespoke Yakimel Empire website on laptop and mobile",
  sectionTitle: "Choose the package you need.",
  note: "50% to start, 50% at launch. Monthly care plans include hosting, security, backups and small updates — cancel anytime with 30 days' notice. Domain name and third-party subscriptions (like Shopify) are billed separately.",
  cta: {
    title: "Not sure which package fits?",
    subtitle: "Book a free 20-minute call — we speak English, Kreyòl, and Français.",
    button: "Book a Free Call",
    href: "/consultation",
  },
  credit: {
    text: "Photos by Unsplash photographers",
    href: "https://unsplash.com/?utm_source=yakimel_empire&utm_medium=referral",
  },
  modal: { getStarted: "Book a Free Call", close: "Close", includes: "What's included" },
} as const;

export function consultationHref(title: string): string {
  return `/consultation?service=${encodeURIComponent(title)}`;
}

export const services: Service[] = [
  {
    slug: "business-website",
    title: "Business Website",
    priceLabel: "One-time setup",
    price: "$1,500",
    unit: "+ $199/mo",
    description:
      "5-page custom website for restaurants, salons, shops and local services — live in 7 days with Google Business Profile set up.",
    buttonLabel: "View Package",
    image: "/redesign/service-business.jpg",
    demoHref: "/demo",
    details: [
      "Custom 5-page mobile-first website",
      "Delivered and live in 7 days",
      "Google Business Profile set up & optimized",
      "Hosting, security, backups & small updates included ($199/mo)",
    ],
    action: "modal",
  },
  {
    slug: "clinic-website",
    title: "Clinic & Booking Website",
    priceLabel: "One-time setup",
    price: "$3,000",
    unit: "+ $399/mo",
    description:
      "For medical clinics, doctors, dentists and labs. Online appointment booking, patient intake forms and priority support — live in 14 days.",
    buttonLabel: "View Package",
    image: "/redesign/service-clinic.jpg",
    demoHref: "/demo/clinic",
    details: [
      "Everything in Business Website",
      "24/7 online appointment booking",
      "Digital patient intake forms",
      "Priority support, hosting & updates ($399/mo)",
    ],
    action: "modal",
  },
  {
    slug: "shopify-store-setup",
    title: "Shopify Store Rebuild",
    priceLabel: "One-time setup",
    price: "$2,500",
    unit: "+ $149/mo",
    description:
      "Full mobile-first Shopify store build or rebuild, faster checkout, SEO basics and abandoned-cart emails — live in 14 days. Starter setups from $799.",
    buttonLabel: "View Package",
    image: "/redesign/service-shopify.jpg",
    demoHref: "/demo/store",
    details: [
      "Mobile-first storefront design & faster checkout",
      "Products, collections and navigation organized",
      "SEO basics & Google Shopping setup",
      "Abandoned-cart & order emails + monthly care ($149/mo)",
      "Need a smaller launch? Starter Shopify setup available from $799",
    ],
    action: "modal",
  },
  {
    slug: "app-ai-development",
    title: "Custom App & AI Systems",
    priceLabel: "Starting at",
    price: "$8,000",
    unit: "+ from $500/mo",
    description:
      "Mobile apps, web platforms, internal CRM dashboards and custom AI workflow automation built around your business.",
    buttonLabel: "Request a Quote",
    image: "/redesign/service-apps-ai.jpg",
    details: [
      "Mobile app, web platform or marketplace",
      "Internal dashboards, CRM & workflow automation",
      "AI tools built directly into your operations",
      "Dedicated project lead & ongoing maintenance",
    ],
    action: "link",
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    priceLabel: "Starting at",
    price: "$499",
    description: "A clean visual refresh and speed upgrade for up to 3 existing pages.",
    buttonLabel: "View Details",
    image: "/services/website-redesign.jpg",
    details: ["Refreshed modern layout for up to 3 pages", "Mobile optimization & speed cleanup", "Clear call-to-action improvements"],
    action: "modal",
  },
  {
    slug: "dropshipping-website",
    title: "Starter Store / Dropshipping",
    priceLabel: "Starting at",
    price: "$799",
    description: "Fast-launch Shopify store with theme customization, supplier integration and up to 20 products.",
    buttonLabel: "View Details",
    image: "/services/dropshipping-website.jpg",
    demoHref: "/demo/store",
    details: ["Store setup & theme customization", "One supplier integration", "Up to 20 products configured"],
    action: "modal",
  },
  {
    slug: "website-maintenance",
    title: "Monthly Care & Maintenance",
    priceLabel: "Starting at",
    price: "$149",
    unit: "/ month",
    description: "Hosting, security, backups, software updates and monthly content edits for existing sites.",
    buttonLabel: "View Plans",
    image: "/services/website-maintenance.jpg",
    details: ["Security monitoring & automated backups", "Software updates & uptime checks", "Small monthly text and photo updates"],
    action: "modal",
  },
  {
    slug: "business-consultation",
    title: "Strategy & Audit Session",
    priceLabel: "Deep dive",
    price: "$75",
    unit: "/ 45 min",
    description: "Paid 45-minute technical & growth audit with a written action plan. (Your first 20-minute discovery call is always free.)",
    buttonLabel: "Book Session",
    image: "/services/private-training.jpg",
    details: [
      "Initial 20-minute discovery call is FREE",
      "45-minute deep-dive site, store or tech audit",
      "Written action plan & practical recommendations",
    ],
    action: "link",
  },
];
