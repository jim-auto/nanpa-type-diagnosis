import { DIAGNOSIS_QUESTIONS } from "@/data/diagnosis-questions";
import { DIAGNOSIS_TYPES } from "@/data/diagnosis-types";
import {
  type AbilityKey,
  type DiagnosisResult,
  type DiagnosisType,
  type ScoreMap,
} from "@/types/diagnosis";

const EMPTY_SCORE_MAP: ScoreMap = {
  "volume-roller": 0,
  "face-sniper": 0,
  "muscle-sniper": 0,
  "fashion-sniper": 0,
  "machine-gun-talker": 0,
  "sharp-talker": 0,
  "calculated-closer": 0,
  "connection-builder": 0,
};

const TIE_BREAKER_PRIORITY: AbilityKey[] = ["mental", "airReading", "opener"];

export function calculateScores(answerIndexes: number[]) {
  const scoreMap = { ...EMPTY_SCORE_MAP };

  DIAGNOSIS_QUESTIONS.forEach((question, questionIndex) => {
    const answerIndex = answerIndexes[questionIndex];
    const option = question.options[answerIndex];

    if (!option) {
      return;
    }

    Object.entries(option.scores).forEach(([typeId, score]) => {
      scoreMap[typeId as keyof ScoreMap] += score ?? 0;
    });
  });

  return scoreMap;
}

function compareTypesByScore(a: DiagnosisType, b: DiagnosisType, scores: ScoreMap) {
  const scoreGap = scores[b.id] - scores[a.id];

  if (scoreGap !== 0) {
    return scoreGap;
  }

  for (const abilityKey of TIE_BREAKER_PRIORITY) {
    const abilityGap = b.abilities[abilityKey] - a.abilities[abilityKey];

    if (abilityGap !== 0) {
      return abilityGap;
    }
  }

  return DIAGNOSIS_TYPES.findIndex((type) => type.id === a.id) -
    DIAGNOSIS_TYPES.findIndex((type) => type.id === b.id);
}

export function rankDiagnosisTypes(scores: ScoreMap) {
  return [...DIAGNOSIS_TYPES]
    .sort((a, b) => compareTypesByScore(a, b, scores))
    .map((type) => ({
      type,
      score: scores[type.id],
    }));
}

export function evaluateDiagnosis(answerIndexes: number[]): DiagnosisResult {
  const scores = calculateScores(answerIndexes);
  const rankedTypes = rankDiagnosisTypes(scores);

  return {
    winner: rankedTypes[0].type,
    winnerScore: rankedTypes[0].score,
    scores,
    rankedTypes,
  };
}

export function getDiagnosisTypeById(typeId: string) {
  return DIAGNOSIS_TYPES.find((type) => type.id === typeId);
}
