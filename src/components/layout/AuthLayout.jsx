import { Check, Landmark, LockKeyhole, ShieldCheck } from 'lucide-react';

export default function AuthLayout({ eyebrow, title, description, panelTitle, panelDescription, children }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid md:grid-cols-2">
          <section aria-labelledby="auth-heading" className="p-6 sm:p-10 lg:p-12">
            <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Landmark className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">{eyebrow}</p>
            <h1 id="auth-heading" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
            <p className="muted mt-3 text-sm leading-6">{description}</p>
            {children}
          </section>

          <aside className="relative hidden overflow-hidden bg-indigo-950 p-10 text-white md:flex md:flex-col md:justify-between lg:p-12">
            <div aria-hidden="true" className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />
            <div aria-hidden="true" className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-white/10" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold tracking-wide text-indigo-100">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" />
                BANKING, MADE CLEAR
              </span>
              <h2 className="mt-8 max-w-sm text-3xl font-bold leading-tight tracking-tight lg:text-4xl">{panelTitle}</h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-indigo-100/75">{panelDescription}</p>
            </div>

            <div className="relative mt-12 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-200">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Your account, your view</p>
                  <p className="mt-0.5 text-xs text-indigo-100/65">Everything in one simple dashboard</p>
                </div>
              </div>
              <ul className="mt-5 space-y-3 border-t border-white/10 pt-4 text-sm text-indigo-50/90">
                {['Check your account balances', 'Review recent transactions', 'Manage banking activity'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
