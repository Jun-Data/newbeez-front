"use client";
import { ChatsCircleIcon, FeatherIcon, type Icon } from "@phosphor-icons/react";
import type { LeagueOption } from "@/lib/questions";
import type { LeagueFilter } from "@/lib/types";
import Emblem from "./Emblem";

// 선택지별 아이콘과 색
const LEAGUE_LOOK: Record<
  LeagueFilter,
  {
    emblem?: { icon: Icon; color: string; shade: string };
    tint: string;
    picked: string;
  }
> = {
  EPL: {
    emblem: { icon: ChatsCircleIcon, color: "#ff6a13", shade: "#d9540a" },
    tint: "bg-[#fff0e6]",
    picked: "border-[#ff6a13] inset-ring-[1.5px] inset-ring-[#ff6a13]",
  },
  ETC: {
    emblem: { icon: FeatherIcon, color: "#6f8fbf", shade: "#56749f" },
    tint: "bg-[#edf2fa]",
    picked: "border-[#6f8fbf] inset-ring-[1.5px] inset-ring-[#6f8fbf]",
  },
  ALL: {
    tint: "bg-[#f0f7d6]",
    picked: "border-[#86b300] inset-ring-[1.5px] inset-ring-[#86b300]",
  },
};

interface CardChoicesProps {
  options: readonly LeagueOption[];
  selected: LeagueFilter | null;
  onSelect: (value: LeagueFilter) => void;
}

export default function CardChoices({
  options,
  selected,
  onSelect,
}: CardChoicesProps) {
  return (
    <div className="mt-10 grid grid-cols-2 gap-x-2 gap-y-4 animate-rise">
      {options.map((option) => {
        const look = LEAGUE_LOOK[option.value];
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            className={`relative flex flex-col items-center ${option.value === "ALL" ? "col-span-2 h-17 justify-center" : "h-31 pt-8.5"} rounded-[20px] border-[1.5px] px-1 text-center shadow-[0_3px_10px_rgba(44,39,53,0.1)] ${look.tint} ${
              selected === option.value ? look.picked : "border-[#2c2735]/10"
            } ${selected === option.value ? "animate-pop [--pop:1.035]" : ""}`}
          >
            {look.emblem && (
              <Emblem
                icon={look.emblem.icon}
                color={look.emblem.color}
                shade={look.emblem.shade}
              />
            )}
            <div>
              <p className="font-display text-[22px] leading-tight font-bold text-balance text-[#2c2735]">
                {option.headline}
              </p>
              <p className="mt-1 text-[15px] leading-[1.4] font-semibold text-balance whitespace-pre-line text-[#2c2735]">
                {option.detail}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
