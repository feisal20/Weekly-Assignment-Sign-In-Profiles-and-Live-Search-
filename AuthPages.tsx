import { useState, type FormEvent } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthProvider';
function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const { user, login, register } = useAuth(); const navigate = useNavigate(); const location = useLocation();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/profile" replace />;
  async function submit(event: FormEvent) { event.preventDefault(); setError(''); setBusy(true); try { if (mode === 'login') await login(email, password); else await register(name, email, password); const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname; navigate(from || '/profile', { replace: true }); } catch (err) { setError(err instanceof Error ? err.message : 'Something went wrong.'); } finally { setBusy(false); } }
  return <section className="auth-card"><span className="eyebrow">COMMONPLACE ACCOUNT</span><h1>{mode === 'login' ? 'Welcome back.' : 'Find your people.'}</h1><p>{mode === 'login' ? 'Sign in to continue to your communities.' : 'Create an account and join the conversation.'}</p>
    <form className="stacked-form" onSubmit={submit}>{mode === 'register' && <label>Full name<input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>}<label>Email address<input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label><label>Password<input required minLength={6} type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="primary-button full-button" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}</button></form>
    <p className="auth-switch">{mode === 'login' ? 'New to commonplace?' : 'Already have an account?'} <Link to={mode === 'login' ? '/register' : '/login'}>{mode === 'login' ? 'Create an account' : 'Sign in'}</Link></p><small className="demo-note">Demo mode: accounts are stored in this browser. Connect a backend before production use.</small>
  </section>;
}
export function LoginPage() { return <AuthForm mode="login" />; }
export function RegisterPage() { return <AuthForm mode="register" />; }
