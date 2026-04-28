import Link from "next/link";
import TopBar from "@/components/TopBar";

const members = [
  {
    name: "メンバー01",
    grade: "1年",
    course: "情報デザインコース",
    favorite: "ショートケーキ",
    message: "函館の魅力が伝わる、見やすいサイトを目指します。",
  },
  {
    name: "メンバー02",
    grade: "1年",
    course: "情報デザインコース",
    favorite: "チーズケーキ",
    message: "写真と文章のバランスを工夫して、楽しいページにします。",
  },
  {
    name: "メンバー03",
    grade: "2年",
    course: "Webクリエイトコース",
    favorite: "プリン",
    message: "だれでも使いやすい導線設計を意識して制作します。",
  },
  {
    name: "メンバー04",
    grade: "2年",
    course: "Webクリエイトコース",
    favorite: "マカロン",
    message: "スイーツの魅力が伝わる配色とレイアウトに挑戦します。",
  },
  {
    name: "メンバー05",
    grade: "3年",
    course: "ICTビジネスコース",
    favorite: "シュークリーム",
    message: "地域の人に愛されるサイトになるよう丁寧に作ります。",
  },
  {
    name: "メンバー06",
    grade: "3年",
    course: "ICTビジネスコース",
    favorite: "モンブラン",
    message: "更新しやすく、長く使えるページ構成を意識します。",
  },
  {
    name: "メンバー07",
    grade: "2年",
    course: "情報デザインコース",
    favorite: "クレープ",
    message: "見ていてワクワクするコンテンツを増やしていきます。",
  },
  {
    name: "メンバー08",
    grade: "1年",
    course: "Webクリエイトコース",
    favorite: "ティラミス",
    message: "スマホでも見やすいデザインを意識して改善します。",
  },
  {
    name: "メンバー09",
    grade: "2年",
    course: "ICTビジネスコース",
    favorite: "パンケーキ",
    message: "地域の情報をわかりやすく整理して発信していきます。",
  },
  {
    name: "メンバー10",
    grade: "3年",
    course: "情報デザインコース",
    favorite: "ガトーショコラ",
    message: "最後まで協力しながら、より良いサイトを作り上げます。",
  },
];

export default function MembersPage() {
  return (
    <>
      <TopBar />
      <main className="mx-auto min-h-screen w-full max-w-[1200px] px-6 py-12 pt-24 md:px-10 md:pt-32">
        <h1 className="text-4xl font-bold text-[#4e342e] md:text-5xl">メンバー紹介</h1>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {members.map((member) => (
            <article key={member.name} className="rounded-3xl bg-emerald-50 p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-emerald-200 text-sm font-semibold text-[#4e342e]">
                  ICON
                </div>
                <div className="min-w-0">
                  <h2 className="text-2xl font-semibold text-[#4e342e]">{member.name}</h2>
                  <p className="mt-1 text-base font-medium text-[#6b4f3a]">
                    {member.grade} / {member.course}
                  </p>
                  <p className="mt-2 text-base text-[#5d4037]">
                    <span className="font-semibold text-[#4e342e]">好きなスイーツ：</span>
                    {member.favorite}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-base leading-7 text-[#5d4037]">{member.message}</p>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="inline-block rounded-full bg-emerald-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-emerald-700"
          >
            トップに戻る
          </Link>
        </div>
      </main>
    </>
  );
}
