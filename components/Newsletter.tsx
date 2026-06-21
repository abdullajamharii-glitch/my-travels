'use client';

import { useState } from 'react';
import { Mail, Gift, ArrowRight, CheckCircle } from 'lucide-react';

interface NewsletterProps {
  variant?: 'default' | 'compact';
}

export default function Newsletter({ variant = 'default' }: NewsletterProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate API call
    await new Promise(r => setTimeout(r, 1000));
    setSubmitted(true);
    setLoading(false);
  };

  if (variant === 'compact') {
    return (
      <div className="bg-amber-50 dark:bg-gray-800 rounded-2xl p-6">
        <h3 className="font-serif font-semibold text-lg text-gray-900 dark:text-white mb-1"
          style={{ fontFamily: "'Playfair Display', serif" }}>
          Join the journey
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          New travel guides, every week.
        </p>
        {submitted ? (
          <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
            <CheckCircle size={16} />
            <span>You're in! Check your inbox.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email"
              required
              className="flex-1 min-w-0 px-3 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#c1440e]"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-[#c1440e] text-white text-sm font-medium rounded-lg hover:bg-[#a33a0c] transition-colors"
            >
              {loading ? '...' : 'Join'}
            </button>
          </form>
        )}
      </div>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-br from-[#c1440e] via-[#a33a0c] to-[#8b2e08] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/20 mb-6">
          <Gift size={26} className="text-white" />
        </div>

        <h2
          className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Get My Free Travel Planning Kit
        </h2>
        <p className="text-lg text-white/80 mb-3">
          Join <strong className="text-white">14,000+ travellers</strong> and get my free packing list,
          budget template & destination guides — straight to your inbox.
        </p>
        <p className="text-sm text-white/60 mb-10">
          No spam. Unsubscribe anytime.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-2xl px-8 py-4 text-white">
            <CheckCircle size={22} className="text-green-300" />
            <span className="text-lg font-medium">You're in! Check your inbox for the free kit 🎉</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                id="newsletter-email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full pl-10 pr-4 py-3.5 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl transition-colors duration-200 text-sm whitespace-nowrap"
            >
              {loading ? (
                <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
              ) : (
                <>Get the Free Kit <ArrowRight size={15} /></>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
