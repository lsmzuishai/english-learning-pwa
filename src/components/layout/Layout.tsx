import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';

export function Layout() {
  return (
    <div className="flex min-h-screen bg-amber-50">
      <Sidebar />
      <main className="flex-1 pb-20 lg:pb-0 lg:ml-56 p-4 lg:p-6 pt-20 lg:pt-6">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
