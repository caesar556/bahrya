import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6"
      style={{
        background:
          "linear-gradient(160deg, rgba(2,18,50,1) 0%, rgba(3,50,110,1) 50%, rgba(0,80,160,1) 100%)",
      }}
      dir="rtl"
    >
      <div className="relative flex flex-col items-center gap-10 text-center max-w-lg w-full">
        <div className="relative">
          <span
            className="absolute -inset-6 rounded-full opacity-10 blur-2xl"
            style={{
              background:
                "radial-gradient(circle, #0ea5e9 0%, transparent 70%)",
            }}
          />
          <svg
            viewBox="0 0 80 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: "72px", height: "56px", position: "relative" }}
          >
            <path
              d="M4 38 C10 24, 24 16, 40 28 C56 40, 68 32, 76 38"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M4 46 C10 32, 24 24, 40 36 C56 48, 68 40, 76 46"
              stroke="#0ea5e9"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
            <ellipse
              cx="40"
              cy="18"
              rx="13"
              ry="8"
              fill="rgba(56,189,248,0.14)"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
            <line
              x1="40"
              y1="8"
              x2="40"
              y2="26"
              stroke="#38bdf8"
              strokeWidth="1.2"
              opacity="0.5"
            />
            <circle cx="40" cy="6" r="2" fill="#38bdf8" opacity="0.6" />
          </svg>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span
            className="font-amiri"
            style={{
              fontFamily: "var(--font-amiri), serif",
              fontSize: "clamp(5rem, 18vw, 8rem)",
              fontWeight: 700,
              lineHeight: 1,
              background:
                "linear-gradient(135deg, #f0f9ff 10%, #38bdf8 50%, #0ea5e9 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "none",
              letterSpacing: "-0.02em",
            }}
          >
            ٤٠٤
          </span>
          <div
            className="w-16 mx-auto rounded-full"
            style={{
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, #38bdf8, transparent)",
              opacity: 0.6,
            }}
          />
        </div>

        <div className="flex flex-col items-center gap-3">
          <h2
            className="font-amiri text-white"
            style={{
              fontFamily: "var(--font-amiri), serif",
              fontSize: "clamp(1.4rem, 4vw, 2rem)",
              fontWeight: 700,
              textShadow: "0 2px 16px rgba(14,165,233,0.25)",
              letterSpacing: "0.03em",
            }}
          >
            الصفحة غير موجودة
          </h2>
          <p
            className="font-cairo"
            style={{
              fontFamily: "var(--font-cairo), sans-serif",
              fontSize: "clamp(0.875rem, 2.5vw, 1rem)",
              fontWeight: 400,
              color: "rgba(186,230,253,0.75)",
              lineHeight: 1.7,
              maxWidth: "340px",
            }}
          >
            يبدو أن هذه الصفحة ضاعت في أعماق البحر. دعنا نعيدك إلى الشاطئ.
          </p>
        </div>

        <Link
          href="/"
          className="font-cairo inline-flex items-center gap-2 rounded-full px-8 py-3 text-white transition-all duration-300 hover:scale-105 active:scale-95"
          style={{
            fontFamily: "var(--font-cairo), sans-serif",
            fontSize: "0.95rem",
            fontWeight: 600,
            background:
              "linear-gradient(135deg, rgba(14,165,233,0.85) 0%, rgba(2,100,200,0.85) 100%)",
            border: "1px solid rgba(56,189,248,0.4)",
            boxShadow:
              "0 4px 24px rgba(14,165,233,0.25), inset 0 1px 0 rgba(255,255,255,0.1)",
            letterSpacing: "0.04em",
            textDecoration: "none",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ transform: "scaleX(-1)" }}
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
          العودة إلى بحرية
        </Link>

        <div
          className="font-amiri text-sky-400 opacity-50 select-none"
          style={{
            fontFamily: "var(--font-amiri), serif",
            fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
            fontWeight: 700,
            letterSpacing: "0.12em",
          }}
        >
          بحرية
        </div>
      </div>
    </div>
  );
}
