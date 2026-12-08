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
  ShieldIcon,
  StarIcon,
  TargetIcon,
  WrenchIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { Pole } from "@/lib/questions";
import type { ScaleId } from "@/lib/scoring";

// 문항별 양극 아이콘
const POLE_ICONS: Record<ScaleId, { negative: Icon; positive: Icon }> = {
  q2: { negative: ShieldIcon, positive: FireIcon },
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
  const PoleIcon = icon;
  return (
    <div
      className={`flex-1 rounded-[20px] ${side === "left" ? "bg-[#e8f1ff]" : "bg-[#fff3d1]"} px-2 py-3 text-center`}
    >
      <PoleIcon
        size={38}
        weight="duotone"
        className={`mx-auto ${side === "left" ? "text-[#2a7de1]" : "text-[#f0a400]"}`}
      />
      <p className="mt-1.5 font-display text-[22px] leading-tight font-bold text-[#2c2735]">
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
    <div className="mt-4 flex h-36 gap-2">
      <PoleCard pole={negative} icon={icons.negative} side="left" />
      <PoleCard pole={positive} icon={icons.positive} side="right" />
    </div>
  );
}
