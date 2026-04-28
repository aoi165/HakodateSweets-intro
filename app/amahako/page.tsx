import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function AmahakoPage() {
  return (
    <>
      <TopBar />
      <main className="mx-auto min-h-screen w-full max-w-[1200px] bg-[#edf5f2] px-6 py-10 pt-24 md:px-10 md:pt-32">
        <h1 className="text-4xl font-semibold text-[#4e342e] md:text-5xl">
          あまはこについて
        </h1>

        <div className="mt-8 space-y-6 rounded-3xl bg-white p-6 text-xl leading-[1.85] text-[#5d4037] shadow-sm md:p-10 md:text-2xl">
          <p>
            「あまはこ」は、函館のスイーツやお店の情報を手軽に楽しめるモバイルアプリです。
            はこだてSweetsプロジェクトの一環として開発・運用されています。
          </p>
          <p>
            歴史ある函館スイーツの魅力を、日常の中で伝えていくことを目指しています。
            ここでは、アプリの概要や特徴などを順次掲載していく予定です。
          </p>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="inline-block rounded-full bg-emerald-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-emerald-700"
          >
            トップへ戻る
          </Link>
        </div>
      </main>
    </>
  );
}
