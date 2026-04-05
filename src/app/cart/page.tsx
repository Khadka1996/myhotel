import type { Metadata } from "next";

import { CartPageClient } from "@/components/cart/cart-page-client";

export const metadata: Metadata = {
  title: "Inquiry Cart",
  description:
    "Review selected rooms and menu items, add notes, include live location, and send your WhatsApp inquiry to Himalaya Haven.",
  alternates: {
    canonical: "/cart",
  },
  openGraph: {
    title: "Inquiry Cart",
    description:
      "Review selected rooms and menu items, add notes, include live location, and send your WhatsApp inquiry to Himalaya Haven.",
    url: "/cart",
  },
};

export default function CartPage() {
  return <CartPageClient />;
}
