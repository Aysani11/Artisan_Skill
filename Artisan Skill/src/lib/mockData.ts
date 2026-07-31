import { Zap, Droplets, Wrench, Paintbrush, Hammer, Scissors } from "lucide-react";

export interface Category {
  id: string;
  name: string;
  icon: any;
  description: string;
  count: number;
}

export interface Artisan {
  id: string;
  name: string;
  category: string;
  location: string;
  state: string;
  lga: string;
  rating: number;
  reviews: number;
  verified: boolean;
  available: boolean;
  hourlyRate: number;
  experience: number;
  bio: string;
  phone: string;
  image: string;
}

export interface Booking {
  id: string;
  customerId: string;
  artisanId: string;
  artisanName: string;
  category: string;
  date: string;
  time: string;
  status: "pending" | "accepted" | "completed" | "cancelled";
  description: string;
  location: string;
}

export const categories: Category[] = [
  {
    id: "electrician",
    name: "Electrician",
    icon: Zap,
    description: "Wiring, installations, and electrical repairs",
    count: 234,
  },
  {
    id: "plumber",
    name: "Plumber",
    icon: Droplets,
    description: "Pipes, fixtures, and water systems",
    count: 189,
  },
  {
    id: "carpenter",
    name: "Carpenter",
    icon: Hammer,
    description: "Woodwork, furniture, and custom builds",
    count: 156,
  },
  {
    id: "painter",
    name: "Painter",
    icon: Paintbrush,
    description: "Interior and exterior painting",
    count: 142,
  },
  {
    id: "mechanic",
    name: "Mechanic",
    icon: Wrench,
    description: "Vehicle repairs and maintenance",
    count: 298,
  },
  {
    id: "tailor",
    name: "Tailor",
    icon: Scissors,
    description: "Custom clothing and alterations",
    count: 167,
  },
];

export const artisans: Artisan[] = [
  {
    id: "art-1",
    name: "Chinedu Okafor",
    category: "Electrician",
    location: "Lekki Phase 1",
    state: "Lagos",
    lga: "Eti-Osa",
    rating: 4.8,
    reviews: 127,
    verified: true,
    available: true,
    hourlyRate: 5000,
    experience: 8,
    bio: "Certified electrician with 8 years of experience in residential and commercial installations. Specialized in solar panel systems and smart home automation.",
    phone: "+234 801 234 5678",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: "art-2",
    name: "Adebayo Johnson",
    category: "Plumber",
    location: "Ikeja GRA",
    state: "Lagos",
    lga: "Ikeja",
    rating: 4.6,
    reviews: 89,
    verified: true,
    available: true,
    hourlyRate: 4500,
    experience: 12,
    bio: "Master plumber specializing in modern plumbing systems, water treatment, and emergency repairs. Available 24/7 for urgent calls.",
    phone: "+234 802 345 6789",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
  {
    id: "art-3",
    name: "Emeka Nwosu",
    category: "Carpenter",
    location: "Yaba",
    state: "Lagos",
    lga: "Yaba",
    rating: 4.9,
    reviews: 156,
    verified: true,
    available: false,
    hourlyRate: 6000,
    experience: 15,
    bio: "Master craftsman creating bespoke furniture and custom woodwork. From kitchen cabinets to office furniture, quality guaranteed.",
    phone: "+234 803 456 7890",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: "art-4",
    name: "Fatima Abdullahi",
    category: "Painter",
    location: "Wuse 2",
    state: "Abuja",
    lga: "Wuse",
    rating: 4.7,
    reviews: 94,
    verified: true,
    available: true,
    hourlyRate: 4000,
    experience: 6,
    bio: "Professional painter with expertise in decorative finishes, texture painting, and color consultation for homes and offices.",
    phone: "+234 804 567 8901",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
  },
  {
    id: "art-5",
    name: "Tunde Bakare",
    category: "Mechanic",
    location: "Surulere",
    state: "Lagos",
    lga: "Surulere",
    rating: 4.5,
    reviews: 203,
    verified: false,
    available: true,
    hourlyRate: 5500,
    experience: 10,
    bio: "Experienced auto mechanic specializing in Japanese and European vehicles. Diagnostic expert with modern equipment.",
    phone: "+234 805 678 9012",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
  },
  {
    id: "art-6",
    name: "Grace Adeyemi",
    category: "Tailor",
    location: "Victoria Island",
    state: "Lagos",
    lga: "Eti-Osa",
    rating: 4.9,
    reviews: 178,
    verified: true,
    available: true,
    hourlyRate: 7000,
    experience: 14,
    bio: "Fashion designer and tailor creating custom outfits for all occasions. From traditional to contemporary designs.",
    phone: "+234 806 789 0123",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop",
  },
];

export const states = ["Lagos", "Abuja", "Rivers", "Ogun", "Oyo"];

export const lgas: Record<string, string[]> = {
  Lagos: ["Ikeja", "Lekki", "Victoria Island", "Yaba", "Surulere", "Eti-Osa"],
  Abuja: ["Wuse", "Garki", "Maitama", "Asokoro"],
  Rivers: ["Port Harcourt", "Obio-Akpor"],
  Ogun: ["Abeokuta", "Sagamu"],
  Oyo: ["Ibadan"],
};
