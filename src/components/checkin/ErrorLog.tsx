import { useState } from 'react';
import type { ErrorLogEntry } from '../../types';

interface ErrorLogProps {
  onSave: (entry: Omit<ErrorLogEntry, 'id'>) => void;
}

export function ErrorLog({ onSave }: ErrorLogProps) {
  const [entry, setEntry] = useState<Omit<ErrorLogEntry, 'id'>>({
    date: new Date().toISOString().slice(0, 10),
    material: '',
    totalWords: 0,
    errorCount: 0,
    accuracyPercent: 0,
    errors: [],
    focusItems: ['', '', ''],
    persistentErrors: [''],
  });

  const updateError = (idx: number, field: keyof ErrorLogEntry['errors'][0], value: string) => {
    setEntry((prev) => ({
      ...prev,
      errors: prev.errors.map((e, i) => (i === idx ? { ...e, [field]: value } : e)),
    }));
  };

  const addError = () => {
    setEntry((prev) => ({
      ...prev,
      errors: [
        ...prev.errors,
        { original: '', mistake: '', type: 'A', subtype: '', cause: '', remedy: '' },
      ],
    }));
  };

  const removeError = (idx: number) => {
    setEntry((prev) => ({
      ...prev,
      errors: prev.errors.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = () => {
    onSave(entry);
    setEntry({
      date: new Date().toISOString().slice(0, 10),
      material: '',
      totalWords: 0,
      errorCount: 0,
      accuracyPercent: 0,
      errors: [],
      focusItems: ['', '', ''],
      persistentErrors: [''],
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <div className="card">
          <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
          <input
            type="date"
            value={entry.date}
            onChange={(e) => setEntry((prev) => ({ ...prev, date: e.target.value }))}
            className="input"
          />
        </div>
        <div className="card">
          <label className="block text-sm font-medium text-gray-700 mb-1">材料来源</label>
          <input
            type="text"
            value={entry.material}
            onChange={(e) => setEntry((prev) => ({ ...prev, material: e.target.value }))}
            placeholder="如：VOA As It Is 2026-06-22"
            className="input"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="card">
          <label className="block text-sm font-medium text-gray-700 mb-1">总词数</label>
          <input
            type="number"
            min={0}
            value={entry.totalWords || ''}
            onChange={(e) => setEntry((prev) => ({ ...prev, totalWords: parseInt(e.target.value) || 0 }))}
            className="input"
          />
        </div>
        <div className="card">
          <label className="block text-sm font-medium text-gray-700 mb-1">错误数</label>
          <input
            type="number"
            min={0}
            value={entry.errorCount || ''}
            onChange={(e) => setEntry((prev) => ({ ...prev, errorCount: parseInt(e.target.value) || 0 }))}
            className="input"
          />
        </div>
        <div className="card">
          <label className="block text-sm font-medium text-gray-700 mb-1">正确率%</label>
          <input
            type="number"
            min={0}
            max={100}
            value={entry.accuracyPercent || ''}
            onChange={(e) => setEntry((prev) => ({ ...prev, accuracyPercent: parseInt(e.target.value) || 0 }))}
            className="input"
          />
        </div>
      </div>

      <div className="card space-y-3">
        <div className="flex items-center justify-between">
          <h4 className="font-semibold text-gray-800">错误明细</h4>
          <button onClick={addError} className="btn-secondary text-xs py-1.5 px-3">+ 添加错误</button>
        </div>
        {entry.errors.length === 0 && (
          <p className="text-sm text-gray-500">点击上方按钮添加听写错误</p>
        )}
        {entry.errors.map((err, idx) => (
          <div key={idx} className="border border-amber-100 rounded-lg p-3 space-y-2 bg-amber-50/30">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="原文"
                value={err.original}
                onChange={(e) => updateError(idx, 'original', e.target.value)}
                className="input"
              />
              <input
                type="text"
                placeholder="笔误"
                value={err.mistake}
                onChange={(e) => updateError(idx, 'mistake', e.target.value)}
                className="input"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={err.type}
                onChange={(e) => updateError(idx, 'type', e.target.value)}
                className="input"
              >
                <option value="A">A 语音差错</option>
                <option value="B">B 语法差错</option>
                <option value="C">C 拼写差错</option>
              </select>
              <input
                type="text"
                placeholder="子类（如 A3 音素混淆）"
                value={err.subtype}
                onChange={(e) => updateError(idx, 'subtype', e.target.value)}
                className="input"
              />
            </div>
            <input
              type="text"
              placeholder="原因分析"
              value={err.cause}
              onChange={(e) => updateError(idx, 'cause', e.target.value)}
              className="input"
            />
            <input
              type="text"
              placeholder="改进措施"
              value={err.remedy}
              onChange={(e) => updateError(idx, 'remedy', e.target.value)}
              className="input"
            />
            <button onClick={() => removeError(idx)} className="text-xs text-red-600 hover:underline">删除</button>
          </div>
        ))}
      </div>

      <div className="card space-y-3">
        <h4 className="font-semibold text-gray-800">本次重点攻克</h4>
        {entry.focusItems.map((item, idx) => (
          <input
            key={idx}
            type="text"
            placeholder={`重点 ${idx + 1}`}
            value={item}
            onChange={(e) =>
              setEntry((prev) => ({
                ...prev,
                focusItems: prev.focusItems.map((v, i) => (i === idx ? e.target.value : v)),
              }))
            }
            className="input"
          />
        ))}
      </div>

      <button onClick={handleSave} className="btn-primary w-full">保存差错本</button>
    </div>
  );
}
