import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, BookOpen, Target, Flame, ArrowRight } from 'lucide-react';
import { useProgressStore } from '../store/useProgressStore';
import { planContent } from '../data/planContent';

export function Home() {
  const { profile, getStreak, getTodayCheckIn } = useProgressStore();
  const streak = getStreak();
  const todayCheckIn = getTodayCheckIn();

  const completedTasks = useMemo(() => {
    return Object.values(todayCheckIn.tasks).filter((t) => t.done).length;
  }, [todayCheckIn]);

  const stageSection = planContent.find((s) => s.id === `stage-${profile.currentStage}`);
  const stageTitle = stageSection?.title || `第${profile.currentStage}阶段`;

  const recommendations = [
    { task: '听写', duration: '30分钟', desc: '早上耳朵最灵敏，优先做听写' },
    { task: '跟读模仿', duration: '20分钟', desc: '用今天听写的材料跟读' },
    { task: '差错分析', duration: '15分钟', desc: '对照原文，逐条分析错误' },
    { task: 'Anki 刷词', duration: '15分钟', desc: '碎片时间完成复习+新词' },
  ];

  return (
    <div className="space-y-4">
      <div className="card bg-gradient-to-br from-amber-500 to-orange-500 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-amber-100 text-sm">当前阶段</p>
            <h2 className="text-xl font-bold mt-0.5">{stageTitle}</h2>
            <p className="text-amber-100 text-sm mt-1">第 {profile.currentMonth} 个月 · 每日目标 {profile.dailyCommitmentMin} 分钟</p>
          </div>
          <div className="flex flex-col items-center">
            <Flame className="w-8 h-8 text-amber-100" />
            <span className="text-2xl font-bold">{streak}</span>
            <span className="text-xs text-amber-100">连续</span>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1 bg-white/20 rounded-lg p-2">
            <p className="text-xs text-amber-100">今日打卡进度</p>
            <p className="text-lg font-semibold">{completedTasks}/8 项</p>
          </div>
          <Link to="/checkin" className="btn-primary bg-white text-amber-600 hover:bg-amber-50">
            去打卡 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="card">
        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
          <Target className="w-5 h-5 text-amber-600" /> 今日推荐任务
        </h3>
        <div className="mt-3 space-y-2">
          {recommendations.map((rec) => (
            <div key={rec.task} className="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-800">{rec.task}</p>
                <p className="text-xs text-gray-500">{rec.desc}</p>
              </div>
              <span className="text-sm text-amber-700 font-medium">{rec.duration}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Link to="/plan" className="card flex items-center gap-3 hover:bg-amber-50 transition-colors">
          <BookOpen className="w-6 h-6 text-amber-600" />
          <div>
            <p className="font-medium text-gray-800">学习计划</p>
            <p className="text-xs text-gray-500">查看完整路线</p>
          </div>
        </Link>
        <Link to="/progress" className="card flex items-center gap-3 hover:bg-amber-50 transition-colors">
          <CalendarCheck className="w-6 h-6 text-amber-600" />
          <div>
            <p className="font-medium text-gray-800">进度追踪</p>
            <p className="text-xs text-gray-500">里程碑与统计</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
