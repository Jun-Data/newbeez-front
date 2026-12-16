"use client";

import { useState } from "react";
import Image from "next/image";
import q1Scene from "@/public/scenes/q1.webp";
import q2Scene from "@/public/scenes/q2.webp";
import q3Scene from "@/public/scenes/q3.webp";
import q4Scene from "@/public/scenes/q4.webp";
import q5Scene from "@/public/scenes/q5.webp";
import q6Scene from "@/public/scenes/q6.webp";
import q7Scene from "@/public/scenes/q7.webp";
import q8Scene from "@/public/scenes/q8.webp";
import q9Scene from "@/public/scenes/q9.webp";
import { ArrowLeftIcon } from "@phosphor-icons/react";
import { QUESTIONS } from "@/lib/questions";
import PoleCards from "./_components/PoleCards";
import { encodeAnswerCode } from "@/lib/answer-code";
import { matchTeam } from "@/lib/scoring";
import type { ScaleId } from "@/lib/scoring";
import type { ChoiceIndex, LeagueFilter } from "@/lib/types";
import { toMatchInput } from "./_answers";
import QuizProgress from "./_components/QuizProgress";
import CardChoices from "./_components/CardChoices";
import ScaleButtons from "./_components/ScaleButtons";
import ParticipantRecorder from "./_components/ParticipantRecorder";

const SCENES = [
  q1Scene,
  q2Scene,
  q3Scene,
  q4Scene,
  q5Scene,
  q6Scene,
  q7Scene,
  q8Scene,
  q9Scene,
];

export default function QuizPlay() {
  // index: 문항 위치(0~8 문항 · 9 완료) · locked: 답을 누른 뒤 0.2초 잠금
  // league: Q1 답 · choices: Q2~Q9 답
  const [index, setIndex] = useState(0);
  const [locked, setLocked] = useState(false);
  const [league, setLeague] = useState<LeagueFilter | null>(null);
  const [choices, setChoices] = useState<Partial<Record<ScaleId, ChoiceIndex>>>(
    {},
  );
  const setChoice = (id: ScaleId, choice: ChoiceIndex) =>
    setChoices({ ...choices, [id]: choice });
  const goBack = () => setIndex(Math.max(index - 1, 0));
  const goNext = () => setIndex(Math.min(index + 1, QUESTIONS.length));
  // 고른 표시를 보여 주고 연타를 막으려고 0.2초 뒤에 넘긴다
  const goNextSoon = () => {
    setLocked(true);
    setTimeout(() => {
      setLocked(false);
      goNext();
    }, 200);
  };
  const reset = () => {
    setIndex(0);
    setLeague(null);
    setChoices({});
  };

  // 완료 (index 9) — ⚠️ 임시 확인용 화면. S8 에서 "찾는 중" 화면 + 결과 페이지 이동으로 바꾼다
  if (index >= QUESTIONS.length) {
    const input = toMatchInput({ league, choices });

    // 답이 덜 찬 경우 — 정상 흐름에서는 오지 않는다(방어)
    if (input === null) {
      return (
        <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-4 px-4 py-8">
          <h1 className="text-xl font-bold">답이 덜 채워졌어요</h1>
          <button
            type="button"
            onClick={reset}
            className="rounded-xl border border-gray-300 p-4"
          >
            처음부터
          </button>
        </main>
      );
    }

    const { winner, userAxes } = matchTeam(input);
    const code = encodeAnswerCode(input);

    return (
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col gap-4 px-4 py-8">
        <ParticipantRecorder resultSlug={winner.slug} answerCode={code} />
        <h1 className="text-xl font-bold">테스트 완료</h1>

        <dl className="flex flex-col gap-1 text-sm">
          <dt className="text-gray-500">닮은 팀</dt>
          <dd className="mb-2 text-lg font-bold">{winner.name}</dd>

          <dt className="text-gray-500">답코드 ({code.length}자리)</dt>
          <dd className="mb-2 font-mono">{code}</dd>

          <dt className="text-gray-500">4축 점수</dt>
          <dd className="mb-2 font-mono text-xs">{JSON.stringify(userAxes)}</dd>

          <dt className="text-gray-500">S8 에서 이동할 주소</dt>
          <dd className="font-mono text-xs break-all">
            /football/result/{winner.slug}?a={code}
          </dd>
        </dl>

        <button
          type="button"
          onClick={reset}
          className="rounded-xl border border-gray-300 p-4"
        >
          다시하기
        </button>
      </main>
    );
  }

  // 문항 진행 (index 0~8) — 위 if 에 걸리지 않았을 때만 여기로 내려온다
  const question = QUESTIONS[index];
  const [scene, ask] = question.prompt.split("\n");
  const sceneImage = SCENES[index];

  return (
    <main
      className={`relative isolate mx-auto flex w-full max-w-lg flex-1 flex-col bg-linear-to-b from-[#b3e6ff] to-[#e6f7ff] px-4 py-3 ${locked ? "pointer-events-none" : ""}`}
    >
      <QuizProgress
        done={locked ? index + 1 : index}
        total={QUESTIONS.length}
      />
      <div className="mt-5 rounded-[28px] bg-white px-3 pt-4 pb-5 shadow-[0_8px_24px_rgba(44,39,53,0.1)]">
        <div
          key={question.id}
          className="flex h-27 flex-col items-center justify-center gap-1.5 text-center animate-rise"
        >
          <p className="bg-[linear-gradient(transparent_54%,#d6e98a_54%,#d6e98a_92%,transparent_92%)] px-1 text-[18px] font-bold text-[#2c2735]">
            {scene}
          </p>
          <h1 className="text-3xl font-extrabold text-balance">{ask}</h1>
        </div>
        {question.kind === "league" ? (
          <CardChoices
            options={question.options}
            selected={league}
            onSelect={(value) => {
              setLeague(value);
              goNextSoon();
            }}
          />
        ) : (
          <>
            <PoleCards
              key={question.id}
              questionId={question.id}
              negative={question.negative}
              positive={question.positive}
            />
            <ScaleButtons
              selected={choices[question.id]}
              onSelect={(choice) => {
                setChoice(question.id, choice);
                goNextSoon();
              }}
            />
          </>
        )}
      </div>
      {index > 0 && (
        <button
          type="button"
          onClick={goBack}
          className="mt-1 flex h-6 items-center gap-1 self-start rounded-full border-[1.5px] border-[#dedce4] bg-white pr-2.5 pl-2 text-[13px] font-semibold shadow-[0_3px_10px_rgba(44,39,53,0.1)]"
        >
          <ArrowLeftIcon size={13} weight="bold" />
          이전
        </button>
      )}
      {sceneImage && (
        <Image
          src={sceneImage}
          alt=""
          unoptimized
          loading="eager"
          className="pointer-events-none absolute bottom-0 left-0 -z-10 h-auto w-full mask-t-from-75%"
        />
      )}
    </main>
  );
}
