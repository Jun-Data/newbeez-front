"use client";

import { useEffect } from "react";
import { API_BASE_URL } from "@/lib/api";

interface Props {
  resultSlug: string;
  answerCode: string;
}

export default function ParticipantRecorder({ resultSlug, answerCode }: Props) {
  useEffect(() => {
    async function send() {
      try {
        await fetch(`${API_BASE_URL}/api/participants`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            categorySlug: "football",
            resultSlug,
            answerCode,
          }),
        });
      } catch {
        // 전송 실패 - 화면에 영향 없음 (ARCHITECTURE §4.4)
      }
    }
    send();
  }, [resultSlug, answerCode]);
  return null;
}
