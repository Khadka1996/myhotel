export type ProductCategory = "food" | "drink" | "room";

export type ProductTag =
  | "nepali"
  | "continental"
  | "signature"
  | "suite"
  | "deluxe"
  | "beverage";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  tag: ProductTag;
  shortDescription: string;
  description: string;
  price: number;
  rating: number;
  images: string[];
  ingredientsOrAmenities: string[];
  allergens: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}
