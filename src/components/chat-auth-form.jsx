'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function ChatAuthForm({ initialError = '' }) {
  const router = useRouter();
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [loginMethod, setLoginMethod] = useState('password'); // 'password' | 'otp'
  const [otpRequested, setOtpRequested] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState(initialError);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [otp, setOtp] = useState('');

  const isDbUnavailableError =
    error.toLowerCase().includes('database connection failed') ||
    error.toLowerCase().includes('mongodb dns/network');

  function switchMode(nextMode) {
    setMode(nextMode);
    setOtpRequested(false);
    setOtp('');
    setError('');
    setMessage('');
  }

  async function handlePasswordLogin(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch('/api/chat/auth/login-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setError(data.error || 'Invalid email or password.');
        return;
      }
      router.push('/chat');
      router.refresh();
    } catch {
      setError('Could not login. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function handleRequestOtp(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch('/api/chat/auth/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          name: mode === 'signup' ? name : '',
          email,
          password: mode === 'signup' ? password : '',
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setError(data.error || 'Failed to send OTP.');
        return;
      }
      setOtpRequested(true);
      setMessage(data.message || 'Verification code sent. Check your email.');
    } catch {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function handleVerifyOtp(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch('/api/chat/auth/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setError(data.error || 'OTP verification failed.');
        return;
      }
      router.push('/chat');
      router.refresh();
    } catch {
      setError('OTP verification failed. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function handleResetPassword(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const response = await fetch('/api/chat/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, newPassword }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setError(data.error || 'Could not reset password.');
        return;
      }
      router.push('/chat');
      router.refresh();
    } catch {
      setError('Could not reset password. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  const onSubmit =
    mode === 'login' && loginMethod === 'password'
      ? handlePasswordLogin
      : mode === 'forgot' && otpRequested
        ? handleResetPassword
        : otpRequested
          ? handleVerifyOtp
          : handleRequestOtp;

  return (
    <Card className="w-full max-w-md overflow-hidden rounded-2xl border-[#8400ff]/25 shadow-[0_24px_60px_-28px_rgba(132,0,255,0.35)]">
      <div className="h-1 bg-gradient-to-r from-[#6366f1] via-[#8400ff] to-[#d400ff]" />
      <CardHeader className="pb-4">
        <div className="mb-2 flex items-center gap-2.5">
          <img src="/favico.png" alt="Logo" className="h-9 w-9 rounded-xl border border-[#8400ff]/30" />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">AI, Full-Stack & ML Engineer</p>
            <CardTitle className="text-lg">Private Chat Access</CardTitle>
          </div>
        </div>
        <CardDescription>
          Protected with salted <span className="font-medium text-foreground">scrypt</span> password hashing, OTP verification, and <span className="font-medium text-foreground">AES-256-GCM</span> message encryption at rest.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-muted/60 p-1">
          {[
            ['login', 'Login'],
            ['signup', 'Signup'],
            ['forgot', 'Reset'],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              disabled={busy}
              onClick={() => switchMode(key)}
              className={`rounded-lg py-2 text-xs font-semibold transition-all ${
                mode === key
                  ? 'brand-gradient text-white shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {mode === 'login' && (
          <div className="flex items-center justify-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => {
                setLoginMethod('password');
                setOtpRequested(false);
                setError('');
              }}
              className={`inline-flex items-center gap-1 font-medium transition-colors ${
                loginMethod === 'password' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Lock className="h-3.5 w-3.5" /> Password
            </button>
            <span className="text-border">|</span>
            <button
              type="button"
              onClick={() => {
                setLoginMethod('otp');
                setOtpRequested(false);
                setError('');
              }}
              className={`inline-flex items-center gap-1 font-medium transition-colors ${
                loginMethod === 'otp' ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Mail className="h-3.5 w-3.5" /> Email OTP
            </button>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-3">
          {mode === 'signup' && (
            <Input
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              disabled={busy || otpRequested}
            />
          )}

          <Input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={busy || otpRequested}
          />

          {mode === 'login' && loginMethod === 'password' && (
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={busy}
            />
          )}

          {mode === 'signup' && !otpRequested && (
            <Input
              type="password"
              placeholder="Create password (min 8 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              disabled={busy}
            />
          )}

          {otpRequested && (
            <Input
              placeholder="6-digit OTP code"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              minLength={6}
              maxLength={6}
              inputMode="numeric"
              pattern="[0-9]{6}"
              disabled={busy}
            />
          )}

          {mode === 'forgot' && otpRequested && (
            <Input
              type="password"
              placeholder="New password (min 8 characters)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              minLength={8}
              disabled={busy}
            />
          )}

          {error && <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>}

          {isDbUnavailableError && (
            <div className="space-y-1 rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-900 dark:text-amber-200">
              <p className="font-medium">Database is temporarily unreachable.</p>
              <p>Verify MongoDB Atlas Network Access and restart the server.</p>
            </div>
          )}

          {message && <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-700 dark:text-emerald-300">{message}</p>}

          <Button type="submit" className="button-primary w-full text-white" disabled={busy}>
            {busy
              ? 'Please wait...'
              : mode === 'login' && loginMethod === 'password'
                ? 'Login Securely'
                : mode === 'forgot' && otpRequested
                  ? 'Reset Password & Login'
                  : otpRequested
                    ? 'Verify OTP'
                    : mode === 'forgot'
                      ? 'Send Reset OTP'
                      : mode === 'signup'
                        ? 'Send Verification OTP'
                        : 'Send Login OTP'}
          </Button>

          {mode === 'login' && (
            <button
              type="button"
              onClick={() => switchMode('forgot')}
              className="mx-auto flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              <KeyRound className="h-3 w-3" /> Forgot password?
            </button>
          )}

          {otpRequested && (
            <Button
              type="button"
              variant="ghost"
              className="w-full text-xs"
              disabled={busy}
              onClick={() => {
                setOtpRequested(false);
                setOtp('');
                setMessage('');
                setError('');
              }}
            >
              Change email or mode
            </Button>
          )}
        </form>

        <p className="flex items-center justify-center gap-1.5 pt-1 text-[10px] text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" />
          Protected by scrypt hashing &amp; AES-256-GCM encryption
        </p>
      </CardContent>
    </Card>
  );
}
