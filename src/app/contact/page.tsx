import type { Metadata } from "next";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";

import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Himalaya Haven in Kathmandu for room bookings, restaurant reservations, and bespoke hospitality requests.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Himalaya Haven",
    description:
      "Reach Himalaya Haven in Kathmandu for room bookings, restaurant reservations, and bespoke hospitality requests.",
    url: "/contact",
  },
};

export default function ContactPage() {
  const inquiryLink = getWhatsAppLink("Namaste Himalaya Haven, I would like to make a booking inquiry.");
  const diningLink = getWhatsAppLink("Namaste Himalaya Haven, I would like to inquire about restaurant reservations.");

  return (
    <div className="bg-black py-16">
      <Container>
        <h1 className="text-4xl font-semibold text-white">Contact</h1>
        <p className="mt-2 text-zinc-200">We are here to help with room bookings, dining reservations, and special events.</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-zinc-700" />
                <div>
                  <p className="font-semibold text-zinc-900">Address</p>
                  <p className="text-sm text-zinc-600">Durbar Marg, Kathmandu 44600, Nepal</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-zinc-700" />
                <div>
                  <p className="font-semibold text-zinc-900">Call Us</p>
                  <p className="text-sm text-zinc-600">+977 9841234567</p>
                  <p className="text-sm text-zinc-600">+977 1 4789000</p>
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-5">
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-5 w-5 text-zinc-700" />
                <div>
                  <p className="font-semibold text-zinc-900">Availability</p>
                  <p className="text-sm text-zinc-600">Front Desk: 24/7</p>
                  <p className="text-sm text-zinc-600">Restaurant: 7:00 AM – 11:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={inquiryLink} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants())}>
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Booking
              </a>
              <a
                href={diningLink}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "outline" }), "border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800")}
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp Dining
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-zinc-200">
            <iframe
              title="Himalaya Haven Location"
              src="https://www.google.com/maps?q=Kathmandu%20Durbar%20Marg&output=embed"
              className="h-[500px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </Container>
    </div>
  );
}
