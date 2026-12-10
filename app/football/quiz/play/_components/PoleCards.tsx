"use client";
import {
  AirplaneTakeoffIcon,
  AnchorIcon,
  CrownIcon,
  FireIcon,
  FlagCheckeredIcon,
  LightningIcon,
  LockIcon,
  MagicWandIcon,
  MicrophoneStageIcon,
  MusicNotesIcon,
  PlantIcon,
  PuzzlePieceIcon,
  WallIcon,
  StarIcon,
  TargetIcon,
  WrenchIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { Pole } from "@/lib/questions";
import type { ScaleId } from "@/lib/scoring";
import Emblem from "./Emblem";

// 문항별 양극 아이콘
const POLE_ICONS: Record<ScaleId, { negative: Icon; positive: Icon }> = {
  q2: { negative: WallIcon, positive: FireIcon },
  q3: { negative: PlantIcon, positive: StarIcon },
  q4: { negative: PuzzlePieceIcon, positive: MicrophoneStageIcon },
  q5: { negative: MusicNotesIcon, positive: FlagCheckeredIcon },
  q6: { negative: LockIcon, positive: LightningIcon },
  q7: { negative: WrenchIcon, positive: TargetIcon },
  q8: { negative: AirplaneTakeoffIcon, positive: AnchorIcon },
  q9: { negative: MagicWandIcon, positive: CrownIcon },
};

interface PoleCardsProps {
  questionId: ScaleId; // 어느 문항인지 — 아이콘을 고른다
  negative: Pole; // 왼쪽 카드
  positive: Pole; // 오른쪽 카드
}

function PoleCard({
  pole,
  icon,
  side,
}: {
  pole: Pole;
  icon: Icon;
  side: "left" | "right";
}) {
  return (
    <div
      className={`relative flex-1 ${side === "left" ? "pr-4 pl-2" : "pr-2 pl-4"} pt-8.5 text-center`}
    >
      <Emblem
        icon={icon}
        color={side === "left" ? "#2a7de1" : "#f0a400"}
        shade={side === "left" ? "#1f5fc4" : "#cf8a00"}
      />
      <p className="font-display text-[22px] leading-tight font-bold text-[#2c2735]">
        {pole.headline}
      </p>
      <p className="mt-1 text-[15px] leading-[1.4] font-semibold text-balance whitespace-pre-line text-[#2c2735]">
        {pole.detail}
      </p>
    </div>
  );
}

export default function PoleCards({
  questionId,
  negative,
  positive,
}: PoleCardsProps) {
  const icons = POLE_ICONS[questionId];
  return (
    <div className="relative mt-10 flex h-31 rounded-[20px] border-[1.5px] border-[#2c2735]/10 bg-linear-[98deg] from-[#e8f1ff] from-50% to-[#fff3d1] to-50% bg-origin-border animate-rise">
      <PoleCard pole={negative} icon={icons.negative} side="left" />
      <PoleCard pole={positive} icon={icons.positive} side="right" />
      <span className="absolute top-12 left-1/2 flex size-6 -translate-1/2 items-center justify-center rounded-full bg-[#2c2735] font-display text-[10px] leading-none font-bold text-white ring-2 ring-white">
        VS
      </span>
    </div>
  );
}
