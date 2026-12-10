import type { Icon } from "@phosphor-icons/react";

/** 엠블럼의 윤곽(방패 모양). 앞면과 턱 두 곳에서 재사용한다 */
const EMBLEM_OUTLINE =
  "M0 5Q0 0 5 0H46Q51 0 51 5V27.5Q51 44.5 25.5 55Q0 44.5 0 27.5Z";

interface EmblemProps {
  icon: Icon; // 아이콘
  color: string; // 앞면 색
  shade: string; // 뒤쪽 색
}

/** 카드 위 가장자리 가운데에 걸치는 엠블럼. 부모에 relative 가 있어야 한다 */
export default function Emblem({ icon, color, shade }: EmblemProps) {
  const EmblemIcon = icon;
  return (
    <svg
      width={51}
      height={59}
      viewBox="0 0 51 59"
      className="absolute -top-7.5 left-1/2 -translate-x-1/2"
    >
      <path d={EMBLEM_OUTLINE} transform="translate(0 4)" fill={shade} />
      <path d={EMBLEM_OUTLINE} fill={color} />
      <EmblemIcon
        x={9.5}
        y={8}
        size={32}
        weight="duotone"
        className="text-white"
      />
    </svg>
  );
}
