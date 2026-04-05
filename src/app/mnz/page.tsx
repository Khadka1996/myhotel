import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/shared/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "MNZ",
  description: "MNZ design and development page for Himalaya Haven.",
  alternates: {
    canonical: "/mnz",
  },
  openGraph: {
    title: "MNZ",
    description: "MNZ design and development page for Himalaya Haven.",
    url: "/mnz",
  },
};

export default function MnzPage() {
  return (
    <div className="py-20">
      <Container>
        <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
          <p className="text-sm uppercase tracking-[0.22em] text-zinc-500">MNZ</p>
          <h1 className="mt-3 text-4xl font-semibold text-zinc-900">Designed with precision.</h1>
          <p className="mt-4 text-zinc-600">
            MNZ developed the experience behind Himalaya Haven with a focus on luxury hospitality, responsive UI, and smooth interactions.
          </p>
          <Link href="/" className={cn(buttonVariants({ className: "mt-6" }))}>
            Return Home
          </Link>
        </div>
      </Container>
    </div>
  );
}
