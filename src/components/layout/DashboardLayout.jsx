import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Brand } from './AppNavbar';
import Sidebar from './Sidebar';
import StatusBadge from '../ui/StatusBadge';
import ThemeToggle from '../ui/ThemeToggle';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90">
        <div className="mx-auto flex h-[4.25rem] max-w-[90rem] items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <Brand />
          </div>
          <div className="flex items-center gap-2">
            <div className="mr-1 hidden items-center gap-3 border-r border-slate-200 pr-4 dark:border-slate-800 sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                {(user.name || user.email || 'U').charAt(0).toUpperCase()}
              </span>
              <span className="max-w-40 truncate text-sm font-semibold">{user.name || user.email}</span>
              <StatusBadge label={user.role} />
            </div>
            <ThemeToggle />
            <button className="btn btn-secondary" onClick={() => { logout(); navigate('/'); }}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto flex max-w-[90rem] flex-col lg:min-h-[calc(100vh-4.25rem)] lg:flex-row">
        <Sidebar role={user.role} open={open} onNavigate={() => setOpen(false)} />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
