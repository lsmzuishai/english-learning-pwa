import { useState } from 'react';
import type { WeeklyReview } from '../../types';

interface WeeklyReviewProps {
  onSave: (review: WeeklyReview) => void;
}

function getWeekStart(date: Date): string {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  d.setDate(diff);
  return d.toISOString().slice(0, 10);
}

function getWeekId(date: Date): string {
  const year = date.getFullYear();
  const oneJan = new Date(year, 0, 1);
  const dayOfYear = Math.floor((date.getTime() - oneJan.getTime()) / 86400000);
  const weekNum = Math.ceil((dayOfYear + oneJan.getDay()) / 7);
  return `${year}-W${String(weekNum).padStart(2, '0')}`;
}

export function WeeklyReviewForm({ onSave }: WeeklyReviewProps) {
  const today = new Date();
  const [review, setReview] = useState<WeeklyReview>({
    id: getWeekId(today),
    weekStart: getWeekStart(today),
    stage: 0,
    stats: {
      totalDictationMin: 0,
      avgAccuracy: 0,
      topErrorType: '',
      ankiNewWords: 0,
      totalListeningMin: 0,
    },
    assessment: {
      biggestProgress: '',
      biggestDifficulty: '',
      timeUtilization: 5,
      nextWeekFocus: '',
    },
  });

  const handleSave = () => {
    onSave(review);
  };

  return (
    <div className="space-y-4">
      <div className="card grid grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">周开始日期</label>
          <input
            type="date"
            value={review.weekStart}
            onChange={(e) => setReview((prev) => ({ ...prev, weekStart: e.target.value }))}
            className="input"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">当前阶段</label>
          <input
            type="number"
            min={0}
            max={4}
            value={review.stage}
            onChange={(e) => setReview((prev) => ({ ...prev, stage: parseInt(e.target.value) || 0 }))}
            className="input"
          />
        </div>
      </div>

      <div className="card space-y-3">
        <h4 className="font-semibold text-gray-800">数据</h4>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="number"
            min={0}
            placeholder="听写总分钟"
            value={review.stats.totalDictationMin || ''}
            onChange={(e) =>
              setReview((prev) => ({
                ...prev,
                stats: { ...prev.stats, totalDictationMin: parseInt(e.target.value) || 0 },
              }))
            }
            className="input"
          />
          <input
            type="number"
            min={0}
            max={100}
            placeholder="平均正确率%"
            value={review.stats.avgAccuracy || ''}
            onChange={(e) =>
              setReview((prev) => ({
                ...prev,
                stats: { ...prev.stats, avgAccuracy: parseInt(e.target.value) || 0 },
              }))
            }
            className="input"
          />
          <select
            value={review.stats.topErrorType}
            onChange={(e) =>
              setReview((prev) => ({
                ...prev,
                stats: { ...prev.stats, topErrorType: e.target.value as 'A' | 'B' | 'C' | '' },
              }))
            }
            className="input"
          >
            <option value="">最高频错误类型</option>
            <option value="A">A 语音</option>
            <option value="B">B 语法</option>
            <option value="C">C 拼写</option>
          </select>
          <input
            type="number"
            min={0}
            placeholder="Anki 新词"
            value={review.stats.ankiNewWords || ''}
            onChange={(e) =>
              setReview((prev) => ({
                ...prev,
                stats: { ...prev.stats, ankiNewWords: parseInt(e.target.value) || 0 },
              }))
            }
            className="input"
          />
          <input
            type="number"
            min={0}
            placeholder="泛听总分钟"
            value={review.stats.totalListeningMin || ''}
            onChange={(e) =>
              setReview((prev) => ({
                ...prev,
                stats: { ...prev.stats, totalListeningMin: parseInt(e.target.value) || 0 },
              }))
            }
            className="input"
          />
        </div>
      </div>

      <div className="card space-y-3">
        <h4 className="font-semibold text-gray-800">评估</h4>
        <input
          type="text"
          placeholder="本周最大进步"
          value={review.assessment.biggestProgress}
          onChange={(e) =>
            setReview((prev) => ({
              ...prev,
              assessment: { ...prev.assessment, biggestProgress: e.target.value },
            }))
          }
          className="input"
        />
        <input
          type="text"
          placeholder="本周最大困难"
          value={review.assessment.biggestDifficulty}
          onChange={(e) =>
            setReview((prev) => ({
              ...prev,
              assessment: { ...prev.assessment, biggestDifficulty: e.target.value },
            }))
          }
          className="input"
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">时间利用率: {review.assessment.timeUtilization}/10</label>
          <input
            type="range"
            min={1}
            max={10}
            value={review.assessment.timeUtilization}
            onChange={(e) =>
              setReview((prev) => ({
                ...prev,
                assessment: { ...prev.assessment, timeUtilization: parseInt(e.target.value) },
              }))
            }
            className="w-full"
          />
        </div>
        <input
          type="text"
          placeholder="下周重点攻克"
          value={review.assessment.nextWeekFocus}
          onChange={(e) =>
            setReview((prev) => ({
              ...prev,
              assessment: { ...prev.assessment, nextWeekFocus: e.target.value },
            }))
          }
          className="input"
        />
      </div>

      <button onClick={handleSave} className="btn-primary w-full">保存每周复盘</button>
    </div>
  );
}
