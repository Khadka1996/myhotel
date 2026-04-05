import type { Metadata } from "next";

import { GalleryPageClient } from "@/components/shared/gallery-page-client";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore the visual ambience of Himalaya Haven through curated images of rooms, dining, and interiors.",
  alternates: {
    canonical: "/gallery",
  },
  openGraph: {
    title: "Gallery",
    description:
      "Explore the visual ambience of Himalaya Haven through curated images of rooms, dining, and interiors.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <div>
      <section className="relative isolate overflow-hidden bg-zinc-950 py-20 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-200">Gallery</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">Immerse yourself in the ambiance of Himalaya Haven</h1>
          <p className="mt-4 max-w-2xl text-zinc-200">
            A refined showcase of our luxurious rooms, curated dishes, and warm Nepali hospitality.
          </p>
        </div>
      </section>
      <GalleryPageClient />
    </div>
  );
}
