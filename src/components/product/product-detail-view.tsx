"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/shared/container";
import { QuantityControl } from "@/components/shared/quantity-control";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn, formatCurrency } from "@/lib/utils";
import { useInquiryStore } from "@/store/inquiry-store";
import type { Product } from "@/types/product";

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const addItem = useInquiryStore((state) => state.addItem);

  return (
    <div className="py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="relative mb-4 overflow-hidden rounded-xl border border-zinc-200 aspect-[4/3]">
              <Image
                src={product.images[activeImageIndex]}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  className={`relative overflow-hidden rounded-md border aspect-[4/3] ${
                    activeImageIndex === index ? "border-zinc-900" : "border-zinc-200"
                  }`}
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`View image ${index + 1}`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 33vw, 16vw"
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <Badge variant="secondary" className="mb-3 capitalize">
              {product.category}
            </Badge>
            <h1 className="text-4xl font-semibold text-zinc-900">{product.name}</h1>
            <p className="mt-4 text-zinc-700">{product.description}</p>
            <p className="mt-4 text-2xl font-semibold text-zinc-900">{formatCurrency(product.price)}</p>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-700">
                  {product.category === "room" ? "Amenities" : "Ingredients"}
                </h2>
                <ul className="mt-2 space-y-1 text-sm text-zinc-600">
                  {product.ingredientsOrAmenities.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-700">Allergens</h2>
                <ul className="mt-2 space-y-1 text-sm text-zinc-600">
                  {product.allergens.length > 0 ? (
                    product.allergens.map((item) => <li key={item}>• {item}</li>)
                  ) : (
                    <li>• None declared</li>
                  )}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <QuantityControl
                quantity={quantity}
                onDecrease={() => setQuantity((previous) => Math.max(1, previous - 1))}
                onIncrease={() => setQuantity((previous) => previous + 1)}
              />
              <Button onClick={() => addItem(product.id, quantity)}>Add to Inquiry</Button>
              <Link href="/menu" className={cn(buttonVariants({ variant: "outline" }))}>
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
