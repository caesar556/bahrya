export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background:
          "linear-gradient(160deg, rgba(2,18,50,1) 0%, rgba(3,50,110,1) 50%, rgba(0,80,160,1) 100%)",
      }}
      dir="rtl"
    >
      <div className="relative flex flex-col items-center gap-8 select-none">
        <div className="relative flex items-center justify-center">
          <span
            className="absolute inline-block rounded-full opacity-20 animate-ping"
            style={{
              width: "120px",
              height: "120px",
              background:
                "radial-gradient(circle, #38bdf8 0%, transparent 70%)",
              animationDuration: "2s",
            }}
          />
          <span
            className="absolute inline-block rounded-full opacity-10 animate-ping"
            style={{
              width: "160px",
              height: "160px",
              background:
                "radial-gradient(circle, #0ea5e9 0%, transparent 70%)",
              animationDuration: "2.5s",
              animationDelay: "0.3s",
            }}
          />

          <div
            className="relative flex items-center justify-center rounded-full"
            style={{
              width: "90px",
              height: "90px",
              background:
                "linear-gradient(135deg, rgba(14,165,233,0.25) 0%, rgba(2,18,50,0.6) 100%)",
              border: "1.5px solid rgba(56,189,248,0.35)",
              boxShadow:
                "0 0 40px rgba(14,165,233,0.18), inset 0 0 20px rgba(14,165,233,0.08)",
            }}
          >
            <svg
              viewBox="0 0 40 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: "42px", height: "30px" }}
            >
              <path
                d="M2 20 C6 12, 12 8, 20 14 C28 20, 34 16, 38 20"
                stroke="#38bdf8"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
                opacity="0.9"
              />
              <path
                d="M2 24 C6 16, 12 12, 20 18 C28 24, 34 20, 38 24"
                stroke="#0ea5e9"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
                opacity="0.6"
              />
              <ellipse
                cx="20"
                cy="10"
                rx="7"
                ry="4.5"
                fill="rgba(56,189,248,0.18)"
                stroke="#38bdf8"
                strokeWidth="1.2"
              />
              <line
                x1="20"
                y1="5"
                x2="20"
                y2="14.5"
                stroke="#38bdf8"
                strokeWidth="1"
                opacity="0.5"
              />
            </svg>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2">
          <h1
            className="font-amiri text-white tracking-wider"
            style={{
              fontFamily: "var(--font-amiri), serif",
              fontSize: "clamp(2.4rem, 6vw, 3.4rem)",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textShadow:
                "0 0 30px rgba(56,189,248,0.45), 0 2px 16px rgba(14,165,233,0.3)",
              lineHeight: 1.15,
            }}
          >
            بحرية
          </h1>
          <p
            className="font-cairo text-sky-300"
            style={{
              fontFamily: "var(--font-cairo), sans-serif",
              fontSize: "clamp(0.75rem, 2vw, 0.875rem)",
              fontWeight: 300,
              letterSpacing: "0.18em",
              opacity: 0.75,
            }}
          >
            أفضل المأكولات البحرية الطازجة
          </p>
        </div>

        <div className="flex flex-col items-center gap-3">
          <div
            className="relative overflow-hidden rounded-full"
            style={{
              width: "180px",
              height: "3px",
              background: "rgba(56,189,248,0.12)",
            }}
          >
            <div
              className="absolute top-0 left-0 h-full rounded-full"
              style={{
                width: "45%",
                background:
                  "linear-gradient(90deg, transparent, #38bdf8, #0ea5e9, transparent)",
                animation: "bahrya-slide 1.6s ease-in-out infinite",
              }}
            />
          </div>

          <div className="flex gap-2 items-center">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="rounded-full"
                style={{
                  width: "5px",
                  height: "5px",
                  background: "#38bdf8",
                  opacity: 0.7,
                  animation: `bahrya-bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bahrya-slide {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(280%); }
        }
        @keyframes bahrya-bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.5; }
          40%            { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
