'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { LogIn } from 'lucide-react';
import { signIn } from '@/lib/auth-client';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get('next') || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await signIn.email({
        email: email.trim(),
        password,
      });

      if (res.error) {
        setError(res.error.message || 'Invalid email or password.');
        setLoading(false);
        return;
      }

      router.push(nextUrl);
      router.refresh();
    } catch {
      setError('Unable to sign in right now. Please try again.');
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label
          htmlFor="login-email"
          className="mb-1 block text-xs font-bold text-[#313133]"
        >
          Email address
        </label>
        <input
          id="login-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white"
        />
      </div>

      <div>
        <div className="mb-1 flex items-center justify-between">
          <label
            htmlFor="login-password"
            className="text-xs font-bold text-[#313133]"
          >
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-[#bc5d00] hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <input
          id="login-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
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
        <LogIn className="h-4 w-4" aria-hidden="true" />
        {loading ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <main className="mx-auto flex max-w-[460px] flex-col justify-center px-4 py-12 sm:py-16">
      <div className="rounded-[6px] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] sm:p-8">
        <p className="text-[10px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
          Welcome back
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-[#313133]">
          Sign in to SokoHub
        </h1>
        <p className="mt-1 text-xs text-[#75757a]">
          Track your orders, manage your delivery details, and check out faster.
        </p>

        <Suspense fallback={<div className="mt-6 text-xs text-[#75757a]">Loading...</div>}>
          <LoginForm />
        </Suspense>

        <p className="mt-6 text-center text-xs text-[#75757a]">
          New to SokoHub?{' '}
          <Link
            href="/register"
            className="font-bold text-[#bc5d00] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
