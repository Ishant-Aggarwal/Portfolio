import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(PORTFOLIO.profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-24 pt-20 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0d1018]/95 p-6 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: 'var(--accent)' }}
        />

        <div className="relative z-10 grid gap-10 lg:grid-cols-12">
          {/* Left Side */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              05 // Get In Touch
            </p>
            <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Let&apos;s build &amp;{' '}
              <span className="font-serif text-accent font-normal italic">create</span>{' '}
              together.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Looking for software development or AI &amp; Data Science internship opportunities where I can contribute strong analytical thinking, C/C++ problem solving, and collaborative energy.
            </p>

            {/* Copy Email Card */}
            <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="font-mono text-xs text-zinc-200 sm:text-sm">
                    {PORTFOLIO.profile.email}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/6 px-3 py-1.5 font-mono text-xs text-zinc-100 transition-colors hover:border-accent cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 border-t border-white/8 pt-3 font-mono text-xs text-zinc-300">
                <a
                  href={`tel:${PORTFOLIO.profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 hover:text-accent"
                >
                  <Phone className="h-3.5 w-3.5 text-accent" />
                  <span>{PORTFOLIO.profile.phone}</span>
                </a>
                <span className="inline-flex items-center gap-1.5 text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  <span>{PORTFOLIO.profile.location}</span>
                </span>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-5 space-y-2.5">
              {PORTFOLIO.profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] px-4 py-3 text-sm transition-colors hover:border-white/20 hover:bg-white/[0.05]"
                >
                  <div className="truncate pr-2">
                    <span className="font-semibold text-white">{social.label}</span>
                    <span className="ml-3 font-mono text-xs text-zinc-400">{social.handle}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Side: Interactive Message Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex h-full flex-col items-start justify-center rounded-2xl border border-accent bg-accent-soft p-8">
                <div className="bg-accent flex h-11 w-11 items-center justify-center rounded-xl">
                  <Check className="h-5 w-5" />
                </div>
                <h3 className="font-display mt-5 text-2xl font-bold text-white">
                  Message ready, {name}!
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                  Click below to open this message directly in your mail app addressed to {PORTFOLIO.profile.email}.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${PORTFOLIO.profile.email}?subject=${encodeURIComponent(
                      `Portfolio inquiry from ${name}`
                    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                    className="bg-accent inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Open in Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-white/10 cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-2xl border border-white/10 bg-[#090b11] p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-xs text-zinc-400">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Recruiter / Collaborator Name"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block font-mono text-xs text-zinc-400">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-xs text-zinc-400">
                    Internship or Project Details
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share internship role details, project ideas, or collaboration notes..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-accent focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-accent shadow-accent-glow inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
