"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import { Container } from "@/components/shared/container";
import { ProductCard } from "@/components/shared/product-card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { products } from "@/data/products";
import type { Product } from "@/types/product";

type TabValue = "all" | "food" | "drinks" | "rooms";

interface MenuPageClientProps {
  initialTab?: TabValue;
}

function matchTab(product: Product, tab: TabValue) {
  if (tab === "all") return true;
  if (tab === "drinks") return product.category === "drink";
  if (tab === "rooms") return product.category === "room";
  return product.category === "food";
}

export function MenuPageClient({ initialTab = "all" }: MenuPageClientProps) {
  const [tab, setTab] = useState<TabValue>(initialTab);
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("all");

  const filteredItems = useMemo(() => {
    return products.filter((item) => {
      const byTab = matchTab(item, tab);
      const bySearch = `${item.name} ${item.shortDescription}`.toLowerCase().includes(query.toLowerCase().trim());
      const byTag = tag === "all" ? true : item.tag === tag;
      return byTab && bySearch && byTag;
    });
  }, [tab, query, tag]);

  return (
    <div className="py-16">
      <Container>
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-zinc-900 dark:text-white">Menu & Stays</h1>
          <p className="mt-2 text-zinc-600 dark:text-zinc-200">Browse rooms, Nepali specialties, and continental signatures.</p>
        </div>

        <div className="mb-6 grid gap-3 md:grid-cols-[1fr_220px]">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by name or description..."
          />
          <select
            value={tag}
            onChange={(event) => setTag(event.target.value)}
            className="h-10 rounded-md border border-zinc-300 bg-white px-3 text-sm text-zinc-800"
            aria-label="Filter by category"
          >
            <option value="all">All Categories</option>
            <option value="nepali">Nepali</option>
            <option value="continental">Continental</option>
            <option value="signature">Signature</option>
            <option value="suite">Suite</option>
            <option value="deluxe">Deluxe</option>
            <option value="beverage">Beverage</option>
          </select>
        </div>

        <Tabs value={tab} onValueChange={(value) => setTab(value as TabValue)}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="food">Food</TabsTrigger>
            <TabsTrigger value="drinks">Drinks</TabsTrigger>
            <TabsTrigger value="rooms">Rooms</TabsTrigger>
          </TabsList>

          {(["all", "food", "drinks", "rooms"] as const).map((tabValue) => (
            <TabsContent key={tabValue} value={tabValue}>
              {filteredItems.length > 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {filteredItems.map((item) => (
                    <ProductCard key={item.id} product={item} />
                  ))}
                </motion.div>
              ) : (
                <div className="rounded-lg border border-dashed border-zinc-300 bg-white p-10 text-center text-zinc-600">
                  No items found for the selected filters.
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </Container>
    </div>
  );
}
