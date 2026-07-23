import type { Metadata } from "next";
import { Bebas_Neue, Plus_Jakarta_Sans, Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site } from "@/lib/site";
import { localBusinessSchema } from "@/lib/schema";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Excelência em manutenção automotiva de alta performance`,
    template: `%s — ${site.name}`,
  },
  description:
    "Oficina especializada em carros esportivos e importados. Diagnóstico computadorizado, equipamentos modernos e mecânicos especializados em São Paulo.",
  keywords: [
    "oficina de carros esportivos",
    "oficina de importados São Paulo",
    "revisão automotiva premium",
    "mecânica especializada",
    "Stop Car Blu",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — A excelência que seu carro merece`,
    description:
      "Diagnóstico computadorizado, equipamentos modernos e mecânicos especializados para carros esportivos e importados.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — oficina especializada`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — A excelência que seu carro merece`,
    description:
      "Oficina especializada em carros esportivos e importados em São Paulo.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: site.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bebas.variable} ${jakarta.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg selection:bg-accent">
        <Script
          id="local-business-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
