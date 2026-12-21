import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import FormField from '../../components/ui/FormField';
import { Alert } from '../../components/ui/States';
import AuthLayout from '../../components/layout/AuthLayout';

export default function LoginPage() {
  const { status, login, notice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);

  if (status === 'ready' || status === 'role-unresolved') return <Navigate to="/" replace />;

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const next = {};
    if (!email.trim()) next.email = 'Enter your email address.';
    if (!password) next.password = 'Enter your password.';
    setErrors(next);
    setServerError('');
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      await login(email.trim(), password);
      setPassword(''); // never keep the password in state after submitting
      navigate('/', { replace: true });
    } catch (err) {
      setPassword('');
      setServerError(err.status === 401 || err.status === 403 ? 'Email or password is incorrect.' : err.message);
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Log in to Banko"
      description="Sign in to view your accounts and manage your banking activity."
      panelTitle="A clearer view of your finances starts here."
      panelDescription="Keep your accounts and everyday banking activity easy to find, all from your Banko dashboard."
    >
      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        {location.state && location.state.message && <Alert tone="success">{location.state.message}</Alert>}
        {notice && <Alert tone="warning">{notice}</Alert>}
        <FormField label="Email address" id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} disabled={busy} />
        <FormField label="Password" id="login-password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} disabled={busy} />
        {serverError && <Alert tone="error">{serverError}</Alert>}
        {busy && (
          <div role="status" aria-live="polite" className="space-y-2">
            <p className="muted text-sm">Waiting for the backend to respond…</p>
            <div
              role="progressbar"
              aria-label="Login request progress"
              className="h-1.5 overflow-hidden rounded-full bg-indigo-100 dark:bg-slate-800"
            >
              <div className="login-progress-indicator h-full w-1/3 rounded-full bg-indigo-600 dark:bg-indigo-400" />
            </div>
          </div>
        )}
        <Alert tone="info">On your first login, the backend may take a little longer to start. Please wait while it loads.</Alert>
        <Button type="submit" loading={busy} className="w-full justify-between px-5 py-3">
          <span>Log in securely</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
      <p className="muted mt-6 text-center text-sm">
        New to Banko?{' '}
        <Link to="/register" className="font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-300 dark:hover:text-indigo-200">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
