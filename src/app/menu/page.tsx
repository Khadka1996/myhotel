import type { Metadata } from "next";

import { MenuPageClient } from "@/components/menu/menu-page-client";

type TabValue = "all" | "food" | "drinks" | "rooms";

interface MenuPageProps {
  searchParams?: Promise<{ tab?: string }>;
}

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Himalaya Haven's premium rooms, Nepali specialties, signature dishes, and handcrafted beverages.",
  alternates: {
    canonical: "/menu",
  },
  openGraph: {
    title: "Menu & Rooms",
    description:
      "Explore Himalaya Haven's premium rooms, Nepali specialties, signature dishes, and handcrafted beverages.",
    url: "/menu",
  },
};

export default async function MenuPage({ searchParams }: MenuPageProps) {
  const params = await searchParams;
  const tabParam = params?.tab;
  const validTabs: TabValue[] = ["all", "food", "drinks", "rooms"];
  const initialTab = validTabs.includes(tabParam as TabValue) ? (tabParam as TabValue) : "all";

  return <MenuPageClient initialTab={initialTab} />;
}
