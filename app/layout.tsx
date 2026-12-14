import type { Metadata } from "next";
import { Fraunces, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ChromeGate from "@/components/ChromeGate";
import WhatsAppButton from "@/components/WhatsAppButton";
import SmoothScroll from "@/components/motion/SmoothScroll";
import MotionProvider from "@/components/motion/MotionProvider";
import { SITE } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jb-mono",
  display: "swap",
});

const SITE_DESCRIPTION =
  "Yakimel Empire LLC designs and builds websites, online stores, apps and AI tools for small businesses, with clear starting prices.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Yakimel Empire LLC | Websites, Apps & AI for Small Business",
  description: SITE_DESCRIPTION,
  openGraph: {
    title: "Yakimel Empire LLC | Websites, Apps & AI for Small Business",
    description: SITE_DESCRIPTION,
    type: "website",
    siteName: SITE.name,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable} ${jbMono.variable}`}>
      <body className="font-body bg-bg text-ink antialiased min-h-full" suppressHydrationWarning>
        <ChromeGate>
          <Nav />
        </ChromeGate>
        <MotionProvider>{children}</MotionProvider>
        <ChromeGate>
          <Footer />
          <WhatsAppButton />
          <SmoothScroll />
        </ChromeGate>
      </body>
    </html>
  );
}
