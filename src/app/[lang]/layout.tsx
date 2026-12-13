import type { Metadata, Viewport } from "next";
import { Geist_Mono, Hanken_Grotesk, Playfair } from "next/font/google";
import { notFound } from "next/navigation";

import { Providers } from "@/components/providers";
import { site } from "@/content/site";
import { hasLocale, locales, ogLocale } from "@/i18n/config";

import "../globals.css";

/*
 * All three families include the Azerbaijani letters Ə ə Ğ ğ İ ı Ö ö Ş ş Ü ü Ç ç.
 * `latin-ext` is required: that is where Ə, Ğ, İ, ı and Ş live.
 */
const display = Playfair({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-playfair",
  display: "swap",
});

const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-hanken",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
  display: "swap",
  preload: false,
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const title = site.seo.title[lang];
  const description = site.seo.description[lang];

  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: `/${lang}`,
      languages: { az: "/az", en: "/en", "x-default": "/az" },
    },
    openGraph: {
      type: "profile",
      locale: ogLocale[lang],
      url: `/${lang}`,
      siteName: site.name,
      title,
      description,
      images: [{ url: `/og/${lang}.jpg`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/og/${lang}.jpg`],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#f4efe6",
  colorScheme: "light",
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        {/* Without JavaScript, show everything in its final state. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
