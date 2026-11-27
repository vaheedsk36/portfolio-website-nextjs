import { Bricolage_Grotesque, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import TopBanner from "@/components/TopBanner";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/CommandPalette";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/data/site";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});
const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const description =
  "Full-stack engineer with 4+ years shipping production platforms — new product features, fast APIs and AI-powered analytics, built, deployed and released end to end.";

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description,
  keywords: [
    "Masood Akhtar Vaheed",
    "Vaheed Shaik",
    "full-stack engineer",
    "software engineer",
    "next.js",
    "react",
    "typescript",
    "node.js",
    "postgresql",
    "AI tooling",
    "deployments",
    "portfolio",
    "freelance software engineer",
    "Hyderabad",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title: `${site.name} — ${site.role}`,
    description,
    siteName: site.name,
    images: [{ url: "/images/og-image.jpg", width: 1200, height: 630, alt: `${site.name} portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description,
    images: ["/images/og-image.jpg"],
    creator: "@vaheedsk36",
  },
  robots: { index: true, follow: true },
  icons: [{ rel: "icon", url: "/images/favicon.png" }],
  verification: {
    google: "Dz2xp2RtP9GiXlS5Wj_tzIm0QeRcbzKILqVNJAUAd5w",
    yandex: "827e25c6099be3b0",
    yahoo: "EAF9D5ED84139FFD4C2CE4429F37BC3B",
  },
};

export default function RootLayout({ children }) {
  const ga = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body className="bg-bg text-fg font-sans antialiased min-h-screen flex flex-col relative">
        {ga && (
          <>
            <Script strategy="lazyOnload" src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
            <Script id="ga-init" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}
            </Script>
          </>
        )}
        <SmoothScroll>
          <TopBanner />
          <Header />
          <main className="flex-1 relative z-10">{children}</main>
          <Footer />
        </SmoothScroll>
        <CommandPalette />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
