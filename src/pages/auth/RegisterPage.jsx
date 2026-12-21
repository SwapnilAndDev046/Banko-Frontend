import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as authApi from '../../services/authApi';
import Button from '../../components/ui/Button';
import FormField from '../../components/ui/FormField';
import { Alert } from '../../components/ui/States';
import AuthLayout from '../../components/layout/AuthLayout';

// Customer registration only. SignupRequestDto has no role, and neither does this form.
export default function RegisterPage() {
  const { status } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phoneNumber: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [busy, setBusy] = useState(false);

  if (status === 'ready' || status === 'role-unresolved') return <Navigate to="/" replace />;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^\+?[0-9\s-]{7,15}$/.test(form.phoneNumber.trim())) next.phoneNumber = 'Enter a valid phone number.';
    if (form.password.length < 8) next.password = 'Use at least 8 characters.';
    setErrors(next);
    setServerError('');
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      await authApi.register({ name: form.name.trim(), email: form.email.trim(), phoneNumber: form.phoneNumber.trim(), password: form.password });
      setForm((f) => ({ ...f, password: '' }));
      navigate('/login', { replace: true, state: { message: 'Your Banko account was created. Log in to continue.' } });
    } catch (err) {
      setForm((f) => ({ ...f, password: '' }));
      setServerError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      eyebrow="Get started"
      title="Create your Banko account"
      description="A few details are all you need to get started."
      panelTitle="Banking basics, all in one place."
      panelDescription="Create your customer profile, then sign in to keep your accounts and activity together."
    >
      <form onSubmit={submit} noValidate className="mt-8 space-y-5">
        {busy && (
          <div role="status" aria-live="polite" className="space-y-2">
            <p className="muted text-sm">Waiting for the backend to respond…</p>
            <div
              role="progressbar"
              aria-label="Registration request progress"
              className="h-1.5 overflow-hidden rounded-full bg-indigo-100 dark:bg-slate-800"
            >
              <div className="login-progress-indicator h-full w-1/3 rounded-full bg-indigo-600 dark:bg-indigo-400" />
            </div>
          </div>
        )}
        <FormField label="Full name" id="reg-name" autoComplete="name" placeholder="Your full name" value={form.name} onChange={set('name')} error={errors.name} disabled={busy} />
        <FormField label="Email address" id="reg-email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} error={errors.email} disabled={busy} />
        <FormField label="Phone number" id="reg-phone" type="tel" autoComplete="tel" placeholder="+1 555 0100" value={form.phoneNumber} onChange={set('phoneNumber')} error={errors.phoneNumber} disabled={busy} />
        <FormField label="Password" id="reg-password" type="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={set('password')} error={errors.password} hint="At least 8 characters." disabled={busy} />
        {serverError && <Alert tone="error">{serverError}</Alert>}
        <Button type="submit" loading={busy} className="w-full justify-between px-5 py-3">
          <span>Create account</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
      <p className="muted mt-6 text-center text-sm">
        Already registered? <Link to="/login" className="font-semibold text-indigo-700 hover:text-indigo-800 dark:text-indigo-300 dark:hover:text-indigo-200">Log in</Link>
      </p>
    </AuthLayout>
  );
}
