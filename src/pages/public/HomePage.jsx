import { Link } from 'react-router-dom';
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CreditCard,
  Eye,
  ReceiptText,
  ShieldCheck,
  Wallet,
} from 'lucide-react';

const FEATURES = [
  { icon: Wallet, title: 'Accounts at a glance', text: 'See your account balances and status together in one clear view.' },
  { icon: ReceiptText, title: 'Activity, made clear', text: 'Review recorded account activity with dates and reference details.' },
  { icon: ArrowLeftRight, title: 'Everyday banking', text: 'Make deposits and transfer money between supported accounts.' },
];

const STEPS = [
  { title: 'Create your account', text: 'Register with your name, email, phone number and a password.' },
  { title: 'Sign in to Banko', text: 'Use your credentials to open your personal banking dashboard.' },
  { title: 'Manage your activity', text: 'View accounts, make deposits and transfer money where supported.' },
];

// Fully static and public: it never calls a protected backend endpoint.
export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50 dark:border-slate-800 dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950/40">
        <div aria-hidden="true" className="absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-indigo-200/30 blur-3xl dark:bg-indigo-500/10" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-indigo-800 dark:border-indigo-400/20 dark:bg-slate-900/70 dark:text-indigo-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Banking, made clear
            </p>
            <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              A better view of your <span className="text-indigo-700 dark:text-indigo-300">everyday banking.</span>
            </h1>
            <p className="muted mt-6 max-w-lg text-base leading-7 sm:text-lg">
              Keep your accounts, balances and transaction activity together in one simple place with Banko.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn btn-primary px-5 py-3">
                Get started <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/login" className="btn btn-secondary px-5 py-3">Sign in</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /> Clear account overview</span>
              <span className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /> Simple activity tracking</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div aria-hidden="true" className="absolute -inset-5 rounded-[2rem] bg-indigo-200/30 blur-2xl dark:bg-indigo-500/10" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-2xl shadow-indigo-950/10 dark:border-slate-700 dark:bg-slate-900 sm:p-7">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5 dark:border-slate-800">
                <div>
                  <p className="text-sm font-bold">Your Banko overview</p>
                  <p className="muted mt-1 text-xs">A snapshot of your banking activity</p>
                </div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-5 rounded-2xl bg-gradient-to-br from-indigo-700 to-indigo-950 p-5 text-white sm:p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-indigo-100/75">ACCOUNT OVERVIEW</p>
                    <p className="mt-3 text-3xl font-bold tracking-tight">Your accounts</p>
                    <p className="mt-1 text-sm text-indigo-100/75">All in one place</p>
                  </div>
                  <Wallet className="h-6 w-6 text-indigo-100/80" aria-hidden="true" />
                </div>
                <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-4 text-xs text-indigo-100/80">
                  <span>ACCOUNT OVERVIEW</span>
                  <span className="tracking-[0.2em]">•••• ••••</span>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"><ArrowDownLeft className="h-4 w-4" aria-hidden="true" /></span>
                    <div><p className="text-sm font-semibold">Deposits</p><p className="muted text-xs">Account activity</p></div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300"><ReceiptText className="h-4 w-4" aria-hidden="true" /></span>
                    <div><p className="text-sm font-semibold">Recent activity</p><p className="muted text-xs">Dates and references</p></div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Eye className="h-4 w-4" aria-hidden="true" />
                Sign in to view your account information
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg dark:border-slate-700 dark:bg-slate-900 sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300"><ShieldCheck className="h-5 w-5" aria-hidden="true" /></span>
              <div><p className="text-xs font-bold">Your accounts</p><p className="muted text-[11px]">One clear overview</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-700 dark:text-indigo-300">The Banko experience</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Your banking essentials, together.</h2>
            <p className="muted mt-3 text-base leading-7">A focused workspace for the things you do with your accounts every day.</p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="card group p-6 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${index === 1 ? 'bg-sky-50 text-sky-700 dark:bg-sky-500/10 dark:text-sky-300' : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300'}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold tracking-tight">{title}</h3>
                <p className="muted mt-2 text-sm leading-6">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 border-y border-slate-200 bg-white/70 px-4 py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-700 dark:text-indigo-300">Get started</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Simple from the first step.</h2>
            <p className="muted mt-3 max-w-md text-sm leading-6">Create your profile, sign in, and get to know your account activity.</p>
            <Link to="/register" className="btn btn-primary mt-6">Create your account <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <ol className="space-y-3">
            {STEPS.map(({ title, text }, index) => (
              <li key={title} className="card flex gap-4 p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white dark:bg-indigo-500">{String(index + 1).padStart(2, '0')}</span>
                <div><h3 className="font-bold">{title}</h3><p className="muted mt-1 text-sm leading-6">{text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
