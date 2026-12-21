import { useNavigate } from 'react-router-dom';
import { useAccounts } from '../../context/AccountsContext';
import { useAsync } from '../../hooks/useAsync';
import * as branchApi from '../../services/branchApi';
import CreateAccountForm from '../../components/forms/CreateAccountForm';
import { ErrorState, LoadingState } from '../../components/ui/States';
import PageHeader from '../../components/ui/PageHeader';

export default function CreateAccountPage() {
  const { refresh } = useAccounts();
  const navigate = useNavigate();
  const branches = useAsync(() => branchApi.listBranches(), []);

  async function created() {
    await refresh();
    navigate('/customer/dashboard');
  }

  return (
    <div className="space-y-6">
      <PageHeader eyebrow="Get started" title="Open an account" description="Choose a branch and set an initial deposit for your new account." />
      {branches.loading ? <LoadingState label="Loading branches…" />
        : branches.error ? <ErrorState message={branches.error} onRetry={branches.reload} />
        : <CreateAccountForm branches={branches.data || []} onCreated={created} />}
    </div>
  );
}
