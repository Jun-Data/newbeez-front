import { QUESTIONS } from "@/lib/questions";
import type { MatchInput, ScaleId } from "@/lib/scoring";
import type { ChoiceIndex, LeagueFilter } from "@/lib/types";

export interface QuizAnswers {
  readonly league: LeagueFilter | null;
  readonly choices: Partial<Record<ScaleId, ChoiceIndex>>;
}

export function toMatchInput(answers: QuizAnswers): MatchInput | null {
  if (answers.league === null) return null;

  for (const question of QUESTIONS) {
    if (question.kind !== "scale") continue;
    if (answers.choices[question.id] === undefined) return null; // 0도 유효한 값
  }
  return {
    league: answers.league,
    choices: answers.choices as MatchInput["choices"],
  };
}
