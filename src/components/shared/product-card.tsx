"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { useInquiryStore } from "@/store/inquiry-store";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useInquiryStore((state) => state.addItem);

  return (
    <Card className="overflow-hidden transition-transform hover:-translate-y-1">
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/3] w-full overflow-hidden">
        <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
      </Link>
      <CardHeader className="pb-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <Badge variant="secondary" className="capitalize">
            {product.category}
          </Badge>
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-medium text-zinc-700">{product.rating.toFixed(1)}</span>
          </div>
        </div>
        <CardTitle className="text-base">
          <Link href={`/product/${product.slug}`}>{product.name}</Link>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="line-clamp-2 text-sm text-zinc-600">{product.shortDescription}</p>
      </CardContent>
      <CardFooter className="justify-between gap-3">
        <span className="text-sm font-semibold text-zinc-900">{formatCurrency(product.price)}</span>
        <Button size="sm" onClick={() => addItem(product.id)}>
          Add to Inquiry
        </Button>
      </CardFooter>
    </Card>
  );
}
