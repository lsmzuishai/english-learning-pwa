import { useState, useEffect } from 'react';
import type { DailyCheckIn } from '../../types';

interface DailyCheckinProps {
  checkIn: DailyCheckIn;
  onSave: (checkIn: DailyCheckIn) => void;
}

const taskLabels: Record<string, { label: string; unit: string; placeholder: string }> = {
  dictation: { label: '听写', unit: '分钟', placeholder: '材料来源' },
  shadowing: { label: '跟读模仿', unit: '分钟', placeholder: '' },
  errorAnalysis: { label: '差错分析', unit: '个', placeholder: '' },
  recitation: { label: '背诵', unit: '句', placeholder: '' },
  anki: { label: 'Anki 刷词', unit: '个', placeholder: '' },
  listening: { label: '泛听', unit: '分钟', placeholder: '' },
  reading: { label: '阅读', unit: '分钟', placeholder: '' },
  writing: { label: '写作', unit: '词', placeholder: '' },
};

export function DailyCheckin({ checkIn, onSave }: DailyCheckinProps) {
  const [draft, setDraft] = useState<DailyCheckIn>(checkIn);

  useEffect(() => {
    setDraft(checkIn);
  }, [checkIn.id]);

  const updateTask = (
    key: keyof DailyCheckIn['tasks'],
    field: string,
    value: string | number | boolean
  ) => {
    setDraft((prev) => ({
      ...prev,
      tasks: {
        ...prev.tasks,
        [key]: { ...prev.tasks[key], [field]: value },
      },
    }));
  };

  const handleSave = () => {
    onSave(draft);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">📅 {draft.date} · 第{draft.stage}阶段</h3>
        <button onClick={handleSave} className="btn-primary">保存打卡</button>
      </div>

      <div className="grid gap-3">
        {(Object.keys(taskLabels) as Array<keyof DailyCheckIn['tasks']>).map((key) => {
          const task = draft.tasks[key];
          const meta = taskLabels[key];
          return (
            <div key={key} className="card flex flex-col gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={(e) => updateTask(key, 'done', e.target.checked)}
                  className="w-5 h-5 text-amber-600 rounded focus:ring-amber-500"
                />
                <span className={`font-medium ${task.done ? 'text-gray-800' : 'text-gray-500'}`}>
                  {meta.label}
                </span>
              </label>

              <div className="flex flex-wrap gap-2 pl-7">
                {'durationMin' in task && (
                  <input
                    type="number"
                    min={0}
                    placeholder={meta.unit}
                    value={task.durationMin || ''}
                    onChange={(e) => updateTask(key, 'durationMin', parseInt(e.target.value) || 0)}
                    className="input w-24"
                  />
                )}
                {'accuracyPercent' in task && (
                  <input
                    type="number"
                    min={0}
                    max={100}
                    placeholder="正确率%"
                    value={task.accuracyPercent || ''}
                    onChange={(e) => updateTask(key, 'accuracyPercent', parseInt(e.target.value) || 0)}
                    className="input w-24"
                  />
                )}
                {'material' in task && (
                  <input
                    type="text"
                    placeholder={meta.placeholder}
                    value={(task as { material?: string }).material || ''}
                    onChange={(e) => updateTask(key, 'material', e.target.value)}
                    className="input flex-1 min-w-[120px]"
                  />
                )}
                {'sentences' in task && (
                  <input
                    type="number"
                    min={0}
                    placeholder={meta.unit}
                    value={task.sentences || ''}
                    onChange={(e) => updateTask(key, 'sentences', parseInt(e.target.value) || 0)}
                    className="input w-24"
                  />
                )}
                {'newWords' in task && (
                  <>
                    <input
                      type="number"
                      min={0}
                      placeholder="新词"
                      value={task.newWords || ''}
                      onChange={(e) => updateTask(key, 'newWords', parseInt(e.target.value) || 0)}
                      className="input w-24"
                    />
                    <input
                      type="number"
                      min={0}
                      placeholder="复习"
                      value={task.reviewWords || ''}
                      onChange={(e) => updateTask(key, 'reviewWords', parseInt(e.target.value) || 0)}
                      className="input w-24"
                    />
                  </>
                )}
                {'countA' in task && (
                  <>
                    <input
                      type="number"
                      min={0}
                      placeholder="A语音"
                      value={task.countA || ''}
                      onChange={(e) => updateTask(key, 'countA', parseInt(e.target.value) || 0)}
                      className="input w-20"
                    />
                    <input
                      type="number"
                      min={0}
                      placeholder="B语法"
                      value={task.countB || ''}
                      onChange={(e) => updateTask(key, 'countB', parseInt(e.target.value) || 0)}
                      className="input w-20"
                    />
                    <input
                      type="number"
                      min={0}
                      placeholder="C拼写"
                      value={task.countC || ''}
                      onChange={(e) => updateTask(key, 'countC', parseInt(e.target.value) || 0)}
                      className="input w-20"
                    />
                  </>
                )}
                {'wordCount' in task && (
                  <input
                    type="number"
                    min={0}
                    placeholder={meta.unit}
                    value={task.wordCount || ''}
                    onChange={(e) => updateTask(key, 'wordCount', parseInt(e.target.value) || 0)}
                    className="input w-24"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="space-y-3">
        <div className="card">
          <label className="block text-sm font-medium text-gray-700 mb-1">💡 今日收获</label>
          <textarea
            value={draft.notes}
            onChange={(e) => setDraft((prev) => ({ ...prev, notes: e.target.value }))}
            className="input min-h-[80px]"
            placeholder="今天最大的收获是什么？"
          />
        </div>
        <div className="card">
          <label className="block text-sm font-medium text-gray-700 mb-1">⚠️ 明日注意</label>
          <textarea
            value={draft.warnings}
            onChange={(e) => setDraft((prev) => ({ ...prev, warnings: e.target.value }))}
            className="input min-h-[80px]"
            placeholder="明天需要注意什么？"
          />
        </div>
      </div>
    </div>
  );
}
