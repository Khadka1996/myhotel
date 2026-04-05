import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "room-everest-suite",
    slug: "everest-suite",
    name: "Everest Panorama Suite",
    category: "room",
    tag: "suite",
    shortDescription: "Mountain-view suite with private balcony and butler service.",
    description:
      "An elegant suite crafted for serene luxury, featuring floor-to-ceiling Himalayan views, handcrafted Nepali décor, and curated in-room dining.",
    price: 32000,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: [
      "King Bed",
      "Private Balcony",
      "Complimentary Airport Transfer",
      "Butler Service",
      "Bathtub with Valley View",
    ],
    allergens: [],
  },
  {
    id: "room-annapurna-deluxe",
    slug: "annapurna-deluxe",
    name: "Annapurna Deluxe Room",
    category: "room",
    tag: "deluxe",
    shortDescription: "Warm wooden interiors with modern comfort and city skyline.",
    description:
      "A refined deluxe room blending local craftsmanship and contemporary design, ideal for couples and business travelers seeking restful sophistication.",
    price: 18500,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1616594039964-3f0e36463d27?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: [
      "Queen Bed",
      "Rain Shower",
      "Smart TV",
      "Work Desk",
      "High-Speed Wi‑Fi",
    ],
    allergens: [],
  },
  {
    id: "room-kathmandu-residence",
    slug: "kathmandu-residence",
    name: "Kathmandu Family Residence",
    category: "room",
    tag: "suite",
    shortDescription: "Spacious two-bedroom residence for families and long stays.",
    description:
      "A spacious residence with two elegant bedrooms, living lounge, and kitchenette for luxurious family moments in the heart of Kathmandu.",
    price: 42000,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1605346434674-a440ca4dc4c0?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: [
      "2 Bedrooms",
      "Living Lounge",
      "Kitchenette",
      "Laundry Service",
      "24/7 Concierge",
    ],
    allergens: [],
  },
  {
    id: "food-newari-khaja",
    slug: "newari-khaja-platter",
    name: "Newari Khaja Platter",
    category: "food",
    tag: "nepali",
    shortDescription: "Authentic ceremonial Newari tasting platter.",
    description:
      "A curated Newari culinary experience with beaten rice, marinated meat, lentils, pickles, and seasonal specialties from Kathmandu valley.",
    price: 2400,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: [
      "Beaten Rice",
      "Spiced Chicken",
      "Black Soybeans",
      "Achar",
      "Egg",
    ],
    allergens: ["Egg", "Soy"],
  },
  {
    id: "food-himalayan-thakali",
    slug: "himalayan-thakali-set",
    name: "Himalayan Thakali Set",
    category: "food",
    tag: "nepali",
    shortDescription: "Traditional Thakali set with organic mountain ingredients.",
    description:
      "A wholesome Thakali meal featuring lentils, rice, ghee, seasonal greens, and signature house pickle prepared in traditional style.",
    price: 1900,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1601050690117-9d5c5c1a1d55?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: [
      "Steamed Rice",
      "Lentil Soup",
      "Gundruk",
      "Spinach",
      "House Pickle",
    ],
    allergens: ["Dairy"],
  },
  {
    id: "food-truffle-pasta",
    slug: "truffle-forest-mushroom-pasta",
    name: "Truffle Forest Mushroom Pasta",
    category: "food",
    tag: "continental",
    shortDescription: "Creamy handmade pasta infused with truffle and wild mushrooms.",
    description:
      "Fresh pasta ribbons tossed in a truffle cream sauce with sautéed Himalayan mushrooms, parmesan, and micro herbs.",
    price: 2600,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1556761223-4c4282c73f77?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: [
      "Fresh Pasta",
      "Truffle Cream",
      "Wild Mushrooms",
      "Parmesan",
      "Herbs",
    ],
    allergens: ["Gluten", "Dairy"],
  },
  {
    id: "food-grilled-salmon",
    slug: "chargrilled-salmon-steak",
    name: "Chargrilled Salmon Steak",
    category: "food",
    tag: "signature",
    shortDescription: "Fresh salmon with citrus butter and roasted vegetables.",
    description:
      "Perfectly chargrilled salmon served with lemon beurre blanc, baby vegetables, and saffron rice for a refined continental experience.",
    price: 3400,
    rating: 4.9,
    images: [
      "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: [
      "Salmon Fillet",
      "Citrus Butter",
      "Seasonal Vegetables",
      "Saffron Rice",
      "Microgreens",
    ],
    allergens: ["Fish", "Dairy"],
  },
  {
    id: "drink-masala-tea",
    slug: "himalayan-masala-tea",
    name: "Himalayan Masala Tea",
    category: "drink",
    tag: "beverage",
    shortDescription: "Slow-brewed tea with aromatic mountain spices.",
    description:
      "A comforting signature tea blend brewed with cardamom, cinnamon, ginger, and organic milk from local farms.",
    price: 450,
    rating: 4.7,
    images: [
      "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: [
      "Black Tea",
      "Cardamom",
      "Cinnamon",
      "Ginger",
      "Milk",
    ],
    allergens: ["Dairy"],
  },
  {
    id: "drink-lassi",
    slug: "saffron-mango-lassi",
    name: "Saffron Mango Lassi",
    category: "drink",
    tag: "signature",
    shortDescription: "Creamy yogurt-based mango blend with premium saffron.",
    description:
      "A rich and chilled lassi made with ripe mango, strained yogurt, and a subtle saffron finish for a royal touch.",
    price: 780,
    rating: 4.8,
    images: [
      "https://images.unsplash.com/photo-1553530979-fbb9e4aee36f?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1601050690294-397f3f4b4f40?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: ["Mango", "Yogurt", "Saffron", "Honey", "Ice"],
    allergens: ["Dairy"],
  },
  {
    id: "drink-cold-brew",
    slug: "single-origin-cold-brew",
    name: "Single Origin Cold Brew",
    category: "drink",
    tag: "continental",
    shortDescription: "Slow-steeped high-altitude Nepali coffee.",
    description:
      "Smooth, bold cold brew extracted over 16 hours from single-origin beans sourced from the mid-hills of Nepal.",
    price: 620,
    rating: 4.6,
    images: [
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1400&q=80",
    ],
    ingredientsOrAmenities: ["Single Origin Coffee", "Filtered Water", "Orange Zest"],
    allergens: [],
  },
];

export const featuredRooms = products.filter((item) => item.category === "room").slice(0, 3);
export const featuredMenu = products.filter((item) => item.category !== "room").slice(0, 6);

export function findProductBySlug(slug: string) {
  return products.find((item) => item.slug === slug);
}
