"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { LoaderCircle, MapPin, Trash2 } from "lucide-react";

import { Container } from "@/components/shared/container";
import { QuantityControl } from "@/components/shared/quantity-control";
import { Button, buttonVariants } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { products } from "@/data/products";
import { buildInquiryMessage, getWhatsAppLink } from "@/lib/whatsapp";
import { formatCurrency, cn } from "@/lib/utils";
import { useInquiryStore } from "@/store/inquiry-store";

export function CartPageClient() {
  const {
    items,
    note,
    location,
    locationState,
    locationError,
    increment,
    decrement,
    removeItem,
    setNote,
    requestLocation,
    clearLocation,
    clear,
  } = useInquiryStore((state) => state);

  const [isSending, setIsSending] = useState(false);

  const cartItems = useMemo(() => {
    return Object.entries(items)
      .map(([productId, quantity]) => {
        const product = products.find((entry) => entry.id === productId);
        if (!product) return null;

        return {
          product,
          quantity,
          lineTotal: product.price * quantity,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
  }, [items]);

  const total = useMemo(() => cartItems.reduce((sum, item) => sum + item.lineTotal, 0), [cartItems]);

  const onSendWhatsApp = async () => {
    if (cartItems.length === 0) return;

    setIsSending(true);

    const message = buildInquiryMessage({
      items: cartItems,
      totalPrice: total,
      note,
      location: location
        ? {
            latitude: location.latitude,
            longitude: location.longitude,
            mapsLink: location.mapsLink,
          }
        : undefined,
    });

    window.open(getWhatsAppLink(message), "_blank", "noopener,noreferrer");
    setIsSending(false);
  };

  return (
    <div className="py-16">
      <Container>
        <h1 className="text-4xl font-semibold text-zinc-900 dark:text-white">Inquiry Cart</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-200">Review your selected rooms and menu items before sending your WhatsApp inquiry.</p>

        {cartItems.length > 0 ? (
          <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex flex-wrap items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-md border border-zinc-200">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="min-w-[180px] flex-1">
                    <p className="font-semibold text-zinc-900">{item.product.name}</p>
                    <p className="text-sm text-zinc-500">{formatCurrency(item.product.price)} each</p>
                  </div>
                  <QuantityControl
                    quantity={item.quantity}
                    onIncrease={() => increment(item.product.id)}
                    onDecrease={() => decrement(item.product.id)}
                  />
                  <p className="w-28 text-right font-semibold text-zinc-900">{formatCurrency(item.lineTotal)}</p>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(item.product.id)} aria-label="Remove item">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="h-fit rounded-xl border border-zinc-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-zinc-900">Summary</h2>
              <div className="mt-4 flex items-center justify-between text-sm text-zinc-600">
                <span>Total</span>
                <span className="text-lg font-semibold text-zinc-900">{formatCurrency(total)}</span>
              </div>

              <label className="mt-4 block text-sm font-medium text-zinc-700" htmlFor="inquiry-note">
                Optional Note
              </label>
              <Textarea
                id="inquiry-note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Mention preferred date, room preference, dietary requests, or any special occasion..."
                className="mt-2"
              />

              <Button className="mt-4 w-full" onClick={onSendWhatsApp} disabled={isSending || cartItems.length === 0}>
                {isSending ? "Preparing WhatsApp..." : "Send Inquiry via WhatsApp"}
              </Button>

              <Button
                variant="default"
                className="mt-3 w-full bg-zinc-900 text-white hover:bg-zinc-800"
                onClick={() => void requestLocation()}
                disabled={locationState === "loading"}
              >
                {locationState === "loading" ? (
                  <>
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    Fetching Live Location...
                  </>
                ) : (
                  <>
                    <MapPin className="mr-2 h-4 w-4" />
                    {location ? "Refresh Live Location" : "Add Live Location"}
                  </>
                )}
              </Button>

              {location ? (
                <div className="mt-2 rounded-md border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-600">
                  <p className="font-medium text-zinc-700">Location saved</p>
                  <p>
                    {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
                  </p>
                  <a href={location.mapsLink} target="_blank" rel="noopener noreferrer" className="text-zinc-800 underline">
                    Open Google Maps
                  </a>
                  <button className="mt-2 block text-zinc-500 underline" onClick={clearLocation}>
                    Remove saved location
                  </button>
                </div>
              ) : null}

              {locationError ? <p className="mt-2 text-xs text-red-600">{locationError}</p> : null}

              <Button variant="default" className="mt-3 w-full bg-zinc-900 text-white hover:bg-zinc-800" onClick={clear}>
                Clear Cart
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-xl border border-dashed border-zinc-300 bg-white p-10 text-center">
            <p className="text-zinc-600">Your inquiry cart is currently empty.</p>
            <Link href="/menu" className={cn(buttonVariants({ className: "mt-4" }))}>
              Browse Menu & Rooms
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
}
