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
    <div className="flex justify-between">
      {CHOICES.map((choice) => (
        <button
          key={choice}
          type="button"
          onClick={() => onSelect(choice)}
          className={`size-16 rounded-full border-[1.5px] ${selected === choice ? "border-[#1f55c9] bg-[#1f55c9]" : "border-[#dedce4] bg-white"}`}
        />
      ))}
    </div>
  );
}
