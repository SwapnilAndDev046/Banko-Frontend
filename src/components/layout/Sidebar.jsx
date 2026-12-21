import { NavLink } from 'react-router-dom';
import { Building2, CreditCard, LayoutDashboard, PlusCircle, Receipt, UserCircle, Users } from 'lucide-react';

const NAV = {
  CUSTOMER: [
    { to: '/customer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/customer/transactions', label: 'Transactions', icon: Receipt },
    { to: '/customer/accounts/new', label: 'Open account', icon: PlusCircle },
    { to: '/customer/profile', label: 'Profile', icon: UserCircle },
  ],
  ADMIN: [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/customers', label: 'Customers', icon: Users },
    { to: '/admin/accounts', label: 'Accounts', icon: CreditCard },
    { to: '/admin/branches', label: 'Branches', icon: Building2 },
  ],
};

export default function Sidebar({ role, open, onNavigate }) {
  return (
    <nav
      aria-label={role === 'ADMIN' ? 'Admin' : 'Customer'}
      className={`${open ? 'block' : 'hidden'} w-full shrink-0 border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-900 lg:block lg:min-h-[calc(100vh-4.25rem)] lg:w-64 lg:border-b-0 lg:border-r lg:border-slate-200/80 lg:bg-white/60 lg:px-5 lg:py-8 lg:dark:border-slate-800 lg:dark:bg-slate-900/30`}
    >
      <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500">
        {role === 'ADMIN' ? 'Management' : 'Your banking'}
      </p>
      <ul className="space-y-1.5">
        {NAV[role].map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-indigo-700 text-white shadow-sm shadow-indigo-950/10 dark:bg-indigo-500'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                }`
              }
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
