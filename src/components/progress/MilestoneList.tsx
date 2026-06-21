import { planContent } from '../../data/planContent';

interface MilestoneListProps {
  milestones: Record<string, boolean>;
  onToggle: (key: string) => void;
}

export function MilestoneList({ milestones, onToggle }: MilestoneListProps) {
  const checklistSections = planContent.filter(
    (s) =>
      s.checklists &&
      (s.title.includes('完成标准') ||
        s.title.includes('里程碑') ||
        s.title.includes('学习契约'))
  );

  const items: { key: string; label: string; section: string }[] = [];
  checklistSections.forEach((section) => {
    section.checklists?.forEach((item, idx) => {
      const key = `${section.id}-check-${idx}`;
      items.push({ key, label: item, section: section.title });
    });
  });

  return (
    <div className="card space-y-3">
      <h4 className="font-semibold text-gray-800">里程碑与学习契约</h4>
      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
        {items.map((item) => (
          <label
            key={item.key}
            className="flex items-start gap-2 p-2 rounded-lg hover:bg-amber-50 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={!!milestones[item.key]}
              onChange={() => onToggle(item.key)}
              className="w-5 h-5 text-amber-600 rounded mt-0.5 shrink-0"
            />
            <div className="flex-1">
              <p className={`text-sm ${milestones[item.key] ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                {item.label}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{item.section}</p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
