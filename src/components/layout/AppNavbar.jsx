import { Link, useNavigate } from 'react-router-dom';
import { Landmark, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../ui/ThemeToggle';

export function Brand() {
  return (
    <Link to="/" className="group flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-tight">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-700 text-white shadow-sm shadow-indigo-950/15 transition-transform group-hover:scale-105 dark:bg-indigo-500">
        <Landmark className="h-[18px] w-[18px]" aria-hidden="true" />
      </span>
      <span>Banko<span className="text-indigo-700 dark:text-indigo-300">.</span></span>
    </Link>
  );
}

// Guests see public navigation only. A token without a resolved role is not treated as a guest.
export default function AppNavbar() {
  const { status, user, logout } = useAuth();
  const navigate = useNavigate();
  const signedIn = status === 'ready' && user;
  const roleUnresolved = status === 'role-unresolved';
  const guest = status === 'guest';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Brand />
        <nav aria-label="Main" className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          {guest && (
            <>
              <a href="/#features" className="muted hidden rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-slate-100 hover:text-slate-950 dark:hover:bg-slate-800 dark:hover:text-white md:block">Features</a>
              <a href="/#how-it-works" className="muted hidden rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:bg-slate-100 hover:text-slate-950 dark:hover:bg-slate-800 dark:hover:text-white md:block">How it works</a>
            </>
          )}
          <ThemeToggle />
          {signedIn ? (
            <>
              <Link className="btn btn-secondary px-2.5 py-2 text-xs sm:px-4 sm:text-sm" to={user.role === 'ADMIN' ? '/admin/dashboard' : '/customer/dashboard'}>Dashboard</Link>
              <button className="btn btn-secondary px-2.5 py-2 text-xs sm:px-4 sm:text-sm" onClick={() => { logout(); navigate('/'); }}>
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Log out</span>
              </button>
            </>
          ) : roleUnresolved ? (
            <button className="btn btn-secondary px-2.5 py-2 text-xs sm:px-4 sm:text-sm" onClick={() => { logout(); navigate('/'); }}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Log out</span>
            </button>
          ) : (
            <>
              <Link className="btn btn-secondary px-2.5 py-2 text-xs sm:px-4 sm:text-sm" to="/login">Login</Link>
              <Link className="btn btn-primary px-2.5 py-2 text-xs sm:px-4 sm:text-sm" to="/register">Register Now</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
