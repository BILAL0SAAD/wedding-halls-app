import type { ImageSourcePropType } from "react-native";

export type HallCategory = "luxury" | "budget" | "outdoor" | "modern";

export interface Hall {
  id: string;
  name: string;
  nameAr: string;
  city: string;
  cityAr: string;
  category: HallCategory;
  /** Minimum and maximum seated guests. */
  capacity: { min: number; max: number };
  /** Price per event, in USD. */
  price: number;
  rating: number;
  reviewCount: number;
  description: string;
  descriptionAr: string;
  amenities: AmenityKey[];
  image: ImageSourcePropType;
  gallery: ImageSourcePropType[];
}

export type AmenityKey =
  | "parking"
  | "catering"
  | "airConditioning"
  | "soundSystem"
  | "stage"
  | "bridalSuite"
  | "outdoorArea"
  | "valet"
  | "photography"
  | "decoration";

export interface Booking {
  id: string;
  hallId: string;
  /** ISO date string for the event day. */
  date: string;
  guests: number;
  packageId: PackageId;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
  notes?: string;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export type PackageId = "basic" | "standard" | "premium";

export interface EventPackage {
  id: PackageId;
  name: string;
  nameAr: string;
  /** Multiplier applied to the hall's base price. */
  multiplier: number;
  includes: string[];
  includesAr: string[];
}

export const PACKAGES: EventPackage[] = [
  {
    id: "basic",
    name: "Basic",
    nameAr: "أساسية",
    multiplier: 1,
    includes: ["Hall rental", "Basic seating", "Sound system"],
    includesAr: ["إيجار القاعة", "جلوس أساسي", "نظام صوتي"],
  },
  {
    id: "standard",
    name: "Standard",
    nameAr: "قياسية",
    multiplier: 1.35,
    includes: [
      "Everything in Basic",
      "Floral decoration",
      "Buffet dinner",
      "Stage lighting",
    ],
    includesAr: [
      "كل ما في الباقة الأساسية",
      "تزيين بالورود",
      "عشاء مفتوح",
      "إضاءة المسرح",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    nameAr: "مميزة",
    multiplier: 1.8,
    includes: [
      "Everything in Standard",
      "Photography and video",
      "Bridal suite",
      "Valet parking",
      "Live entertainment",
    ],
    includesAr: [
      "كل ما في الباقة القياسية",
      "تصوير فوتوغرافي وفيديو",
      "جناح العروس",
      "خدمة صف السيارات",
      "فقرات ترفيهية حية",
    ],
  },
];
