'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, KeyRound } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!token) {
      setError('Invalid or missing reset token. Please request a new reset link.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = await authClient.resetPassword({
        newPassword: password,
        token,
      });

      if (res.error) {
        setError(res.error.message || 'Could not reset password.');
        setLoading(false);
        return;
      }

      setDone(true);
    } catch {
      setError('Unable to reset password right now.');
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="mt-5 rounded-[6px] border border-[#cce9d0] bg-[#edf8ef] p-5 text-center">
        <CheckCircle2 className="mx-auto h-9 w-9 text-[#27703a]" />
        <h2 className="mt-2 font-display text-base font-bold text-[#1e4620]">
          Password updated!
        </h2>
        <p className="mt-1 text-xs text-[#2f5e34]">
          You can now sign in with your new password.
        </p>
        <Link
          href="/login"
          className="mt-4 inline-block rounded-[4px] bg-[#f68b1e] px-5 py-2 text-xs font-bold text-white hover:bg-[#e07b15]"
        >
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label
          htmlFor="new-password"
          className="mb-1 block text-xs font-bold text-[#313133]"
        >
          New password
        </label>
        <input
          id="new-password"
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 8 characters"
          className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white"
        />
      </div>

      <div>
        <label
          htmlFor="confirm-password"
          className="mb-1 block text-xs font-bold text-[#313133]"
        >
          Confirm new password
        </label>
        <input
          id="confirm-password"
          type="password"
          required
          minLength={8}
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Repeat your new password"
          className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-[4px] bg-[#fef3f2] px-3 py-2 text-xs font-semibold text-[#b42318]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-[#f68b1e] text-sm font-bold text-white transition hover:bg-[#e07b15] disabled:opacity-60"
      >
        <KeyRound className="h-4 w-4" aria-hidden="true" />
        {loading ? 'Updating...' : 'Update Password'}
      </button>
    </form>
  );
}

export default function ResetPasswordPage() {
  return (
    <main className="mx-auto flex max-w-[460px] flex-col justify-center px-4 py-12 sm:py-16">
      <div className="rounded-[6px] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] sm:p-8">
        <p className="text-[10px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
          New Password
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-[#313133]">
          Choose a new password
        </h1>
        <Suspense fallback={<div className="mt-6 text-xs text-[#75757a]">Loading...</div>}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </main>
  );
}
