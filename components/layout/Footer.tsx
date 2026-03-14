import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { company, cities, socialLinks, contact } from "@/constants/constant";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 lg:grid-cols-3">
        {/* Company */}
        <div>
          <h2 className="text-2xl font-bold text-sky-700">{company.name}</h2>

          <p className="mt-4 text-gray-500 max-w-sm">{company.description}</p>

          {/* Social */}
          <div className="flex gap-4 mt-6">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <Link
                  key={social.name}
                  href={social.href}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-sky-100 transition"
                >
                  <Icon size={20} className="text-gray-700" />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Cities */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <MapPin size={18} />
            المدن
          </h3>

          <ul className="grid grid-cols-2 gap-3 text-gray-600 text-sm">
            {cities.map((city) => (
              <li key={city}>{city}</li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Phone size={18} />
            تواصل معنا
          </h3>

          <p className="text-gray-600">{contact.phone}</p>

          <p className="mt-6 text-sm text-gray-500">
            © {new Date().getFullYear()} {company.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
