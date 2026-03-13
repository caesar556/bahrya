"use client";

import { Fish, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { navLinks } from "@/constants/constant";
import { useEffect, useState } from "react";
import MobileNav from "./MobileNav";

export default function NavBar() {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={clsx(
        "fixed top-0 w-full z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-sky-100 shadow-sm py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div
            className={clsx(
              "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300",
              isScrolled
                ? "bg-sky-500 text-white"
                : "bg-white/20 backdrop-blur-sm text-white border border-white/30"
            )}
          >
            <Fish className="w-4 h-4" />
          </div>
          <span
            className={clsx(
              "text-xl font-bold tracking-wide font-amiri transition-colors duration-300",
              isScrolled ? "text-sky-700" : "text-white"
            )}
          >
            بحرية
          </span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={clsx(
                      "text-sm font-medium tracking-wide transition-all duration-300 relative group",
                      isScrolled
                        ? isActive
                          ? "text-sky-600"
                          : "text-slate-600 hover:text-sky-600"
                        : isActive
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                    )}
                  >
                    {link.label}
                    <span
                      className={clsx(
                        "absolute -bottom-1 right-0 h-[2px] rounded-full transition-all duration-300",
                        isScrolled ? "bg-sky-500" : "bg-white",
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={clsx(
            "md:hidden w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300",
            isScrolled
              ? "border border-sky-200 bg-white text-slate-700"
              : "border border-white/30 bg-white/10 backdrop-blur-sm text-white"
          )}
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && <MobileNav />}
    </header>
  );
}
