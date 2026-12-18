import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';
import FormField from '../../components/ui/FormField';
import { Alert } from '../../components/ui/States';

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
    <div className="auth-page relative isolate mx-auto max-w-md px-4 py-12 sm:py-16">
      <h1 className="text-2xl font-bold">Log in to Banko</h1>
      <form onSubmit={submit} noValidate className="card mt-6 space-y-4 p-6">
        <Alert tone="info">On your first login, the backend may take a little longer to start. Please wait while it loads.</Alert>
        {location.state && location.state.message && <Alert tone="success">{location.state.message}</Alert>}
        {notice && <Alert tone="warning">{notice}</Alert>}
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
        <FormField label="Email" id="login-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} disabled={busy} />
        <FormField label="Password" id="login-password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} error={errors.password} disabled={busy} />
        {serverError && <Alert tone="error">{serverError}</Alert>}
        <Button type="submit" loading={busy} className="w-full">Log in</Button>
      </form>
      <p className="muted mt-4 text-sm">
        New to Banko? <Link to="/register" className="font-semibold text-indigo-600 underline dark:text-indigo-400">Register now</Link>
      </p>
    </div>
  );
}
