import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, BookOpen, CalendarCheck, BarChart3, Wrench, Menu, X, GraduationCap } from 'lucide-react';

const navItems = [
  { to: '/', label: '今日', icon: Home },
  { to: '/plan', label: '计划', icon: BookOpen },
  { to: '/checkin', label: '打卡', icon: CalendarCheck },
  { to: '/progress', label: '进度', icon: BarChart3 },
  { to: '/tools', label: '工具', icon: Wrench },
];

export function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* 移动端顶部栏 */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 bg-amber-600 text-white flex items-center justify-between px-4 z-50">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-amber-100" />
          <span className="font-semibold text-sm">英语学习计划</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-md hover:bg-amber-700"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* 移动端遮罩和菜单 */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <nav className="absolute top-14 left-0 right-0 bg-amber-600 text-white py-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-5 py-3 text-sm transition-colors ${
                    isActive
                      ? 'bg-amber-700 border-l-4 border-amber-200 text-white'
                      : 'text-amber-100 hover:bg-amber-700 hover:text-white border-l-4 border-transparent'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      {/* 桌面端侧边栏 */}
      <aside className="hidden lg:flex w-56 bg-amber-600 text-white flex-col min-h-screen fixed left-0 top-0">
        <div className="p-5 border-b border-amber-700 flex items-center gap-3">
          <GraduationCap className="w-7 h-7 text-amber-100" />
          <h1 className="text-lg font-semibold tracking-wide">英语学习计划</h1>
        </div>
        <nav className="flex-1 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-5 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-amber-700 border-l-4 border-amber-200 text-white'
                    : 'text-amber-100 hover:bg-amber-700 hover:text-white border-l-4 border-transparent'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 text-xs text-amber-200 border-t border-amber-700 text-center">
          精确执行版 · 钟道隆逆向法
        </div>
      </aside>
    </>
  );
}
