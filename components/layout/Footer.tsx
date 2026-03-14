import Link from "next/link";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import {
  company,
  socialLinks,
  contact,
  navLinks,
  contactItems,
} from "@/constants/constant";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer dir="rtl" className="relative overflow-hidden bg-slate-900">
      {/* top gradient accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-500/60 to-transparent" />

      {/* subtle background glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-sky-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-4">

          {/* ── Brand ── */}
          <div className="lg:col-span-1">
            <h2 className="font-amiri text-2xl font-bold text-white mb-1">
              {company.name}
            </h2>
            <div className="h-0.5 w-10 bg-gradient-to-l from-sky-400 to-sky-600 rounded-full mb-4" />
            <p className="font-cairo text-sm text-slate-400 leading-relaxed max-w-xs">
              {company.description}
            </p>

            {/* Social icons */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="group flex items-center justify-center w-9 h-9 rounded-xl border border-slate-700 bg-slate-800 hover:border-sky-500/60 hover:bg-sky-500/10 transition-all duration-300"
                  >
                    <Icon
                      size={16}
                      className="text-slate-400 group-hover:text-sky-400 transition-colors duration-300"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ── Quick links ── */}
          <div>
            <h3 className="font-cairo font-semibold text-white text-sm tracking-widest uppercase mb-5">
              روابط سريعة
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="font-cairo text-sm text-slate-400 hover:text-sky-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="block w-1 h-1 rounded-full bg-sky-500/40 group-hover:bg-sky-400 transition-colors duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h3 className="font-cairo font-semibold text-white text-sm tracking-widest uppercase mb-5">
              تواصل معنا
            </h3>
            <ul className="space-y-4">
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-3 group">
                    <div className="mt-0.5 flex items-center justify-center w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex-shrink-0 group-hover:bg-sky-500/20 transition-colors duration-200">
                      <Icon size={13} className="text-sky-400" />
                    </div>
                    <div>
                      <p className="font-cairo text-xs text-slate-500 mb-0.5">
                        {item.label}
                      </p>
                      <p className="font-cairo text-sm text-slate-300 group-hover:text-sky-300 transition-colors duration-200">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );

                return (
                  <li key={i}>
                    {item.href ? (
                      <Link href={item.href}>{content}</Link>
                    ) : (
                      content
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ── Tagline card ── */}
          <div className="flex flex-col gap-4">
            <h3 className="font-cairo font-semibold text-white text-sm tracking-widest uppercase mb-1">
              تجربتنا
            </h3>
            <div className="rounded-2xl border border-slate-700/60 bg-slate-800/50 backdrop-blur-sm p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-sky-400" />
                </div>
                <div>
                  <p className="font-amiri text-2xl font-bold text-sky-400 leading-none">
                    +18
                  </p>
                  <p className="font-cairo text-xs text-slate-400 mt-0.5">
                    فرع في المملكة
                  </p>
                </div>
              </div>

              <div className="h-px bg-slate-700/60" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center flex-shrink-0">
                  <Phone size={16} className="text-sky-400" />
                </div>
                <div>
                  <p className="font-amiri text-2xl font-bold text-sky-400 leading-none">
                    +45
                  </p>
                  <p className="font-cairo text-xs text-slate-400 mt-0.5">
                    عاماً من الخبرة
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Divider ── */}
        <div className="mt-14 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        {/* ── Bottom bar ── */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-cairo text-xs text-slate-500">
            © {year} {company.name}. جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
            <p className="font-cairo text-xs text-slate-500">
              مأكولات بحرية طازجة يومياً
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
