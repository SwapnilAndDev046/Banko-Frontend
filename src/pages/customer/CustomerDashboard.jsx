import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAccounts } from '../../context/AccountsContext';
import { useAsync } from '../../hooks/useAsync';
import * as transactionApi from '../../services/transactionApi';
import AccountSwitcher from '../../components/banking/AccountSwitcher';
import AccountSummary from '../../components/banking/AccountSummary';
import TransactionTable from '../../components/banking/TransactionTable';
import DepositForm from '../../components/forms/DepositForm';
import TransferForm from '../../components/forms/TransferForm';
import { EmptyState, ErrorState, LoadingState } from '../../components/ui/States';
import PageHeader from '../../components/ui/PageHeader';

export default function CustomerDashboard() {
  const { accounts, selected, select, loading, error, refresh, version } = useAccounts();
  const number = selected ? selected.accountNumber : null;
  const history = useAsync(() => (number ? transactionApi.history(number) : Promise.resolve([])), [number, version]);

  if (loading && !accounts.length) return <LoadingState label="Loading your accounts…" />;
  if (error && !accounts.length) return <ErrorState message={error} onRetry={refresh} />;
  if (!selected) {
    return (
      <div className="card">
        <EmptyState title="You don't have an account yet">
          Open your first Banko account to start depositing and transferring money.
          <div className="mt-4"><Link to="/customer/accounts/new" className="btn btn-primary">Open an account</Link></div>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Customer dashboard" title="Your accounts" description="Review your account balances, make a deposit, or transfer money." />
      <AccountSwitcher accounts={accounts} selected={selected} onSelect={select} />
      <AccountSummary key={number} account={selected} />
      <div className="grid gap-6 lg:grid-cols-2">
        <DepositForm key={`d-${number}`} account={selected} onDone={refresh} />
        <TransferForm key={`t-${number}`} account={selected} onDone={refresh} />
      </div>
      <section className="card">
        <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h2 className="text-base font-bold">Recent activity</h2>
            <p className="muted mt-1 text-xs">The latest transactions on this account.</p>
          </div>
          <Link to="/customer/transactions" className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900 dark:text-indigo-300 dark:hover:text-indigo-200">See all <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        {history.loading ? <LoadingState label="Loading activity…" />
          : history.error ? <ErrorState message={history.error} onRetry={history.reload} />
          : <TransactionTable rows={history.data || []} limit={5} />}
      </section>
    </div>
  );
}
