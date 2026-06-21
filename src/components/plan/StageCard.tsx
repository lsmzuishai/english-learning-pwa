import { useState } from 'react';
import type { PlanSection, PlanTable } from '../../types';

function renderText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    const boldParts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={idx} className="mb-2 last:mb-0 leading-relaxed">
        {boldParts.map((part, pidx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={pidx} className="font-semibold text-amber-800">{part.slice(2, -2)}</strong>;
          }
          return <span key={pidx}>{part}</span>;
        })}
      </p>
    );
  });
}

function TableView({ table }: { table: PlanTable }) {
  return (
    <div className="overflow-x-auto -mx-2 px-2 my-3">
      <table className="min-w-full text-sm border-collapse">
        <thead>
          <tr className="bg-amber-100">
            {table.headers.map((h, i) => (
              <th key={i} className="text-left px-3 py-2 font-semibold text-amber-900 border border-amber-200">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ridx) => (
            <tr key={ridx} className="even:bg-amber-50/50">
              {row.map((cell, cidx) => (
                <td key={cidx} className="px-3 py-2 border border-amber-200 text-gray-700 whitespace-pre-wrap">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-slate-800 text-slate-100 text-xs p-3 rounded-lg overflow-x-auto my-3 leading-relaxed">
      <code>{code}</code>
    </pre>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="my-3 space-y-1">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
          <span className="w-4 h-4 mt-0.5 border-2 border-amber-400 rounded shrink-0"></span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionContent({ section }: { section: PlanSection }) {
  return (
    <div className="mt-2">
      {section.content && (
        <div className="text-sm text-gray-700">{renderText(section.content)}</div>
      )}
      {section.tables?.map((table, idx) => <TableView key={idx} table={table} />)}
      {section.codeBlocks?.map((code, idx) => <CodeBlock key={idx} code={code} />)}
      {section.checklists && <Checklist items={section.checklists} />}
    </div>
  );
}

export function StageCard({ section, depth = 0 }: { section: PlanSection; depth?: number }) {
  const hasChildren = section.children && section.children.length > 0;
  const [open, setOpen] = useState(depth < 1);

  const headingClass =
    depth === 0
      ? 'text-lg font-bold text-amber-900'
      : depth === 1
      ? 'text-base font-semibold text-gray-800'
      : 'text-sm font-medium text-gray-700';

  return (
    <div className={`${depth === 0 ? 'card mb-3' : 'mb-2'}`}>
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between text-left ${depth === 0 ? 'pb-3 border-b border-amber-100' : 'py-2'}`}
      >
        <h3 className={headingClass}>{section.title}</h3>
        {hasChildren && (
          <span className="text-amber-600">{open ? '▼' : '▶'}</span>
        )}
      </button>

      {open && (
        <>
          <SectionContent section={section} />
          {hasChildren && (
            <div className={`${depth === 0 ? 'mt-3 pl-2 border-l-2 border-amber-200 space-y-3' : 'mt-2 space-y-2'}`}>
              {section.children!.map((child) => (
                <StageCard key={child.id} section={child} depth={depth + 1} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
