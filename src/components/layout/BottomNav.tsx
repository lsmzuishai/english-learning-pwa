import { NavLink } from 'react-router-dom';
import { Home, BookOpen, CalendarCheck, BarChart3, Wrench } from 'lucide-react';

const navItems = [
  { to: '/', label: '今日', icon: Home },
  { to: '/plan', label: '计划', icon: BookOpen },
  { to: '/checkin', label: '打卡', icon: CalendarCheck },
  { to: '/progress', label: '进度', icon: BarChart3 },
  { to: '/tools', label: '工具', icon: Wrench },
];

export function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-amber-100 flex items-center justify-around z-40">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-0.5 w-full h-full text-xs transition-colors ${
              isActive ? 'text-amber-600 font-medium' : 'text-gray-500'
            }`
          }
        >
          <item.icon className="w-5 h-5" />
          <span>{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
