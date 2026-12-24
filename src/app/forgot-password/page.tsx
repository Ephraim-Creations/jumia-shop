'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Mail } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your account email address.');
      return;
    }

    setLoading(true);
    try {
      const redirectTo = `${window.location.origin}/reset-password`;
      const res = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo,
      });

      if (res.error) {
        setError(res.error.message || 'Could not send reset email.');
        setLoading(false);
        return;
      }

      setSent(true);
    } catch {
      setError('Unable to process your request right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex max-w-[460px] flex-col justify-center px-4 py-12 sm:py-16">
      <div className="rounded-[6px] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] sm:p-8">
        <p className="text-[10px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
          Account Recovery
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-[#313133]">
          Reset your password
        </h1>

        {sent ? (
          <div className="mt-5 rounded-[6px] border border-[#cce9d0] bg-[#edf8ef] p-5 text-center">
            <CheckCircle2 className="mx-auto h-9 w-9 text-[#27703a]" />
            <h2 className="mt-2 font-display text-base font-bold text-[#1e4620]">
              Check your inbox
            </h2>
            <p className="mt-1 text-xs text-[#2f5e34]">
              If an account exists for <strong>{email}</strong>, we&apos;ve sent
              a password reset link. Check your inbox (and spam folder).
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block rounded-[4px] bg-[#27703a] px-4 py-2 text-xs font-bold text-white hover:bg-[#1f5b2e]"
            >
              Back to Sign In
            </Link>
          </div>
        ) : (
          <>
            <p className="mt-1 text-xs text-[#75757a]">
              Enter your email address and we&apos;ll send you a secure link to
              reset your password.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="forgot-email"
                  className="mb-1 block text-xs font-bold text-[#313133]"
                >
                  Email address
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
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
                <Mail className="h-4 w-4" aria-hidden="true" />
                {loading ? 'Sending link...' : 'Send Reset Link'}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-[#75757a]">
              Remembered your password?{' '}
              <Link
                href="/login"
                className="font-bold text-[#bc5d00] hover:underline"
              >
                Sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </main>
  );
}
