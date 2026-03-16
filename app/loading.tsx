import { Fish } from "lucide-react";

export default function Loading() {
  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center 
      bg-gradient-to-br from-sky-950 via-sky-900 to-sky-800"
    >
      <div className="flex flex-col items-center gap-8 text-center select-none">
        {/* Animated Ring */}
        <div className="relative flex items-center justify-center">
          <span className="absolute w-28 h-28 rounded-full border border-sky-400/20 animate-spin" />

          <span className="absolute w-40 h-40 rounded-full border border-sky-400/10 animate-[spin_8s_linear_infinite_reverse]" />

          {/* Center Icon */}
          <div
            className="flex items-center justify-center w-20 h-20 rounded-full 
          bg-sky-500/10 backdrop-blur border border-sky-400/30 shadow-lg shadow-sky-500/10"
          >
            <Fish className="w-10 h-10 text-sky-300 animate-pulse" />
          </div>
        </div>

        {/* Brand */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white font-amiri tracking-wide">
            مرحبًا بك في بحرية
          </h1>

          <p className="text-sky-200/80 text-sm tracking-wider font-cairo">
            تجربة المأكولات البحرية الطازجة
          </p>
        </div>

        {/* Progress shimmer */}
        <div className="relative w-56 h-[3px] overflow-hidden rounded-full bg-sky-400/10">
          <div
            className="absolute inset-0 w-1/3 bg-gradient-to-r 
          from-transparent via-sky-400 to-transparent animate-[loading_1.4s_linear_infinite]"
          />
        </div>
      </div>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-120%) }
          100% { transform: translateX(320%) }
        }
      `}</style>
    </div>
  );
}
