import Image from "next/image";
import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function Home() {
  return (
    <>
      <TopBar />

      <main className="mx-auto w-full max-w-[1400px] bg-white px-3 pt-24 md:px-6 md:pt-32">
      {/* Hero */}
      <section className="relative mx-auto h-[560px] w-full max-w-[1200px] overflow-hidden rounded-2xl md:h-[calc(100vh-10rem)]">
        <Image
          src="/hero.png"
          alt="はこだてSweets"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-zinc-900/25" />

        <div className="absolute inset-x-0 bottom-10 flex justify-center px-8">
          <p className="text-center text-3xl font-semibold tracking-wide text-white drop-shadow md:text-4xl">
            はこだてから、おいしさを。
          </p>
        </div>
      </section>

      {/* About */}
      <section className="px-8 py-10">
        <div className="mt-8 grid items-start gap-8 md:grid-cols-[2fr_3fr]">
          <div className="relative h-[300px] w-full overflow-hidden rounded-2xl md:h-[360px]">
            <Image
              src="/intro.png"
              alt="はこだてSweetsの紹介画像"
              fill
              className="object-cover"
            />
          </div>

          <div className="rounded-2xl bg-emerald-50/70 p-6 md:p-8">
            <h2 className="mb-6 text-3xl font-semibold text-[#4e342e]">
              はこだてSweetsについて
            </h2>
            <div className="space-y-8 text-2xl leading-[1.9] text-[#5d4037]">
            <p>
              私たちはこだてSweetsは、歴史ある函館スイーツの消費・販路拡大を目指し、
              函館スイーツ推進協議会・函館経済支部と連携して活動しているプロジェクトです。
            </p>
            <p>また、地域の魅力を発信しながら、新しいおいしさの形を提案しています。</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <button
            type="button"
            className="flex min-h-[190px] items-center justify-center rounded-3xl bg-emerald-600 px-8 py-8 text-center text-2xl font-semibold leading-relaxed text-white shadow-md transition hover:bg-emerald-700"
          >
            函館スイーツ推進協議会について
          </button>
          <Link
            href="/amahako"
            className="flex min-h-[190px] items-center justify-center rounded-3xl bg-emerald-500 px-8 py-8 text-center text-2xl font-semibold leading-relaxed text-white shadow-md transition hover:bg-emerald-600"
          >
            あまはこについて
          </Link>
        </div>

      </section>
      </main>
    </>
  );
}