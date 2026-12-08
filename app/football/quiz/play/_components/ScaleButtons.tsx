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
    <div className="mt-6 flex items-center justify-between">
      {CHOICES.map((choice) => (
        <button
          key={choice}
          type="button"
          onClick={() => onSelect(choice)}
          className={`flex ${choice === 0 || choice === 3 ? "size-16" : "size-13"} items-center justify-center rounded-full shadow-[0_3px_10px_rgba(44,39,53,0.1)] ${selected === choice ? (choice < 2 ? "border-[3px] border-[#2a7de1] bg-[#e8f1ff]" : "border-[3px] border-[#f0a400] bg-[#fff3d1]") : "border-[1.5px] border-[#dedce4] bg-white"}`}
        >
          <span
            className={`rounded-full ${choice === 0 || choice === 3 ? "size-7" : "size-5"} ${choice < 2 ? "bg-[#2a7de1]" : "bg-[#f0a400]"}`}
          />
        </button>
      ))}
    </div>
  );
}
