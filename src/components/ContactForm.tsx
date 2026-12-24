'use client';

import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[6px] border border-[#cce9d0] bg-[#edf8ef] p-6 text-center">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white text-[#27703a]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-3 font-display text-lg font-bold text-[#1e4620]">
          Message received!
        </h3>
        <p className="mt-1 text-sm text-[#2f5e34]">
          Thank you, <strong>{name}</strong>. Our SokoHub support team has
          received your inquiry and will reply to <strong>{email}</strong>{' '}
          shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setName('');
            setEmail('');
            setSubject('');
            setMessage('');
            setSubmitted(false);
          }}
          className="mt-4 rounded-[4px] bg-[#27703a] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1f5b2e]"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block text-xs font-bold text-[#313133]"
          >
            Full name <span className="text-[#dc4b36]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Wanjiku"
            className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-xs font-bold text-[#313133]"
          >
            Email address <span className="text-[#dc4b36]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1 block text-xs font-bold text-[#313133]"
        >
          Subject <span className="font-normal text-[#88888d]">Optional</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Order inquiry, delivery question, product availability..."
          className="w-full rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1 block text-xs font-bold text-[#313133]"
        >
          Message <span className="text-[#dc4b36]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us how we can help..."
          className="w-full resize-y rounded-[4px] border border-[#dedee1] bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#313133] outline-none transition focus:border-[#f68b1e] focus:bg-white"
        />
      </div>

      {error && (
        <p role="alert" className="text-xs font-semibold text-[#b42318]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-[#f68b1e] px-6 text-sm font-bold text-white transition hover:bg-[#e07b15]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Send message
      </button>
    </form>
  );
}
