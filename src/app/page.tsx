import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/shared/container";
import { ProductCard } from "@/components/shared/product-card";
import { TestimonialsCarousel } from "@/components/shared/testimonials-carousel";
import { buttonVariants } from "@/components/ui/button";
import { galleryImages, testimonials } from "@/data/content";
import { featuredMenu, featuredRooms } from "@/data/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Luxury Stays & Fine Dining in Kathmandu",
  description:
    "Discover premium rooms, curated Nepali and continental cuisine, and elegant hospitality at Himalaya Haven.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Luxury Stays & Fine Dining in Kathmandu",
    description:
      "Discover premium rooms, curated Nepali and continental cuisine, and elegant hospitality at Himalaya Haven.",
    url: "/",
  },
};

export default function Home() {
  return (
    <div className="pb-16">
      <section className="relative isolate h-[78vh] min-h-[520px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=2000&q=80"
          alt="Himalaya Haven luxury exterior"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-zinc-950/60" />
        <Container className="relative z-10 flex h-full items-center">
          <div className="max-w-2xl text-white">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-zinc-200">Boutique Luxury in Kathmandu</p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Himalaya Haven Hotel & Restaurant</h1>
            <p className="mt-5 max-w-xl text-base text-zinc-200 sm:text-lg">
              Discover refined stays, exceptional dining, and warm Nepali hospitality in the heart of Kathmandu.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/menu?tab=rooms" className={cn(buttonVariants({ size: "lg" }))}>
                Explore Rooms
              </Link>
              <Link href="/menu" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-white text-white hover:bg-white hover:text-zinc-900")}>
                View Menu
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-300">Featured Stays</p>
              <h2 className="mt-2 text-3xl font-semibold text-zinc-900 dark:text-white">Signature Rooms</h2>
            </div>
            <Link href="/menu?tab=rooms" className="inline-flex items-center text-sm font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-200 dark:hover:text-white">
              View All Rooms <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredRooms.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">Featured Dining</p>
              <h2 className="mt-2 text-3xl font-semibold text-zinc-900">Chef Curated Menu</h2>
            </div>
            <Link href="/menu" className="inline-flex items-center text-sm font-medium text-zinc-700 hover:text-zinc-900">
              Explore Full Menu <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredMenu.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="mb-8 text-center text-3xl font-semibold text-zinc-900 dark:text-white">Guest Testimonials</h2>
          <TestimonialsCarousel items={testimonials} />
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-3xl font-semibold text-zinc-900">Gallery Preview</h2>
            <Link href="/gallery" className="text-sm font-medium text-zinc-700 hover:text-zinc-900">
              View Full Gallery
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {galleryImages.slice(0, 6).map((image, index) => (
              <div key={image} className="relative overflow-hidden rounded-lg border border-zinc-200 aspect-[4/3]">
                <Image src={image} alt={`Gallery preview ${index + 1}`} fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="pt-16">
        <Container className="rounded-2xl bg-zinc-900 p-8 text-white sm:p-10">
          <h2 className="text-3xl font-semibold">Ready for your luxury Himalayan escape?</h2>
          <p className="mt-3 max-w-2xl text-zinc-200">
            Curate your stay and dining experience, then send us a WhatsApp inquiry for personalized availability.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/menu" className={cn(buttonVariants({ size: "lg" }), "bg-white text-zinc-900 hover:bg-zinc-100")}>
              Start Inquiry
            </Link>
            <Link href="/contact" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-zinc-500 text-white hover:bg-zinc-800")}>
              Contact Us
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
