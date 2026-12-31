import type { Metadata } from "next";
import "./globals.css";

const title = "MagicFlex - Belajar CSS Flexbox dengan Game Interaktif";
const description = "Belajar CSS Flexbox melalui 25 misi progresif dengan umpan balik langsung dan saran pembelajaran.";

export const metadata: Metadata = {
  metadataBase: new URL("https://magicflex.my.id"),
  title,
  description,
  authors: [{ name: "MagicFlex Team" }],
  keywords: ["CSS Flexbox", "game edukasi", "belajar CSS", "MagicFlex"],
  verification: { google: "wdaOo6zrdEoYJCERUoEcaDFPJvUvIxuW2SHSstUdCb8" },
  icons: { icon: "/images/logo.svg" },
  openGraph: { title, description, siteName: "MagicFlex", locale: "id_ID", type: "website", images: ["/images/tumbnail.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/tumbnail.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Space+Grotesk:wght@300..700&display=swap" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
