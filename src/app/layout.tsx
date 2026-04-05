import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { FloatingWhatsAppButton } from "@/components/shared/floating-whatsapp-button";
import { Footer } from "@/components/shared/footer";
import { Navbar } from "@/components/shared/navbar";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://himalaya-haven.example.com"),
  title: {
    default: "Himalaya Haven | Luxury Hotel & Restaurant in Kathmandu",
    template: "%s | Himalaya Haven",
  },
  description:
    "Experience boutique luxury stays and elevated Nepali-continental dining at Himalaya Haven, Kathmandu.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Himalaya Haven | Luxury Hotel & Restaurant in Kathmandu",
    description:
      "Experience boutique luxury stays and elevated Nepali-continental dining at Himalaya Haven, Kathmandu.",
    siteName: "Himalaya Haven",
    images: [
      {
        url: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1600&q=80",
        width: 1600,
        height: 900,
        alt: "Himalaya Haven luxury exterior",
      },
    ],
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
      </body>
    </html>
  );
}
