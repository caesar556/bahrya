import type { Metadata } from "next";
import { Cairo, Amiri } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/layout/NavBar";
import Footer from "@/components/layout/Footer";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Bahrya",
  description: "أفضل المأكولات البحرية الطازجة",
  icons: {
    icon: "/logo-white.svg"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar">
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
