import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-2xl font-bold">페이지를 찾을 수 없어요</h1>
      <p className="text-[#6b6575]">주소가 바뀌었거나 없는 페이지예요.</p>
      <Link
        href="/football/quiz"
        className="mt-2 flex h-14 items-center justify-center rounded-full bg-[#2c2735] px-8 text-lg font-bold text-white"
      >
        퀴즈 홈으로 돌아가기
      </Link>
    </main>
  );
}
