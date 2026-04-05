"use client";

import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

interface QuantityControlProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function QuantityControl({ quantity, onIncrease, onDecrease }: QuantityControlProps) {
  return (
    <div className="inline-flex items-center rounded-md border border-zinc-300 bg-white">
      <Button
        variant="ghost"
        size="icon"
        onClick={onDecrease}
        aria-label="Decrease quantity"
        className="h-9 w-9 rounded-r-none bg-white text-black hover:bg-zinc-100"
      >
        <Minus className="h-4 w-4" />
      </Button>
      <span className="w-10 text-center text-sm font-medium text-black">{quantity}</span>
      <Button
        variant="ghost"
        size="icon"
        onClick={onIncrease}
        aria-label="Increase quantity"
        className="h-9 w-9 rounded-l-none bg-white text-black hover:bg-zinc-100"
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  );
}
