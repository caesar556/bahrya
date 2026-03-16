import {
  Leaf,
  ChefHat,
  Award,
  Clock,
  Instagram,
  Facebook,
  Phone,
  Globe,
  Mail,
  Linkedin,
  MessageCircle,
  MapPin,
} from "lucide-react";

export const navLinks = [
  { id: 1, label: "الرئيسية", href: "/" },
  { id: 2, label: "المنيو", href: "#menu" },
  { id: 3, label: "من نحن", href: "#about" },
  { id: 4, label: "المعرض", href: "#gallery" },
  { id: 5, label: "الفروع", href: "#branches" },
  { id: 6, label: "تواصل معنا", href: "#contact" },
];

export const aboutValues = [
  {
    icon: Leaf,
    title: "طازج يومياً",
    desc: "نختار أجود المأكولات البحرية الطازجة يومياً مباشرة من مصادر موثوقة.",
  },
  {
    icon: ChefHat,
    title: "طهاة محترفون",
    desc: "فريق من الطهاة المتخصصين في المأكولات البحرية لإعداد أطباق مميزة.",
  },
  {
    icon: Award,
    title: "جودة عالية",
    desc: "نلتزم بأعلى معايير الجودة والسلامة الغذائية في جميع فروعنا.",
  },
  {
    icon: Clock,
    title: "خدمة سريعة",
    desc: "نسعى دائماً لتقديم تجربة ضيافة مريحة وسريعة لعملائنا.",
  },
];

export const aboutStats = [
  { number: "+45", label: "سنة خبرة" },
  { number: "+18", label: "فرع في المملكة" },
  { number: "+300", label: "موظف محترف" },
  { number: "+100K", label: "عميل سنوياً" },
];

export const heroStats = [
  { number: "+٢٠٠", label: "طبق شهي" },
  { number: "١٠٠٪", label: "طازج يومياً" },
  { number: "+٥٠٠٠", label: "عميل سعيد" },
];

export const featuredSeafood = [
  { name: "تونة طازجة", type: "Tuna" },
  { name: "سلمون", type: "Salmon" },
  { name: "هامور", type: "Grouper" },
  { name: "لوبستر", type: "Lobster" },
  { name: "جمبري", type: "Shrimp" },
  { name: "سلطعون", type: "Crab" },
];

export const slides = [
  {
    image: "/gallery1.jpg",
    subtitle: "مطعم البحر الطازج",
    title: "أفضل المأكولات البحرية",
    desc: "استمتع بأشهى أطباق الأسماك والجمبري الطازج المحضر يومياً بأفضل المكونات.",
  },
  {
    image: "/hero-bg.jpg",
    subtitle: "طعم لا يُقاوم",
    title: "أسماك طازجة يومياً",
    desc: "نقدم لك تشكيلة متنوعة من الأسماك الطازجة والمشويات البحرية بأعلى جودة.",
  },
  {
    image: "/about-bg.jpg",
    subtitle: "نكهة البحر",
    title: "جمبري وكابوريا",
    desc: "تجربة بحرية مميزة مع أطباق الجمبري والكابوريا المطهية على أصولها.",
  },
];

export const company = {
  name: "بحرية للمأكولات البحرية",
  description:
    "أكثر من 45 عاماً من الخبرة في تقديم أفضل وأطازج المأكولات البحرية.",
};

export const cities = [
  "الرياض",
  "جدة",
  "المدينة المنورة",
  "مكة المكرمة",
  "الدمام",
  "الخبر",
  "الطائف",
  "تبوك",
];

export const contact = {
  phone: "+201099002416",
};

export const contactItems = [
  {
    icon: Phone,
    label: "الهاتف",
    value: "+20 109 900 2416",
    href: "tel:+201099002416",
  },
  {
    icon: Globe,
    label: "الموقع الإلكتروني",
    value: "www.bahrya.com",
    href: "https://www.bahrya.com",
  },
  {
    icon: Mail,
    label: "البريد الإلكتروني",
    value: "info@bahrya.com",
    href: "mailto:info@bahrya.com",
  },
  {
    icon: MapPin,
    label: "الموقع",
    value: "المملكة العربية السعودية",
    href: null,
  },
];

export const socialLinks = [
  { icon: Linkedin, href: "#", name: "LinkedIn" },
  { icon: Instagram, href: "#", name: "Instagram" },
  { icon: Facebook, href: "#", name: "Facebook" },
  { icon: MessageCircle, href: "#", name: "WhatsApp" },
];

export const menuCategories = [
  {
    index: "٠١",
    title: "الأسماك المشوية",
    titleEn: "Grilled Fish",
    desc: "أسماك طازجة تُشوى على الفحم بتوابل بحرية أصيلة، تحاكي نكهة الصيد اليومي من عمق البحر.",
  },
  {
    index: "٠٢",
    title: "الجمبري الملكي",
    titleEn: "Royal Shrimp",
    desc: "تشكيلة فاخرة من الجمبري الكبير المحضر بأساليب متنوعة — مشوي، مقلي، أو بالصلصة الحارة.",
  },
  {
    index: "٠٣",
    title: "الكابوريا واللوبستر",
    titleEn: "Crab & Lobster",
    desc: "لذائذ البحر الأكثر فخامة، تُقدَّم طازجة بطريقة الطهي التقليدي الذي يصون كامل نكهتها.",
  },
  {
    index: "٠٤",
    title: "الحساء والمقبلات",
    titleEn: "Soups & Starters",
    desc: "مرق بحري دافئ ومقبلات خفيفة تهيئ الحواس لتجربة طعام لا تُنسى.",
  },
  {
    index: "٠٥",
    title: "المطبخ البحري",
    titleEn: "Seafood Kitchen",
    desc: "صينيات بحرية متكاملة ومأكولات مطهية بأسلوب عربي أصيل تجمع خيرات البحر على مائدة واحدة.",
  },
  {
    index: "٠٦",
    title: "الإضافات والمشروبات",
    titleEn: "Sides & Drinks",
    desc: "مكملات تُتِم وجبتك — أرز بحري، خبز تنور، وعصائر طازجة تليق بمائدة بحرية راقية.",
  },
];

export const menuHighlights = [
  "هامور طازج",
  "لوبستر ملكي",
  "جمبري فاخر",
  "سلمون نرويجي",
  "سلطعون أزرق",
  "تونة طازجة",
  "روبيان",
  "كابوريا",
  "قبقب",
  "بلطي بحري",
  "كنعد",
  "زبيدي",
];

export const branchStats = [
  {
    number: "18+",
    label: "فرع",
    sub: "في أنحاء المملكة",
  },
  {
    number: "45+",
    label: "عام خبرة",
    sub: "في عالم البحريات",
  },
  {
    number: "1M+",
    label: "عميل سعيد",
    sub: "خدمناهم",
  },
  {
    number: "24/7",
    label: "خدمة",
    sub: "في بعض الفروع",
  },
];
