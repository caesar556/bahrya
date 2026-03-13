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
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={clsx(
          "fixed top-0 w-full z-50 transition-all duration-500",
          isScrolled
            ? "bg-blue/80 backdrop-blur-lg border-b border-slate-200 py-3"
            : "bg-transparent py-6",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <div className="h-10 flex gap-2 items-center">
              <Fish />
              <span className="text-xl font-semibold tracking-tight text-slate-900">
                Bahrya
              </span>
            </div>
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
                        "text-sm tracking-wide transition-colors duration-300 relative",
                        isActive
                          ? "text-slate-900"
                          : "text-slate-600 hover:text-slate-900",
                      )}
                    >
                      {link.label}

                      <span
                        className={clsx(
                          "absolute -bottom-2 left-0 h-[1px]  transition-all duration-300",
                          isActive ? "w-full bg-sky-700" : "w-0 group-hover:w-full",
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
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-md border border-slate-200 bg-white"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 text-slate-800" />
            ) : (
              <Menu className="w-5 h-5 text-slate-800" />
            )}
          </button>
        </div>

        {isMobileMenuOpen && <MobileNav />}
      </header>

      <div className="h-20" />
    </>
  );
}
