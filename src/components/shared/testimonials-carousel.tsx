"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import type { Testimonial } from "@/types/product";

interface TestimonialsCarouselProps {
  items: Testimonial[];
}

export function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((previous) => (previous + 1) % items.length);
    }, 5000);

    return () => window.clearInterval(id);
  }, [items.length]);

  const active = items[index];

  return (
    <div className="relative mx-auto max-w-3xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35 }}
        >
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-lg leading-relaxed text-zinc-700">“{active.quote}”</p>
              <p className="mt-4 font-semibold text-zinc-900">{active.name}</p>
              <p className="text-sm text-zinc-500">{active.location}</p>
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>
      <div className="mt-4 flex justify-center gap-2">
        {items.map((item, dotIndex) => (
          <button
            key={item.id}
            className={`h-2.5 w-2.5 rounded-full ${dotIndex === index ? "bg-zinc-900" : "bg-zinc-300"}`}
            onClick={() => setIndex(dotIndex)}
            aria-label={`Go to testimonial ${dotIndex + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
