import { useState } from 'react';
import { useProgressStore } from '../store/useProgressStore';
import { DailyCheckin } from '../components/checkin/DailyCheckin';
import { ErrorLog } from '../components/checkin/ErrorLog';
import { WeeklyReviewForm } from '../components/checkin/WeeklyReview';
import type { ErrorLogEntry, WeeklyReview } from '../types';

const tabs = [
  { id: 'daily', label: '每日打卡' },
  { id: 'error', label: '差错本' },
  { id: 'weekly', label: '每周复盘' },
];

export function CheckIn() {
  const [activeTab, setActiveTab] = useState('daily');
  const [savedMsg, setSavedMsg] = useState('');
  const store = useProgressStore();

  const handleCheckInSave = (checkIn: ReturnType<typeof store.getTodayCheckIn>) => {
    store.saveCheckIn(checkIn);
    setSavedMsg('打卡已保存 ✅');
    setTimeout(() => setSavedMsg(''), 2000);
  };

  const handleErrorSave = (entry: Omit<ErrorLogEntry, 'id'>) => {
    store.addErrorLog(entry);
    setSavedMsg('差错本已保存 ✅');
    setTimeout(() => setSavedMsg(''), 2000);
  };

  const handleWeeklySave = (review: WeeklyReview) => {
    store.saveWeeklyReview(review);
    setSavedMsg('每周复盘已保存 ✅');
    setTimeout(() => setSavedMsg(''), 2000);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800">打卡中心</h2>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-amber-600 text-white'
                : 'bg-white text-gray-600 border border-amber-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {savedMsg && (
        <div className="bg-green-100 text-green-800 text-sm px-4 py-2 rounded-lg text-center">
          {savedMsg}
        </div>
      )}

      {activeTab === 'daily' && (
        <DailyCheckin checkIn={store.getTodayCheckIn()} onSave={handleCheckInSave} />
      )}
      {activeTab === 'error' && <ErrorLog onSave={handleErrorSave} />}
      {activeTab === 'weekly' && <WeeklyReviewForm onSave={handleWeeklySave} />}
    </div>
  );
}
