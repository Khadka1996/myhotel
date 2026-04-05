import type { Product } from "@/types/product";

import { formatCurrency } from "@/lib/utils";

const WHATSAPP_PHONE = "9823153502";

interface InquiryLineItem {
  product: Product;
  quantity: number;
}

interface BuildMessageInput {
  items: InquiryLineItem[];
  totalPrice: number;
  note?: string;
  location?: { latitude: number; longitude: number; mapsLink?: string };
}

export function buildInquiryMessage({
  items,
  totalPrice,
  note,
  location,
}: BuildMessageInput) {
  const lines = [
    "Namaste Himalaya Haven Team,",
    "",
    "I would like to make an inquiry for the following:",
    "",
    ...items.map(
      ({ product, quantity }, index) =>
        `${index + 1}. ${product.name} × ${quantity} = ${formatCurrency(product.price * quantity)}`,
    ),
    "",
    `Total Estimated Price: ${formatCurrency(totalPrice)}`,
  ];

  if (note && note.trim().length > 0) {
    lines.push("", `Additional Note: ${note.trim()}`);
  }

  if (location) {
    const mapsUrl = location.mapsLink ?? `https://maps.google.com/?q=${location.latitude},${location.longitude}`;
    lines.push("", `Live Location: ${mapsUrl}`);
  }

  lines.push("", "Please share availability and next steps. Thank you.");

  return lines.join("\n");
}

export function getWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}
