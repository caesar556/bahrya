import { Leaf, ChefHat, Award, Clock } from "lucide-react";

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

export const featuredSeafood = [
  { name: "تونة طازجة", type: "Tuna" },
  { name: "سلمون", type: "Salmon" },
  { name: "هامور", type: "Grouper" },
  { name: "لوبستر", type: "Lobster" },
  { name: "جمبري", type: "Shrimp" },
  { name: "سلطعون", type: "Crab" },
];

export const branches = [
  {
    id: 1,
    city: "الرياض",
    region: "المنطقة الوسطى",
    district: "حي العليا",
    address: "طريق الملك فهد، برج المملكة",
    hours: "١٢:٠٠ م – ١٢:٠٠ ص",
    phone: "011 234 5678",
  },
  {
    id: 2,
    city: "جدة",
    region: "المنطقة الغربية",
    district: "حي الحمراء",
    address: "شارع التحلية، مول الحياة",
    hours: "١٢:٠٠ م – ١:٠٠ ص",
    phone: "012 345 6789",
  },
  {
    id: 3,
    city: "الدمام",
    region: "المنطقة الشرقية",
    district: "حي الفيصلية",
    address: "طريق الأمير محمد بن فهد",
    hours: "١٢:٠٠ م – ١٢:٠٠ ص",
    phone: "013 456 7890",
  },
  {
    id: 4,
    city: "مكة المكرمة",
    region: "المنطقة الغربية",
    district: "حي العزيزية",
    address: "شارع إبراهيم الخليل",
    hours: "١٠:٠٠ ص – ١٢:٠٠ ص",
    phone: "012 567 8901",
  },
  {
    id: 5,
    city: "المدينة المنورة",
    region: "المنطقة الغربية",
    district: "حي الملك فيصل",
    address: "طريق الهجرة، مول الملك",
    hours: "١٢:٠٠ م – ١١:٠٠ م",
    phone: "014 678 9012",
  },
  {
    id: 6,
    city: "الخبر",
    region: "المنطقة الشرقية",
    district: "حي الراكة",
    address: "شارع الأمير تركي، الراكة الشمالية",
    hours: "١٢:٠٠ م – ١٢:٠٠ ص",
    phone: "013 789 0123",
  },
];

export const slides = [
  {
    image: "/branches-bg.jpg",
    subtitle: "مطعم البحر الطازج",
    title: "أفضل المأكولات البحرية",
    desc: "استمتع بأشهى أطباق الأسماك والجمبري الطازج المحضر يومياً بأفضل المكونات.",
  },
  {
    image: "/branches-bg.jpg",
    subtitle: "طعم لا يُقاوم",
    title: "أسماك طازجة يومياً",
    desc: "نقدم لك تشكيلة متنوعة من الأسماك الطازجة والمشويات البحرية بأعلى جودة.",
  },
  {
    image: "/branches-bg.jpg",
    subtitle: "نكهة البحر",
    title: "جمبري وكابوريا",
    desc: "تجربة بحرية مميزة مع أطباق الجمبري والكابوريا المطهية على أصولها.",
  },
];
