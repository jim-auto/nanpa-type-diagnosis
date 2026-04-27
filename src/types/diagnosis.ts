export type Locale = "ja" | "en";

export type LocalizedText = Record<Locale, string>;

export type TypeId =
  | "volume-roller"
  | "face-sniper"
  | "muscle-sniper"
  | "fashion-sniper"
  | "machine-gun-talker"
  | "sharp-talker"
  | "calculated-closer"
  | "connection-builder";

export type AbilityKey =
  | "mental"
  | "airReading"
  | "opener"
  | "talk"
  | "strategy"
  | "connection";

export type AbilityScores = Record<AbilityKey, number>;

export type DiagnosisType = {
  id: TypeId;
  englishName: string;
  japaneseName: string;
  oneLiner: LocalizedText;
  summary: LocalizedText;
  strengths: LocalizedText[];
  weaknesses: LocalizedText[];
  typicalBehavior: LocalizedText;
  improvementAdvice: LocalizedText;
  tags: LocalizedText[];
  abilities: AbilityScores;
  palette: {
    primary: string;
    secondary: string;
    glow: string;
  };
};

export type QuestionOption = {
  id: string;
  text: LocalizedText;
  scores: Partial<Record<TypeId, number>>;
};

export type DiagnosisQuestion = {
  id: string;
  prompt: LocalizedText;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption];
};

export type ScoreMap = Record<TypeId, number>;

export type RankedType = {
  type: DiagnosisType;
  score: number;
};

export type DiagnosisResult = {
  winner: DiagnosisType;
  winnerScore: number;
  scores: ScoreMap;
  rankedTypes: RankedType[];
};
