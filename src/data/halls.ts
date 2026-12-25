import type { Hall } from "@/types/hall";

/**
 * Sample venue catalogue.
 *
 * This is seed data used while the app runs without a backend. The shape
 * matches what the API is expected to return, so swapping `getHalls()` for a
 * network call should not require changes in the screens.
 */
const IMAGES = {
  outhall: require("../../assets/images/outhall.jpg"),
  outhall1: require("../../assets/images/outhall1.jpg"),
  hands: require("../../assets/images/hands.jpg"),
  hands2: require("../../assets/images/hands2.jpg"),
  welcome: require("../../assets/images/welcome.png"),
  login: require("../../assets/images/login.jpg"),
  signup: require("../../assets/images/signup.jpg"),
};

export const HALLS: Hall[] = [
  {
    id: "grand-palace",
    name: "Grand Palace Hall",
    nameAr: "قاعة القصر الكبير",
    city: "Damascus",
    cityAr: "دمشق",
    category: "luxury",
    capacity: { min: 500, max: 800 },
    price: 5000,
    rating: 4.8,
    reviewCount: 124,
    description:
      "A grand ballroom with crystal chandeliers, a marble entrance and a raised stage. Built for large weddings where the first impression matters.",
    descriptionAr:
      "قاعة فخمة بثريات كريستالية ومدخل رخامي ومسرح مرتفع. مصممة للأعراس الكبيرة حيث الانطباع الأول هو الأهم.",
    amenities: [
      "parking",
      "catering",
      "airConditioning",
      "soundSystem",
      "stage",
      "bridalSuite",
      "valet",
      "photography",
    ],
    image: IMAGES.outhall1,
    gallery: [IMAGES.outhall1, IMAGES.outhall, IMAGES.hands],
  },
  {
    id: "royal-garden",
    name: "Royal Garden",
    nameAr: "الحديقة الملكية",
    city: "Damascus",
    cityAr: "دمشق",
    category: "outdoor",
    capacity: { min: 300, max: 500 },
    price: 3500,
    rating: 4.9,
    reviewCount: 98,
    description:
      "An open-air garden venue with mature trees, string lighting and a covered pavilion for the ceremony. Best in spring and early autumn.",
    descriptionAr:
      "قاعة حدائق مفتوحة بأشجار وارفة وإضاءة معلقة وجناح مغطى لمراسم الزفاف. الأجمل في الربيع وبداية الخريف.",
    amenities: [
      "parking",
      "catering",
      "outdoorArea",
      "soundSystem",
      "decoration",
      "photography",
    ],
    image: IMAGES.hands,
    gallery: [IMAGES.hands, IMAGES.outhall, IMAGES.hands2],
  },
  {
    id: "crystal-ballroom",
    name: "Crystal Ballroom",
    nameAr: "القاعة الكريستالية",
    city: "Aleppo",
    cityAr: "حلب",
    category: "modern",
    capacity: { min: 200, max: 300 },
    price: 2500,
    rating: 4.7,
    reviewCount: 76,
    description:
      "Clean modern lines, floor-to-ceiling glass and programmable LED lighting. A good fit for a smaller, contemporary celebration.",
    descriptionAr:
      "خطوط عصرية نظيفة وزجاج ممتد من الأرض إلى السقف وإضاءة LED قابلة للبرمجة. خيار مناسب لحفل أصغر وعصري.",
    amenities: [
      "parking",
      "airConditioning",
      "soundSystem",
      "stage",
      "decoration",
    ],
    image: IMAGES.hands2,
    gallery: [IMAGES.hands2, IMAGES.welcome, IMAGES.outhall1],
  },
  {
    id: "orchard-terrace",
    name: "Orchard Terrace",
    nameAr: "شرفة البستان",
    city: "Latakia",
    cityAr: "اللاذقية",
    category: "outdoor",
    capacity: { min: 150, max: 280 },
    price: 1900,
    rating: 4.5,
    reviewCount: 54,
    description:
      "A terraced venue overlooking citrus orchards, with a stone courtyard for dinner and a separate indoor hall if the weather turns.",
    descriptionAr:
      "قاعة مدرجة تطل على بساتين الحمضيات، بفناء حجري للعشاء وقاعة داخلية منفصلة إذا تقلّب الطقس.",
    amenities: ["parking", "outdoorArea", "catering", "soundSystem"],
    image: IMAGES.outhall,
    gallery: [IMAGES.outhall, IMAGES.hands, IMAGES.outhall1],
  },
  {
    id: "al-rawda",
    name: "Al Rawda Hall",
    nameAr: "قاعة الروضة",
    city: "Homs",
    cityAr: "حمص",
    category: "budget",
    capacity: { min: 100, max: 220 },
    price: 950,
    rating: 4.2,
    reviewCount: 41,
    description:
      "A straightforward, well-kept hall at a sensible price. Air conditioned, with in-house catering and parking for around sixty cars.",
    descriptionAr:
      "قاعة بسيطة ومعتنى بها بسعر معقول. مكيفة، مع خدمة ضيافة داخلية وموقف يتسع لنحو ستين سيارة.",
    amenities: ["parking", "catering", "airConditioning", "soundSystem"],
    image: IMAGES.welcome,
    gallery: [IMAGES.welcome, IMAGES.hands2],
  },
  {
    id: "pearl-hall",
    name: "The Pearl",
    nameAr: "قاعة اللؤلؤة",
    city: "Damascus",
    cityAr: "دمشق",
    category: "luxury",
    capacity: { min: 400, max: 650 },
    price: 4200,
    rating: 4.6,
    reviewCount: 87,
    description:
      "Domed ceiling, imported marble and a dedicated bridal entrance with its own staircase. Includes a private suite and valet service.",
    descriptionAr:
      "سقف بقبة ورخام مستورد ومدخل خاص للعروس بدرج مستقل. يشمل جناحاً خاصاً وخدمة صف السيارات.",
    amenities: [
      "parking",
      "valet",
      "catering",
      "airConditioning",
      "bridalSuite",
      "stage",
      "photography",
      "decoration",
    ],
    image: IMAGES.login,
    gallery: [IMAGES.login, IMAGES.outhall1, IMAGES.hands],
  },
  {
    id: "white-house",
    name: "White House Venue",
    nameAr: "قاعة البيت الأبيض",
    city: "Aleppo",
    cityAr: "حلب",
    category: "modern",
    capacity: { min: 180, max: 350 },
    price: 2100,
    rating: 4.4,
    reviewCount: 63,
    description:
      "A minimalist white interior that takes decoration well, with a flexible floor plan that can be set for dinner or standing reception.",
    descriptionAr:
      "تصميم داخلي أبيض بسيط يتقبل التزيين بشكل جميل، مع مخطط مرن يمكن تجهيزه للعشاء أو لاستقبال واقف.",
    amenities: [
      "parking",
      "airConditioning",
      "soundSystem",
      "decoration",
      "catering",
    ],
    image: IMAGES.signup,
    gallery: [IMAGES.signup, IMAGES.hands2, IMAGES.welcome],
  },
  {
    id: "jasmine-courtyard",
    name: "Jasmine Courtyard",
    nameAr: "فناء الياسمين",
    city: "Damascus",
    cityAr: "دمشق",
    category: "budget",
    capacity: { min: 80, max: 160 },
    price: 700,
    rating: 4.1,
    reviewCount: 29,
    description:
      "A small traditional courtyard with a jasmine-covered wall and a fountain. Suits intimate engagements and family gatherings.",
    descriptionAr:
      "فناء تقليدي صغير بجدار مغطى بالياسمين ونافورة. مناسب للخطوبات الصغيرة واللقاءات العائلية.",
    amenities: ["outdoorArea", "catering", "decoration"],
    image: IMAGES.hands2,
    gallery: [IMAGES.hands2, IMAGES.hands],
  },
];

/** Replace the body of this with a network call when the API is ready. */
export async function getHalls(): Promise<Hall[]> {
  return HALLS;
}

export function getHallById(id: string): Hall | undefined {
  return HALLS.find((hall) => hall.id === id);
}
