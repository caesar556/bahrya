interface MenuHeaderProps {
  badgeRef: React.RefObject<HTMLSpanElement | null>;
  titleRef: React.RefObject<HTMLHeadingElement | null>;
  subtitleRef: React.RefObject<HTMLParagraphElement | null>;
}

export default function MenuHeader({
  badgeRef,
  titleRef,
  subtitleRef,
}: MenuHeaderProps) {
  return (
    <div className="text-center mb-20">
      <span
        ref={badgeRef}
        className="inline-block text-sky-400 font-cairo font-medium text-sm tracking-widest uppercase mb-6 opacity-0"
      >
        ✦ اكتشف قائمتنا ✦
      </span>

      <h2
        ref={titleRef}
        className="font-amiri text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-6 opacity-0"
      >
        عالم المأكولات البحرية
        <br />
        <span className="text-sky-400">في كل طبق</span>
      </h2>

      <p
        ref={subtitleRef}
        className="font-cairo text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed opacity-0"
      >
        من أعماق البحر إلى مائدتكم — قائمة متنوعة تجمع أرقى المأكولات البحرية
        المختارة بعناية، محضرة بفن الطهي الأصيل.
      </p>
    </div>
  );
}
