'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { UserPlus } from 'lucide-react';
import { signUp } from '@/lib/auth-client';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || password.length < 8) {
      setError(
        'Please enter your full name, a valid email, and a password of at least 8 characters.'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        callbackURL: '/verify-email',
      });

      if (res.error) {
        setError(res.error.message || 'Could not create account.');
        setLoading(false);
        return;
      }

      router.push('/dashboard?welcome=1');
      router.refresh();
    } catch {
      setError('Something went wrong while creating your account.');
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto flex max-w-[460px] flex-col justify-center px-4 py-12 sm:py-16">
      <div className="rounded-[6px] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.05)] sm:p-8">
        <p className="text-[10px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
          Get started
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-[#313133]">
          Create your SokoHub account
        </h1>
        <p className="mt-1 text-xs text-[#75757a]">
          We&apos;ll send a confirmation link to your email so you can receive
          order receipts.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="register-name"
              className="mb-1 block text-xs font-bold text-[#313133]"
            >
              Full name
            </label>
            <input
              id="register-name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Wanjiku"
              className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white"
            />
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-1 block text-xs font-bold text-[#313133]"
            >
              Email address
            </label>
            <input
              id="register-email"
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
            <label
              htmlFor="register-password"
              className="mb-1 block text-xs font-bold text-[#313133]"
            >
              Password <span className="font-normal text-[#88888d]">(min 8 characters)</span>
            </label>
            <input
              id="register-password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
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
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#75757a]">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-bold text-[#bc5d00] hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
