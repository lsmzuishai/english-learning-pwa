import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { planContent } from '../data/planContent';
import { StageCard } from '../components/plan/StageCard';
import type { PlanSection } from '../types';

function flattenSections(sections: PlanSection[]): PlanSection[] {
  const result: PlanSection[] = [];
  for (const s of sections) {
    result.push(s);
    if (s.children) result.push(...flattenSections(s.children));
  }
  return result;
}

export function PlanReader() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return planContent;
    const lower = query.toLowerCase();
    const all = flattenSections(planContent);
    return all.filter(
      (s) =>
        s.title.toLowerCase().includes(lower) ||
        (s.content?.toLowerCase().includes(lower) ?? false) ||
        s.tables?.some((t) =>
          t.headers.some((h) => h.toLowerCase().includes(lower)) ||
          t.rows.some((r) => r.some((c) => c.toLowerCase().includes(lower)))
        )
    );
  }, [query]);

  return (
    <div className="space-y-4">
      <div className="sticky top-0 z-10 bg-amber-50/95 backdrop-blur py-2 -mx-4 px-4 lg:-mx-6 lg:px-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">学习计划全文</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索计划内容..."
            className="input pl-9"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-500 py-8">没有找到匹配内容</p>
        ) : (
          filtered.map((section) => <StageCard key={section.id} section={section} depth={0} />)
        )}
      </div>
    </div>
  );
}
