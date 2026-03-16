"use client";

import { navLinks } from "@/constants/constant";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function MobileNav() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.from(containerRef.current, {
      opacity: 0,
      y: -16,
      duration: 0.35,
      ease: "power3.out",
    });

    const validItems = itemsRef.current.filter(Boolean);
    if (validItems.length) {
      gsap.from(validItems, {
        opacity: 0,
        x: 20,
        duration: 0.3,
        stagger: 0.06,
        ease: "power2.out",
        delay: 0.1,
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="md:hidden mx-4 mt-2 rounded-2xl overflow-hidden bg-sky-800 border border-white/10 shadow-2xl z-50"
    >
      <div className="h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

      <ul className="flex flex-col py-2 px-2">
        {navLinks.map((link, index) => (
          <li key={link.id} ref={(el) => { itemsRef.current[index] = el; }}>
            <Link
              href={link.href}
              className="group flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-200 hover:text-white hover:bg-white/5 transition-all duration-200 text-[15px] font-medium"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-br from-sky-400 to-indigo-400 opacity-60 group-hover:opacity-100 transition-opacity shrink-0" />
              {link.label}
            </Link>

            {index < navLinks.length - 1 && (
              <div className="h-px bg-white/5 mx-4" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
