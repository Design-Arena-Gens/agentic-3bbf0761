"use client";

import { useState } from "react";

const defaultMessage =
  "السلام عليكم ورحمة الله وبركاته، أبعث لك هذه الكلمات لأتمنى لك يوماً تنعم فيه بالسكينة والرضا، وأن تظل روحك نابضة بالأمل والخير أينما كنت.";

export default function ShareCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(defaultMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Failed to copy message", error);
    }
  };

  return (
    <section
      id="share"
      className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-cyan-500/20 to-violet-500/20 px-10 py-16 shadow-lg shadow-emerald-500/20 dark:border-emerald-400/30 dark:from-emerald-500/25 dark:via-cyan-500/30 dark:to-violet-500/25"
    >
      <div className="absolute inset-y-0 right-0 hidden w-1/3 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.12),_rgba(255,255,255,0))] md:block" />
      <div className="relative grid gap-10 md:grid-cols-[2fr_3fr] md:items-center">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-emerald-700 dark:text-emerald-300">
            مشاركة سريعة
          </p>
          <h2 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-50">
            اصنع لحظتك الخاصة من السلام
          </h2>
          <p className="text-base text-zinc-700 dark:text-zinc-200">
            انسخ رسالة الترحيب المصممة أدناه، أرسلها في رسالة نصية، أو شاركها
            على الشبكات الاجتماعية، ودع الآخرين يشعرون بسلامك الداخلي.
          </p>
          <button
            type="button"
            onClick={handleCopy}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-emerald-700 shadow shadow-emerald-500/20 transition hover:bg-emerald-50 dark:bg-zinc-950 dark:text-emerald-200 dark:hover:bg-zinc-900"
          >
            {copied ? "نُسخت الرسالة!" : "انسخ رسالة السلام"}
            <span
              aria-hidden
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ✨
            </span>
          </button>
        </div>
        <div className="rounded-3xl bg-white/80 p-6 text-right shadow-lg shadow-emerald-500/10 backdrop-blur dark:bg-zinc-950/70">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">
            رسالة مقترحة
          </p>
          <p className="mt-4 whitespace-pre-wrap text-lg leading-8 text-zinc-800 dark:text-zinc-100">
            {defaultMessage}
          </p>
        </div>
      </div>
    </section>
  );
}
