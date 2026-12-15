"use client";

import { useEffect, useState } from "react";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function ParticipantCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(
          `${API_BASE_URL}/api/participants/count?categorySlug=football`,
        );
        if (!res.ok) return;
        const data = await res.json();
        if (typeof data.count !== "number") return;
        setCount(data.count);
      } catch {
        // 조회 실패 - 이 줄만 비운다 (ARCHITECTURE §4.3)
      }
    }
    load();
  }, []);

  if (count === null) return null;
  return (
    <p className="text-center font-semibold text-[#2c2735]">
      {count.toLocaleString("ko-KR")}명의 뉴비가 팀을 찾았어요
    </p>
  );
}
