import { socialLinks } from "@/constants/constant";

export default function SocialButton({
  icon: Icon,
  href,
  name,
}: (typeof socialLinks)[number]) {
  return (
    <a
      href={href}
      aria-label={name}
      className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-200 text-sky-500 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}
