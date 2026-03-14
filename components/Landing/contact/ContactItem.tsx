import { contactItems } from "@/constants/constant";

export default function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: (typeof contactItems)[number]) {
  const inner = (
    <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-sky-50 transition group">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 group-hover:bg-sky-500 transition">
        <Icon className="h-5 w-5 text-sky-500 group-hover:text-white transition" />
      </div>

      <div>
        <p className="text-xs text-muted-foreground font-cairo mb-0.5">
          {label}
        </p>
        <p className="text-slate-800 font-semibold font-cairo">{value}</p>
      </div>
    </div>
  );

  if (!href) return inner;

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
    >
      {inner}
    </a>
  );
}