import Link from "next/link";
import { Fish, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div
      dir="rtl"
      className="min-h-screen flex items-center justify-center px-6 
      bg-gradient-to-br from-sky-950 via-sky-900 to-sky-800"
    >
      <div className="flex flex-col items-center text-center gap-8 max-w-md">
        <div className="relative flex items-center justify-center">
          <div className="absolute w-32 h-32 rounded-full bg-sky-500/10 blur-2xl" />

          <div
            className="relative flex items-center justify-center 
          w-20 h-20 rounded-full border border-sky-400/30 bg-sky-500/10 backdrop-blur"
          >
            <Fish className="w-10 h-10 text-sky-300" />
          </div>
        </div>

        <h1
          className="text-7xl font-bold text-transparent bg-gradient-to-r 
        from-sky-200 via-sky-400 to-sky-500 bg-clip-text font-amiri"
        >
          ٤٠٤
        </h1>

        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-white font-amiri">
            الصفحة غير موجودة
          </h2>

          <p className="text-sky-200/80 text-sm leading-relaxed font-cairo">
            يبدو أن هذه الصفحة ضاعت في أعماق البحر. يمكنك العودة إلى الصفحة
            الرئيسية واستكشاف قائمة بحرية.
          </p>
        </div>

        <Button
          asChild
          size="lg"
          className="rounded-full gap-2 bg-sky-500 hover:bg-sky-600 text-white"
        >
          <Link href="/">
            العودة إلى الصفحة الرئيسية
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </Link>
        </Button>

        <span className="text-sky-400/60 text-sm tracking-widest font-amiri">
          بحرية
        </span>
      </div>
    </div>
  );
}
