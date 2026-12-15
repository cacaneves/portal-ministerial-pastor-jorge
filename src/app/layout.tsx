import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { redes } from "@/data/redes";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const baseUrl = "https://www.portalministerial.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Portal Ministerial | Hebraico Bíblico, Palestras e Estudos",
    template: "%s | Portal Ministerial",
  },
  description:
    "Palestras, seminários e ensino de hebraico bíblico com o Pastor Jorge Soares. Agenda de eventos, estudos e conteúdos exclusivos para igrejas e líderes cristãos.",
  keywords: [
    "hebraico bíblico", "palestras cristãs", "estudos bíblicos",
    "seminário bíblico", "pastor palestrante", "curso de hebraico",
    "grego koinê", "raízes hebraicas", "pastor Jorge Soares",
    "ensino bíblico", "conferência cristã", "agenda de eventos cristãos",
  ],
  authors: [{ name: "Pastor Jorge Soares" }],
  creator: "Pastor Jorge Soares",
  publisher: "Portal Ministerial",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Portal Ministerial",
    title: "Portal Ministerial | Hebraico Bíblico, Palestras e Estudos",
    description:
      "Palestras, seminários e ensino de hebraico bíblico com o Pastor Jorge Soares.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portal Ministerial - Hebraico Bíblico, Palestras e Estudos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal Ministerial | Hebraico Bíblico, Palestras e Estudos",
    description:
      "Palestras, seminários e ensino de hebraico bíblico com o Pastor Jorge Soares.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "./",
  },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${baseUrl}/#pastor`,
      "name": "Pastor Jorge Soares",
      "jobTitle": "Pastor e Professor de Hebraico Bíblico",
      "description": "Pastor e professor especializado em hebraico bíblico, grego koinê e raízes hebraicas da fé cristã. Atua em igrejas e seminários em todo o Brasil.",
      "url": baseUrl,
      "email": "yorgius@gmail.com",
      "telephone": "+55-21-98634-5177",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Rio de Janeiro",
        "addressRegion": "RJ",
        "addressCountry": "BR",
      },
      "sameAs": redes.map((r) => r.url),
    },
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      "name": "Portal Ministerial",
      "url": baseUrl,
      "logo": {
        "@type": "ImageObject",
        "url": `${baseUrl}/logo.png`,
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+55-21-98634-5177",
        "contactType": "customer service",
        "availableLanguage": "Portuguese",
      },
      "founder": {
        "@id": `${baseUrl}/#pastor`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      "url": baseUrl,
      "name": "Portal Ministerial",
      "description": "Palestras, seminários e ensino de hebraico bíblico com o Pastor Jorge Soares.",
      "publisher": {
        "@id": `${baseUrl}/#organization`,
      },
      "inLanguage": "pt-BR",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} font-sans bg-navy text-cream antialiased`}
      >
        {children}
      </body>
    </html>
  );
}