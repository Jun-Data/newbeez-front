import { notFound } from "next/navigation";
import { CLUBS } from "@/lib/clubs";

type Props = {
  params: Promise<{ slug: string }>;
};

// 15팀 밖의 slug 는 404
export const dynamicParams = false;

// 빌드 때 미리 만들 주소 15개
export function generateStaticParams() {
  return CLUBS.map((club) => ({ slug: club.slug }));
}

export default async function ResultPage({ params }: Props) {
  const { slug } = await params;
  const team = CLUBS.find((club) => club.slug === slug);
  if (!team) notFound();

  return (
    <main className="flex flex-1 flex-col bg-linear-to-b from-[#b3e6ff] to-[#e6f7ff] px-4 py-5">
      <div className="rounded-[28px] bg-white px-5 py-8 shadow-[0_8px_24px_rgba(44,39,53,0.1)]">
        <h1 className="text-center">
          <span className="block text-lg font-bold">당신의 팀은</span>
          <span className="mt-2 block text-4xl font-extrabold text-balance">
            {team.name}
          </span>
        </h1>
      </div>
      <p className="mt-6 text-center text-xs text-[#6b6575]">
        Newbeez는 구단과 무관한 독립 서비스입니다.
      </p>
    </main>
  );
}
