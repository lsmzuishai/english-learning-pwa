export interface DailyCheckIn {
  id: string;
  date: string;
  stage: number;
  tasks: {
    dictation: { done: boolean; durationMin: number; accuracyPercent?: number; material?: string };
    shadowing: { done: boolean; durationMin: number };
    errorAnalysis: { done: boolean; countA: number; countB: number; countC: number };
    recitation: { done: boolean; sentences: number };
    anki: { done: boolean; newWords: number; reviewWords: number };
    listening: { done: boolean; durationMin: number };
    reading: { done: boolean; durationMin: number };
    writing: { done: boolean; wordCount: number };
  };
  notes: string;
  warnings: string;
}

export interface ErrorLogEntry {
  id: string;
  date: string;
  material: string;
  totalWords: number;
  errorCount: number;
  accuracyPercent: number;
  errors: Array<{
    original: string;
    mistake: string;
    type: 'A' | 'B' | 'C';
    subtype: string;
    cause: string;
    remedy: string;
  }>;
  focusItems: string[];
  persistentErrors: string[];
}

export interface WeeklyReview {
  id: string;
  weekStart: string;
  stage: number;
  stats: {
    totalDictationMin: number;
    avgAccuracy: number;
    topErrorType: 'A' | 'B' | 'C' | '';
    ankiNewWords: number;
    totalListeningMin: number;
  };
  assessment: {
    biggestProgress: string;
    biggestDifficulty: string;
    timeUtilization: number;
    nextWeekFocus: string;
  };
}

export interface UserProfile {
  startDate: string;
  currentStage: number;
  currentMonth: number;
  dailyCommitmentMin: number;
  vocabSize?: number;
  milestones: Record<string, boolean>;
  contractSigned: boolean;
  contractSignature: string;
}

export interface PlanTable {
  headers: string[];
  rows: string[][];
}

export interface PlanSection {
  id: string;
  title: string;
  level: 2 | 3 | 4;
  content?: string;
  tables?: PlanTable[];
  codeBlocks?: string[];
  checklists?: string[];
  children?: PlanSection[];
}
