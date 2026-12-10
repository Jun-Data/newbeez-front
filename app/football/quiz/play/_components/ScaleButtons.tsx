"use client";

import type { ChoiceIndex } from "@/lib/types";

interface ScaleButtonsProps {
  selected: ChoiceIndex | undefined; // 아직 안 골랐으면 undefined (0도 고른 값)
  onSelect: (choice: ChoiceIndex) => void;
}

const CHOICES: ChoiceIndex[] = [0, 1, 2, 3];

export default function ScaleButtons({
  selected,
  onSelect,
}: ScaleButtonsProps) {
  return (
    <div className="relative mt-5 flex items-center justify-between">
      <span className="absolute inset-x-8 top-1/2 h-3 -translate-y-1/2 bg-linear-to-r from-[#bcd4f7] from-50% to-[#f3d88a] to-50% [clip-path:polygon(0_0,50%_37.5%,100%_0,100%_100%,50%_62.5%,0_100%)]" />
      {CHOICES.map((choice) => (
        <button
          key={choice}
          type="button"
          onClick={() => onSelect(choice)}
          className={`relative flex ${choice === 0 || choice === 3 ? "size-16" : "size-13"} items-center justify-center rounded-full shadow-[0_3px_10px_rgba(44,39,53,0.1)] ${selected === choice ? (choice < 2 ? "border-[3px] border-[#2a7de1] bg-[#e8f1ff]" : "border-[3px] border-[#f0a400] bg-[#fff3d1]") : "border-[1.5px] border-[#dedce4] bg-white"} ${selected === choice ? "animate-pop" : ""}`}
        >
          <span
            className={`rounded-full ${choice === 0 || choice === 3 ? "size-7" : "size-5"} ${choice < 2 ? "bg-[#2a7de1]" : "bg-[#f0a400]"}`}
          />
        </button>
      ))}
    </div>
  );
}
