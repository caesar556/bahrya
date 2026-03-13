import { navLinks } from "@/constants/constant";
import Link from "next/link";

export default function MobileNav() {
  return (
    <div className="md:hidden mx-4 mt-2 rounded-2xl overflow-hidden bg-sky-800 border border-white/10 shadow-2xl z-50">
      <div className="h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

      <ul className="flex flex-col py-2 px-2">
        {navLinks.map((link, index) => (
          <li key={link.id}>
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
