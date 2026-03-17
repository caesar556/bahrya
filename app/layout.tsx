import type { Metadata, Viewport } from "next";
import { Cairo, Amiri } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bahrya.com"),
  title: {
    default: "بحرية | أفضل مطاعم المأكولات البحرية في المملكة العربية السعودية",
    template: "%s | بحرية",
  },
  description:
    "بحرية — سلسلة مطاعم مأكولات بحرية راقية بخبرة تتجاوز 45 عاماً. أكثر من 18 فرعاً في الرياض وجدة والمدينة المنورة وأنحاء المملكة العربية السعودية. أسماك طازجة يومياً، طهاة محترفون، نكهات أصيلة.",
  keywords: [
    "مطعم بحري",
    "مأكولات بحرية",
    "مطعم أسماك",
    "بحرية",
    "مطعم الرياض",
    "مطعم جدة",
    "أسماك طازجة",
    "لوبستر",
    "جمبري",
    "هامور",
    "سلمون",
    "مطاعم المملكة العربية السعودية",
    "seafood restaurant Saudi Arabia",
    "Bahrya restaurant",
    "fresh seafood",
  ],
  authors: [{ name: "بحرية للمأكولات البحرية" }],
  creator: "بحرية للمأكولات البحرية",
  publisher: "بحرية للمأكولات البحرية",
  category: "restaurant",
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: "en_US",
    url: "https://bahrya.com",
    siteName: "بحرية",
    title: "بحرية | أفضل مطاعم المأكولات البحرية في المملكة العربية السعودية",
    description:
      "سلسلة مطاعم مأكولات بحرية راقية بخبرة تتجاوز 45 عاماً. أكثر من 18 فرعاً في أنحاء المملكة. أسماك طازجة يومياً وطهاة محترفون.",
    images: [
      {
        url: "/hero-bg.jpg",
        width: 1200,
        height: 630,
        alt: "بحرية مطعم مأكولات بحرية",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "بحرية | أفضل مطاعم المأكولات البحرية",
    description:
      "سلسلة مطاعم مأكولات بحرية راقية بخبرة تتجاوز 45 عاماً. أسماك طازجة يومياً في 18+ فرعاً بالمملكة.",
    images: ["/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/logo-white.svg", type: "image/svg+xml" },
    ],
    shortcut: "/logo-white.svg",
    apple: "/logo-white.svg",
  },
  alternates: {
    canonical: "https://bahrya.com",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0ea5e9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          rel="preload"
          href="/hero-bg.jpg"
          as="image"
          type="image/jpeg"
        />
      </head>
      <body
        dir="rtl"
        className={`${cairo.variable} ${amiri.variable} antialiased font-cairo`}
      >
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
