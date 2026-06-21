import { useProgressStore } from '../store/useProgressStore';
import { ProgressDashboard } from '../components/progress/ProgressDashboard';
import { MilestoneList } from '../components/progress/MilestoneList';

export function Progress() {
  const store = useProgressStore();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800">学习进度</h2>
      <ProgressDashboard
        streak={store.getStreak()}
        recentCheckIns={store.getRecentCheckIns(7)}
        vocabSize={store.profile.vocabSize}
        onVocabChange={(vocab) => store.updateProfile({ vocabSize: vocab })}
      />
      <MilestoneList milestones={store.profile.milestones} onToggle={store.toggleMilestone} />
    </div>
  );
}
