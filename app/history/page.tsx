import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function HistoryPage() {
  return (
    <>
      <TopBar />
      <main className="mx-auto min-h-screen w-full max-w-[1200px] bg-[#edf5f2] px-6 py-10 pt-24 md:px-10 md:pt-32">
        <h1 className="text-5xl font-semibold text-[#4e342e]">歴史</h1>

        <section className="relative mt-10 pb-16">
          <div className="relative space-y-7 md:space-y-8">
            <div className="absolute bottom-2 left-1/2 top-2 hidden w-0.5 -translate-x-1/2 border-l-4 border-dotted border-emerald-300 md:block" />
            <TimelineRow year="2016" leftText="協議会から提案を受ける" rightText="「あまはこ」プロダクト発足" />

            <TimelineRow year="2017" rightText="リリースに向けた開発" />

            <TimelineRow year="2018" leftText="「あまはこ」 Android版リリース" />

            <TimelineRow year="2020" leftText="機能の強化" />

            <TimelineRow year="2021" rightText="アプリのバージョンアップ" />

            <TimelineRow year="2023" leftText="ウェブアプリ製作に移行" />

            <TimelineRow year="2026" />
          </div>

          <div className="relative z-30 mt-8 flex justify-center">
            <div className="relative z-30 rounded-[2.75rem] bg-emerald-600 px-12 py-7 text-center text-4xl font-semibold tracking-wide text-white shadow-[0_14px_30px_rgba(16,185,129,0.35)] md:px-16 md:py-8 md:text-5xl">
              ウェブアプリ製作に着手
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/"
              className="rounded-full bg-emerald-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-emerald-700"
            >
              トップへ戻る
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

type TimelineRowProps = {
  year: string;
  leftText?: string;
  rightText?: string;
};

function TimelineRow({
  year,
  leftText,
  rightText,
}: TimelineRowProps) {
  return (
    <div className="relative z-10 grid items-center gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-6">
      <div className="md:justify-self-end">
        {leftText ? <SpeechBubble align="right">{leftText}</SpeechBubble> : null}
      </div>

      <div className="justify-self-start md:justify-self-center">
        <span className="relative z-20 inline-block rounded-full bg-emerald-600 px-3 py-1 text-xl font-semibold text-white shadow">
          {year}
        </span>
      </div>

      <div className="md:justify-self-start">
        {rightText ? <SpeechBubble align="left">{rightText}</SpeechBubble> : null}
      </div>
    </div>
  );
}

function SpeechBubble({ children, align }: { children: string; align: "left" | "right" }) {
  const tailPosition = align === "left" ? "left-[-8px]" : "right-[-8px]";
  return (
    <div className="relative mb-3 inline-block max-w-[360px] rounded-[2rem] bg-emerald-300 px-8 py-6 text-3xl font-medium text-[#4e342e]">
      <span className={`absolute top-1/2 h-4 w-4 -translate-y-1/2 rotate-45 bg-emerald-300 ${tailPosition}`} />
      {children}
    </div>
  );
}

