"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import { useState } from "react";

import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { galleryImages } from "@/data/content";

export function GalleryPageClient() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  return (
    <div className="py-16">
      <Container>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {galleryImages.map((image, index) => (
            <button
              key={image}
              className="relative mb-4 block w-full overflow-hidden rounded-lg border border-zinc-200"
              onClick={() => setActiveImage(image)}
              aria-label={`Open gallery image ${index + 1}`}
            >
              <Image src={image} alt={`Gallery image ${index + 1}`} width={900} height={900} className="h-auto w-full object-cover" />
            </button>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {activeImage ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4"
            onClick={() => setActiveImage(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-h-[90vh] w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative overflow-hidden rounded-xl border border-zinc-700 bg-zinc-900 aspect-[16/10]">
                <Image src={activeImage} alt="Gallery preview" fill className="object-contain" sizes="90vw" />
              </div>
              <Button
                size="icon"
                variant="secondary"
                className="absolute right-3 top-3"
                onClick={() => setActiveImage(null)}
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </Button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
