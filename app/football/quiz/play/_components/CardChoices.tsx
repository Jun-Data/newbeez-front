"use client";
import {
  ChatsCircleIcon,
  CompassIcon,
  FeatherIcon,
  type Icon,
} from "@phosphor-icons/react";
import type { LeagueOption } from "@/lib/questions";
import type { LeagueFilter } from "@/lib/types";

// 선택지별 아이콘과 색
const LEAGUE_LOOK: Record<
  LeagueFilter,
  { icon: Icon; color: string; picked: string }
> = {
  EPL: {
    icon: ChatsCircleIcon,
    color: "text-[#ff6a13]",
    picked: "border-[3px] border-[#ff6a13] bg-[#fff0e6]",
  },
  ETC: {
    icon: FeatherIcon,
    color: "text-[#6f8fbf]",
    picked: "border-[3px] border-[#6f8fbf] bg-[#edf2fa]",
  },
  ALL: {
    icon: CompassIcon,
    color: "text-[#86b300]",
    picked: "border-[3px] border-[#86b300] bg-[#f0f7d6]",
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
    <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-6 animate-rise">
      {options.map((option) => {
        const look = LEAGUE_LOOK[option.value];
        const LeagueIcon = look.icon;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            className={`flex ${option.value === "ALL" ? "col-span-2 h-16 gap-2.5" : "h-36 flex-col gap-1"} items-center justify-center rounded-[20px] px-2 text-center shadow-[0_3px_10px_rgba(44,39,53,0.1)] ${
              selected === option.value
                ? look.picked
                : "border-[1.5px] border-[#dedce4] bg-white"
            } ${selected === option.value ? "animate-pop [--pop:1.035]" : ""}`}
          >
            <LeagueIcon size={34} weight="duotone" className={look.color} />
            <div>
              <p className="font-display text-[18px] leading-tight font-bold text-balance text-[#2c2735]">
                {option.headline}
              </p>
              <p className="mt-1 text-[13px] leading-[1.4] font-semibold text-balance whitespace-pre-line text-[#2c2735]">
                {option.detail}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
