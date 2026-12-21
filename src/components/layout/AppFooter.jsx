export default function AppFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-extrabold tracking-tight">Banko<span className="text-indigo-700 dark:text-indigo-300">.</span></p>
          <p className="muted mt-1 max-w-xl text-xs">A clearer view of your accounts and everyday banking activity.</p>
        </div>
        <p className="muted text-xs">Simple tools for your everyday banking.</p>
      </div>
    </footer>
  );
}
