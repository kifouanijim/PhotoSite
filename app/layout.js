import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "Photo.Pro - Photographie Professionnelle",
    template: "%s | Photo.Pro",
  },
  description:
    "Site de réservation de photographie professionnelle. Mariages, portraits, événements. Découvrez nos prestations et réservez votre séance.",
  keywords: [
    "photographie",
    "mariage",
    "portrait",
    "événement",
    "réservation",
    "photographe professionnel",
    "Paris",
  ],
  authors: [{ name: "Photo.Pro" }],
  metadataBase: new URL("https://photo-pro.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://photo-pro.com",
    siteName: "Photo.Pro",
    title: "Photo.Pro - Photographie Professionnelle",
    description:
      "Photographie de mariage, portrait et événement à Paris. Réservez votre séance en ligne.",
    images: [
      {
        url: "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/301d2909-32a6-4e6e-848e-599baa8b680a_rw_1920.jpg?h=a5f90cdcfcc23a30df5b756e214d859f",
        width: 1920,
        height: 1080,
        alt: "Photo.Pro - Photographie Professionnelle",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Photo.Pro - Photographie Professionnelle",
    description:
      "Photographie de mariage, portrait et événement à Paris. Réservez votre séance en ligne.",
    images: [
      "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/301d2909-32a6-4e6e-848e-599baa8b680a_rw_1920.jpg?h=a5f90cdcfcc23a30df5b756e214d859f",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://photo-pro.com",
  name: "Photo.Pro",
  description:
    "Photographie professionnelle à Paris — mariages, portraits, événements.",
  url: "https://photo-pro.com",
  telephone: "+33-1-23-45-67-89",
  email: "info@photo-pro.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Paris",
    addressCountry: "FR",
  },
  openingHours: "Mo-Su 00:00-23:59",
  priceRange: "€€",
  image:
    "https://cdn.myportfolio.com/ab7a6d14-f8b8-422a-8714-d7691f58d7e2/301d2909-32a6-4e6e-848e-599baa8b680a_rw_1920.jpg?h=a5f90cdcfcc23a30df5b756e214d859f",
  sameAs: [
    "https://instagram.com",
    "https://facebook.com",
    "https://twitter.com",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
      >
        <a href="#main-content" className="skip-nav">
          Aller au contenu principal
        </a>
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
