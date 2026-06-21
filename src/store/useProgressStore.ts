import { useState, useCallback, useEffect } from 'react';
import type { DailyCheckIn, ErrorLogEntry, WeeklyReview, UserProfile } from '../types';

const CHECKINS_KEY = 'elp-checkins';
const ERROR_LOGS_KEY = 'elp-errorlogs';
const WEEKLY_REVIEWS_KEY = 'elp-weeklyreviews';
const PROFILE_KEY = 'elp-profile';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return defaultValue;
}

function saveToStorage<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data));
}

const defaultProfile: UserProfile = {
  startDate: new Date().toISOString().slice(0, 10),
  currentStage: 0,
  currentMonth: 1,
  dailyCommitmentMin: 90,
  vocabSize: 0,
  milestones: {},
  contractSigned: false,
  contractSignature: '',
};

const defaultTasks: DailyCheckIn['tasks'] = {
  dictation: { done: false, durationMin: 0, accuracyPercent: undefined, material: '' },
  shadowing: { done: false, durationMin: 0 },
  errorAnalysis: { done: false, countA: 0, countB: 0, countC: 0 },
  recitation: { done: false, sentences: 0 },
  anki: { done: false, newWords: 0, reviewWords: 0 },
  listening: { done: false, durationMin: 0 },
  reading: { done: false, durationMin: 0 },
  writing: { done: false, wordCount: 0 },
};

export function useProgressStore() {
  const [checkins, setCheckins] = useState<DailyCheckIn[]>(() =>
    loadFromStorage(CHECKINS_KEY, [])
  );
  const [errorLogs, setErrorLogs] = useState<ErrorLogEntry[]>(() =>
    loadFromStorage(ERROR_LOGS_KEY, [])
  );
  const [weeklyReviews, setWeeklyReviews] = useState<WeeklyReview[]>(() =>
    loadFromStorage(WEEKLY_REVIEWS_KEY, [])
  );
  const [profile, setProfile] = useState<UserProfile>(() =>
    loadFromStorage(PROFILE_KEY, defaultProfile)
  );

  useEffect(() => saveToStorage(CHECKINS_KEY, checkins), [checkins]);
  useEffect(() => saveToStorage(ERROR_LOGS_KEY, errorLogs), [errorLogs]);
  useEffect(() => saveToStorage(WEEKLY_REVIEWS_KEY, weeklyReviews), [weeklyReviews]);
  useEffect(() => saveToStorage(PROFILE_KEY, profile), [profile]);

  const getTodayCheckIn = useCallback((): DailyCheckIn => {
    const today = new Date().toISOString().slice(0, 10);
    const existing = checkins.find((c) => c.id === today);
    if (existing) return existing;
    return {
      id: today,
      date: today,
      stage: profile.currentStage,
      tasks: JSON.parse(JSON.stringify(defaultTasks)),
      notes: '',
      warnings: '',
    };
  }, [checkins, profile.currentStage]);

  const saveCheckIn = useCallback((checkIn: DailyCheckIn) => {
    setCheckins((prev) => {
      const filtered = prev.filter((c) => c.id !== checkIn.id);
      return [...filtered, checkIn].sort((a, b) => a.id.localeCompare(b.id));
    });
  }, []);

  const addErrorLog = useCallback((entry: Omit<ErrorLogEntry, 'id'>) => {
    setErrorLogs((prev) => [...prev, { ...entry, id: generateId() }]);
  }, []);

  const deleteErrorLog = useCallback((id: string) => {
    setErrorLogs((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const saveWeeklyReview = useCallback((review: WeeklyReview) => {
    setWeeklyReviews((prev) => {
      const filtered = prev.filter((r) => r.id !== review.id);
      return [...filtered, review].sort((a, b) => a.id.localeCompare(b.id));
    });
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  const toggleMilestone = useCallback((key: string) => {
    setProfile((prev) => ({
      ...prev,
      milestones: { ...prev.milestones, [key]: !prev.milestones[key] },
    }));
  }, []);

  const getStreak = useCallback((): number => {
    const dates = checkins.filter((c) => Object.values(c.tasks).some((t) => t.done)).map((c) => c.id);
    if (dates.length === 0) return 0;
    dates.sort();
    const today = new Date().toISOString().slice(0, 10);
    const lastDate = dates[dates.length - 1];
    if (lastDate !== today) {
      const last = new Date(lastDate);
      const now = new Date(today);
      const diffDays = (now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24);
      if (diffDays > 1) return 0;
    }
    let streak = 1;
    for (let i = dates.length - 1; i > 0; i--) {
      const curr = new Date(dates[i]);
      const prev = new Date(dates[i - 1]);
      const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
      if (diff === 1) streak++;
      else break;
    }
    return streak;
  }, [checkins]);

  const getRecentCheckIns = useCallback((days: number): DailyCheckIn[] => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);
    const cutoffStr = cutoff.toISOString().slice(0, 10);
    return checkins.filter((c) => c.id >= cutoffStr).sort((a, b) => a.id.localeCompare(b.id));
  }, [checkins]);

  return {
    checkins,
    errorLogs,
    weeklyReviews,
    profile,
    getTodayCheckIn,
    saveCheckIn,
    addErrorLog,
    deleteErrorLog,
    saveWeeklyReview,
    updateProfile,
    toggleMilestone,
    getStreak,
    getRecentCheckIns,
  };
}
