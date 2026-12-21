import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import StatusBadge from '../ui/StatusBadge';
import Button from '../ui/Button';
import { Alert } from '../ui/States';
import { formatCurrency } from '../../utils/formatCurrency';
import * as accountApi from '../../services/accountApi';

// The account list DTO supplies a numeric balance. The separate balance endpoint
// returns plain text, so the user can request a fresh server-side balance check.
export default function AccountSummary({ account }) {
  const [checking, setChecking] = useState(false);
  const [balanceMessage, setBalanceMessage] = useState('');
  const [error, setError] = useState('');

  async function checkBalance() {
    if (checking) return;
    setChecking(true);
    setError('');
    setBalanceMessage('');
    try {
      const response = await accountApi.balanceMessage(account.accountNumber);
      setBalanceMessage(typeof response === 'string' ? response : JSON.stringify(response));
    } catch (err) {
      setError(err.message || 'Unable to check this balance.');
    } finally {
      setChecking(false);
    }
  }

  return (
    <section aria-label="Selected account" className="card overflow-hidden">
      <div className="bg-gradient-to-br from-indigo-700 to-indigo-950 px-5 py-6 text-white sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-100/75">Account</p>
            <p className="mt-1 font-semibold tabular-nums">{account.accountNumber}</p>
          </div>
          <StatusBadge label={account.status} />
        </div>
        <p className="mt-7 text-sm text-indigo-100/75">Available balance</p>
        <p className="mt-1 text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">{formatCurrency(account.balance)}</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7">
        <p className="muted text-xs">Branch ID <span className="font-semibold text-slate-700 dark:text-slate-200">{account.branchId ?? '—'}</span></p>
        <Button variant="secondary" onClick={checkBalance} loading={checking}>
          {!checking && <RefreshCw className="h-4 w-4" aria-hidden="true" />}
          Refresh balance
        </Button>
      </div>
      {(balanceMessage || error) && (
        <div className="space-y-3 px-5 pb-5 sm:px-7">
          {balanceMessage && <Alert tone="success">{balanceMessage}</Alert>}
          {error && <Alert tone="error">{error}</Alert>}
        </div>
      )}
    </section>
  );
}
