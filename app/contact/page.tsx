'use client';

import { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, Link2, Play, Share2 } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setSubmitted(true);
    setLoading(false);
  };

  const socialLinks = [
    { Icon: Link2, href: 'https://instagram.com', label: 'Instagram' },
    { Icon: Play, href: 'https://youtube.com', label: 'YouTube' },
    { Icon: Share2, href: 'https://twitter.com', label: 'Twitter' },
  ];

  const collabs = [
    'Tourism board partnerships',
    'Hotel & resort features',
    'Photography commissions',
    'Brand ambassadorships',
    'Podcast & media appearances',
  ];

  return (
    <>
      {/* Header */}
      <section className="pt-32 pb-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-sm font-medium text-[#c1440e] mb-3 uppercase tracking-widest">
            Get in Touch
          </span>
          <h1
            className="text-5xl sm:text-6xl font-serif font-bold text-gray-900 dark:text-white mb-5"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Say Hello
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Whether it's a collaboration, a question about a destination, or just a travel chat — I'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 pb-24 bg-[#fdfaf6] dark:bg-gray-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid lg:grid-cols-5 gap-12">

          {/* Sidebar */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="font-serif font-semibold text-xl text-gray-900 dark:text-white mb-4"
                style={{ fontFamily: "'Playfair Display', serif" }}>
                Let's Connect
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#c1440e]/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={16} className="text-[#c1440e]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-0.5">Email</div>
                    <a href="mailto:hello@mytravels.com"
                      className="text-sm font-medium text-gray-800 dark:text-gray-200 hover:text-[#c1440e] transition-colors">
                      hello@mytravels.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#c1440e]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={16} className="text-[#c1440e]" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-0.5">Based in</div>
                    <div className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      Bali, Indonesia (for now 😄)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Response time */}
            <div className="bg-amber-50 dark:bg-gray-800 rounded-2xl p-5">
              <div className="text-sm font-semibold text-gray-900 dark:text-white mb-2">⚡ Response Time</div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                I typically respond within{' '}
                <strong className="text-gray-700 dark:text-gray-300">2–3 business days</strong>.
                For urgent media inquiries, email directly.
              </p>
            </div>

            {/* Collab types */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5">
              <div className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Open to Collaborations</div>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                {collabs.map(item => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c1440e] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Follow the Journey</div>
              <div className="flex gap-3">
                {socialLinks.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 hover:bg-[#c1440e] hover:text-white transition-all duration-200"
                  >
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 px-8">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-6">
                  <CheckCircle size={30} className="text-emerald-600" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-3"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  Message Sent! 🎉
                </h3>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm">
                  Thanks for reaching out, {form.name}! I'll get back to you within 2–3 business days.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                id="contact-form"
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Your Name <span className="text-[#c1440e]">*</span>
                    </label>
                    <input
                      id="name" name="name" type="text" required
                      value={form.name} onChange={handleChange}
                      placeholder="Alex Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#c1440e] focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Email Address <span className="text-[#c1440e]">*</span>
                    </label>
                    <input
                      id="contact-email" name="email" type="email" required
                      value={form.email} onChange={handleChange}
                      placeholder="hello@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#c1440e] focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Subject
                  </label>
                  <select
                    id="subject" name="subject"
                    value={form.subject} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-[#c1440e] focus:border-transparent transition"
                  >
                    <option value="">Select a subject…</option>
                    <option>Collaboration / Partnership</option>
                    <option>Travel Question</option>
                    <option>Photography Inquiry</option>
                    <option>Media / Press</option>
                    <option>General Hello</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Message <span className="text-[#c1440e]">*</span>
                  </label>
                  <textarea
                    id="message" name="message" required rows={6}
                    value={form.message} onChange={handleChange}
                    placeholder="Tell me what's on your mind…"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#c1440e] focus:border-transparent transition resize-none"
                  />
                </div>

                <button
                  type="submit" disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#c1440e] hover:bg-[#a33a0c] text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-[#c1440e]/20 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Sending…
                    </>
                  ) : (
                    <> Send Message <Send size={16} /> </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
