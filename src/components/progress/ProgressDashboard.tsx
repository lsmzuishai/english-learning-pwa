import { Flame, Calendar, Target, TrendingUp } from 'lucide-react';
import type { DailyCheckIn } from '../../types';

interface ProgressDashboardProps {
  streak: number;
  recentCheckIns: DailyCheckIn[];
  vocabSize?: number;
  onVocabChange: (vocab: number) => void;
}

export function ProgressDashboard({ streak, recentCheckIns, vocabSize, onVocabChange }: ProgressDashboardProps) {
  const completedDays = recentCheckIns.filter((c) =>
    Object.values(c.tasks).some((t) => t.done)
  ).length;

  const avgAccuracy =
    recentCheckIns.length > 0
      ? Math.round(
          recentCheckIns.reduce((sum, c) => sum + (c.tasks.dictation.accuracyPercent || 0), 0) /
            recentCheckIns.length
        )
      : 0;

  const totalMinutes = recentCheckIns.reduce(
    (sum, c) =>
      sum +
      c.tasks.dictation.durationMin +
      c.tasks.shadowing.durationMin +
      c.tasks.listening.durationMin +
      c.tasks.reading.durationMin,
    0
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="card flex flex-col items-center justify-center py-4">
          <Flame className="w-8 h-8 text-orange-500 mb-1" />
          <span className="text-2xl font-bold text-gray-800">{streak}</span>
          <span className="text-xs text-gray-500">连续打卡天数</span>
        </div>
        <div className="card flex flex-col items-center justify-center py-4">
          <Calendar className="w-8 h-8 text-amber-600 mb-1" />
          <span className="text-2xl font-bold text-gray-800">{completedDays}</span>
          <span className="text-xs text-gray-500">近7天完成</span>
        </div>
        <div className="card flex flex-col items-center justify-center py-4">
          <Target className="w-8 h-8 text-amber-600 mb-1" />
          <span className="text-2xl font-bold text-gray-800">{avgAccuracy}%</span>
          <span className="text-xs text-gray-500">平均听写正确率</span>
        </div>
        <div className="card flex flex-col items-center justify-center py-4">
          <TrendingUp className="w-8 h-8 text-amber-600 mb-1" />
          <span className="text-2xl font-bold text-gray-800">{Math.round(totalMinutes / 60 * 10) / 10}h</span>
          <span className="text-xs text-gray-500">近7天学习时长</span>
        </div>
      </div>

      <div className="card">
        <label className="block text-sm font-medium text-gray-700 mb-1">词汇量（testyourvocab.com）</label>
        <div className="flex gap-2">
          <input
            type="number"
            min={0}
            value={vocabSize || ''}
            onChange={(e) => onVocabChange(parseInt(e.target.value) || 0)}
            placeholder="输入当前词汇量"
            className="input flex-1"
          />
          <button onClick={() => onVocabChange(vocabSize || 0)} className="btn-secondary">保存</button>
        </div>
      </div>

      <div className="card">
        <h4 className="font-semibold text-gray-800 mb-3">近7天打卡趋势</h4>
        <div className="flex items-end gap-1 h-32">
          {recentCheckIns.slice(-7).map((c) => {
            const total =
              c.tasks.dictation.durationMin +
              c.tasks.shadowing.durationMin +
              c.tasks.listening.durationMin +
              c.tasks.reading.durationMin;
            const height = Math.min(100, Math.max(4, total));
            return (
              <div key={c.id} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-amber-500 rounded-t"
                  style={{ height: `${height}%` }}
                />
                <span className="text-[10px] text-gray-500">{c.id.slice(5)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
