import Link from "next/link";

import { Container } from "@/components/shared/container";

export function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-10">
      <Container className="grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900">Himalaya Haven</h3>
          <p className="mt-2 text-sm text-zinc-600">Luxury boutique hotel and restaurant in Kathmandu, Nepal.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">Quick Links</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm text-zinc-600">
            <Link href="/menu" className="hover:text-zinc-900">
              Menu
            </Link>
            <Link href="/gallery" className="hover:text-zinc-900">
              Gallery
            </Link>
            <Link href="/contact" className="hover:text-zinc-900">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-700">Address</h4>
          <p className="mt-3 text-sm text-zinc-600">Durbar Marg, Kathmandu 44600, Nepal</p>
          <p className="text-sm text-zinc-600">+977 9801234567</p>
        </div>
      </Container>

      <Container className="mt-8 border-t border-zinc-200 pt-5">
        <p className="text-center text-sm text-zinc-600">
          Developed and designed by{" "}
          <Link href="/mnz" className="font-bold text-zinc-900 transition-colors hover:text-amber-600 focus-visible:text-amber-600">
            MNZ
          </Link>
        </p>
      </Container>
    </footer>
  );
}
