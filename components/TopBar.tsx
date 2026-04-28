"use client";

import Link from "next/link";
import { useState } from "react";

export default function TopBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50 h-20 bg-[#4e342e]/75 backdrop-blur-sm md:h-24">
        <div className="mx-auto flex h-full w-full max-w-[1400px] items-center justify-between px-5 md:px-8">
          <div className="text-white">
            <p className="text-2xl font-semibold tracking-wide md:text-3xl">
              はこだてSweets
            </p>
            <p className="mt-1 text-xs text-white/90 md:text-sm">
              ロゴ・タイトルをここに配置
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="メニュー"
              onClick={() => setIsMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-xl font-bold tracking-widest text-[#4e342e] md:h-12 md:w-12"
            >
              ...
            </button>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/85 text-[10px] font-semibold text-[#4e342e] md:h-14 md:w-14">
              LOGO
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="fixed inset-0 z-[60]">
          <button
            type="button"
            aria-label="メニューを閉じる"
            onClick={() => setIsMenuOpen(false)}
            className="absolute inset-0 bg-black/35"
          />

          <aside className="absolute right-0 top-0 h-full w-[320px] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-[#4e342e]">メニュー</h2>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-semibold text-[#4e342e]"
              >
                閉じる
              </button>
            </div>

            <nav className="mt-8 space-y-4">
              <Link
                href="/history"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-xl bg-emerald-100 px-5 py-4 text-lg font-semibold text-[#4e342e] transition hover:bg-emerald-200"
              >
                歴史
              </Link>
              <Link
                href="/members"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-xl bg-emerald-100 px-5 py-4 text-lg font-semibold text-[#4e342e] transition hover:bg-emerald-200"
              >
                メンバー紹介
              </Link>
              <Link
                href="/amahako"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-xl bg-emerald-100 px-5 py-4 text-lg font-semibold text-[#4e342e] transition hover:bg-emerald-200"
              >
                あまはこについて
              </Link>
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-xl bg-emerald-100 px-5 py-4 text-lg font-semibold text-[#4e342e] transition hover:bg-emerald-200"
              >
                トップ
              </Link>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}
