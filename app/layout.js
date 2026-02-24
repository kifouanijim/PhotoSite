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
  title: "Photo.Pro - Photographie Professionnelle",
  description: "Site de réservation de photographie professionnelle. Mariages, portraits, événements. Découvrez nos prestations et réservez votre séance.",
  keywords: "photographie, mariage, portrait, événement, réservation",
  authors: [{ name: "Photo.Pro" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-gray-900`}
      >
        {children}
      </body>
    </html>
  );
}
