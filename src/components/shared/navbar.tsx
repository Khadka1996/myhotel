"use client";

import Link from "next/link";
import { Menu, ShoppingBag } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { cn } from "@/lib/utils";
import { getInquiryCount, useInquiryStore } from "@/store/inquiry-store";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const itemCount = useInquiryStore((state) => getInquiryCount(state.items));
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="text-lg font-semibold tracking-wide text-zinc-900">
          Himalaya Haven
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-zinc-600 transition-colors hover:text-zinc-900">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/cart" className="relative inline-flex">
            <Button variant="outline" size="sm" className="gap-2 border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-100">
              <ShoppingBag className="h-4 w-4" />
              Inquiry
            </Button>
            {itemCount > 0 ? (
              <Badge className="absolute -right-2 -top-2 h-5 min-w-5 justify-center rounded-full px-1">{itemCount}</Badge>
            ) : null}
          </Link>

          <Button variant="ghost" size="icon" className="md:hidden text-zinc-900 hover:bg-zinc-100" onClick={() => setIsOpen((prev) => !prev)}>
            <Menu className="h-5 w-5 text-zinc-900" />
          </Button>
        </div>
      </Container>

      <div className={cn("border-t border-zinc-200 md:hidden", isOpen ? "block" : "hidden")}>
        <Container className="grid gap-2 py-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </Container>
      </div>
    </header>
  );
}
