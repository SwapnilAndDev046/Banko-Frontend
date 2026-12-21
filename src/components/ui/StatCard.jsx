export default function StatCard({ label, value, hint, icon: Icon }) {
  return (
    <div className="card p-5 transition-shadow hover:shadow-md sm:p-6">
      <div className="flex items-center justify-between">
        <p className="muted text-sm font-semibold">{label}</p>
        {Icon && <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"><Icon className="h-5 w-5" aria-hidden="true" /></span>}
      </div>
      <p className="mt-5 text-3xl font-extrabold tracking-tight tabular-nums">{value}</p>
      {hint && <p className="muted mt-2 text-xs leading-5">{hint}</p>}
    </div>
  );
}
