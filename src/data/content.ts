import { BedDouble, ChefHat, Globe2, Sparkles } from "lucide-react";

import type { TeamMember, Testimonial } from "@/types/product";

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Aarav Mehta",
    location: "Mumbai, India",
    quote:
      "The suite view was mesmerizing and the service was effortlessly warm. Himalaya Haven feels like a private luxury retreat in Kathmandu.",
  },
  {
    id: "t-2",
    name: "Sofia Turner",
    location: "London, UK",
    quote:
      "From Newari cuisine to elegant interiors, every detail felt intentional. The hospitality team made our anniversary unforgettable.",
  },
  {
    id: "t-3",
    name: "Tenzin Sherpa",
    location: "Pokhara, Nepal",
    quote:
      "A beautiful blend of Nepali heritage and modern comfort. We loved the restaurant tasting menu and seamless stay experience.",
  },
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1471253794676-0f039a6aae9d?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1439130490301-25e322d88054?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
];

export const teamMembers: TeamMember[] = [
  {
    id: "m-1",
    name: "Nima Rai",
    role: "General Manager",
    image:
      "https://images.unsplash.com/photo-1584999734482-0361aecad844?auto=format&fit=crop&w=800&q=80",
    bio: "Leads guest experience with over 12 years in luxury hospitality across Nepal and Southeast Asia.",
  },
  {
    id: "m-2",
    name: "Chef Arjun Karki",
    role: "Executive Chef",
    image:
      "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=800&q=80",
    bio: "Curates a signature menu blending Nepali culinary heritage with refined continental techniques.",
  },
  {
    id: "m-3",
    name: "Mina Shrestha",
    role: "Guest Relations Director",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80",
    bio: "Designs personalized stay experiences from airport welcome to curated city and mountain itineraries.",
  },
  {
    id: "m-4",
    name: "Prashant Lama",
    role: "Restaurant Operations Lead",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    bio: "Ensures polished service standards and elevated dining moments for every lunch and dinner service.",
  },
];

export const whyChooseUs = [
  {
    title: "Boutique Luxury Rooms",
    description: "Thoughtfully designed suites and deluxe rooms with Himalayan-inspired elegance.",
    icon: BedDouble,
  },
  {
    title: "Curated Culinary Journey",
    description: "Authentic Nepali flavors and contemporary continental cuisine under one roof.",
    icon: ChefHat,
  },
  {
    title: "Prime Kathmandu Location",
    description: "Located near cultural landmarks, shopping districts, and premium business hubs.",
    icon: Globe2,
  },
  {
    title: "Personalized Hospitality",
    description: "A warm team focused on bespoke stays, celebrations, and memorable dining.",
    icon: Sparkles,
  },
];
