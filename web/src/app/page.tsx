import ShareCard from "@/components/share-card";

const phrases = [
  {
    heading: "معنى السلام عليكم",
    body: "تحية عربية تعبّر عن السلام، وتمنح من يسمعها شعوراً بالطمأنينة والاحترام المتبادل.",
    tone: "bg-emerald-500/10 border-emerald-500/40",
  },
  {
    heading: "ترجمة عالمية",
    body: "Peace be upon you — a timeless wish that connects cultures and يعبّر عن المحبة بين الناس أينما كانوا.",
    tone: "bg-cyan-500/10 border-cyan-500/40",
  },
  {
    heading: "أضِفها إلى يومك",
    body: "ابدأ محادثة بها، أرسلها في رسالة، أو شاركها كبطاقة إلكترونية مع من تحب لتشيع أجواء السلام.",
    tone: "bg-violet-500/10 border-violet-500/40",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100/60 font-sans antialiased text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-br from-emerald-400/40 via-cyan-400/30 to-violet-400/30 blur-3xl dark:from-emerald-500/40 dark:via-cyan-500/30 dark:to-violet-500/30" />

      <header className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-20 text-center sm:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.4em] text-emerald-600 dark:text-emerald-400">
          تحية سلام
        </p>
        <h1 className="text-4xl font-semibold leading-tight [text-wrap:balance] text-zinc-900 dark:text-zinc-50 sm:text-6xl">
          السلام عليكم
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-200">
          جملة بسيطة تحمل معها رسالة من السكينة والاطمئنان. اختر لغة قلبك وشارك
          السلام مع من تحب في أي وقت وأي مكان.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#share"
            className="group flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-500/40 transition hover:bg-emerald-600"
          >
            شارك التحية الآن
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
              ⟶
            </span>
          </a>
          <a
            href="#learn"
            className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition hover:border-zinc-200 hover:bg-white dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            اكتشف القصص وراء التحية
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-20 px-6 pb-24">
        <section
          id="learn"
          className="grid gap-8 rounded-3xl border border-zinc-200/70 bg-white/80 p-10 shadow-lg shadow-zinc-900/5 backdrop-blur transition hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900/80 dark:shadow-black/30"
        >
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            حكايات من لغة السلام
          </h2>
          <p className="text-lg text-zinc-600 dark:text-zinc-300">
            عبر قرون من التاريخ، كانت التحية وسيلة لفتح الأبواب وبناء الثقة.
            استخدمها المتصوفة في حلقاتهم، والتجار في أسواقهم، وأهل الحي حين
            يلتقون على العتبات. في كل مرة تُقال، تُزرع بذرة جديدة للطمأنينة.
          </p>
          <dl className="grid gap-6 md:grid-cols-3">
            {phrases.map((phrase) => (
              <div
                key={phrase.heading}
                className={`rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg ${phrase.tone}`}
              >
                <dt className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  {phrase.heading}
                </dt>
                <dd className="mt-3 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
                  {phrase.body}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <ShareCard />
      </main>
    </div>
  );
}
