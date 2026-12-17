import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Calendar, MessageCircle, Copy, Check, ExternalLink } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface BookingModalProps {
  open: boolean;
  presetPlan?: string;
  onClose: () => void;
}

export function BookingModal({ open, presetPlan, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState(presetPlan || 'Full Creator Growth');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (presetPlan) setPlan(presetPlan);
  }, [presetPlan]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_CONFIG.brand.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setErrorMsg('');

    const web3Key = PORTFOLIO_CONFIG.brand.web3FormsKey;
    if (web3Key) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `New Inquiry from ${name} (${plan})`,
            name,
            email,
            plan,
            message,
          }),
        });
        const data = await res.json();
        if (res.ok && data.success) {
          setSubmitted(true);
          setName('');
          setEmail('');
          setMessage('');
        } else {
          setErrorMsg('Could not send via form — please use WhatsApp, Telegram, or Email above.');
        }
      } catch {
        setErrorMsg('Network error — please use WhatsApp, Telegram, or Email above.');
      } finally {
        setSending(false);
      }
      return;
    }

    // 100% free zero-backend fallback: opens pre-filled mailto & shows confirmation state
    const subject = encodeURIComponent(`[SalmanEdits Inquiry] ${plan} — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPackage: ${plan}\n\nProject Details:\n${message}`);
    window.location.href = `mailto:${PORTFOLIO_CONFIG.brand.email}?subject=${subject}&body=${body}`;
    setSending(false);
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Book a Call or Send Inquiry"
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#292522] bg-[#161412] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF5E1A]">
                  {PORTFOLIO_CONFIG.brand.availability}
                </span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-[#F5F2EB]">
                  Let’s Scale Your Content
                </h3>
              </div>
              <button
                onClick={onClose}
                className="rounded-full border border-[#292522] bg-[#0C0B0A] p-2 text-[#9E9890] hover:text-[#F5F2EB] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick Direct Channels (Option 3) */}
            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <a
                href={PORTFOLIO_CONFIG.brand.calComUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#292522] bg-[#0C0B0A] px-3 py-2.5 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#FF5E1A] hover:text-[#FF5E1A]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#FF5E1A]" />
                <span>Cal.com</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.brand.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#292522] bg-[#0C0B0A] px-3 py-2.5 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#FF5E1A] hover:text-[#FF5E1A]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#FF5E1A]" />
                <span>WhatsApp</span>
              </a>
              <a
                href={PORTFOLIO_CONFIG.brand.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#292522] bg-[#0C0B0A] px-3 py-2.5 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#FF5E1A] hover:text-[#FF5E1A]"
              >
                <Send className="h-3.5 w-3.5 text-[#FF5E1A]" />
                <span>Telegram</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-[#292522] bg-[#0C0B0A] px-3 py-2.5 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#FF5E1A] hover:text-[#FF5E1A] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#FF5E1A]" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#FF5E1A]/40 bg-[#0C0B0A] p-6 text-center">
                <p className="font-display text-xl font-bold text-[#F5F2EB]">
                  Inquiry Ready!
                </p>
                <p className="mt-2 text-sm text-[#9E9890]">
                  Thanks {name || 'there'} — I’ll review your channel/footage notes and reply within
                  12 hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="mt-5 rounded-full bg-[#FF5E1A] px-6 py-2.5 text-sm font-bold text-[#0C0B0A] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9E9890]">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Rivera"
                      className="w-full rounded-xl border border-[#292522] bg-[#0C0B0A] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder-[#9E9890]/50 focus:border-[#FF5E1A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9E9890]">
                      Email
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@channel.com"
                      className="w-full rounded-xl border border-[#292522] bg-[#0C0B0A] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder-[#9E9890]/50 focus:border-[#FF5E1A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9E9890]">
                    Interested Package
                  </label>
                  <select
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="w-full rounded-xl border border-[#292522] bg-[#0C0B0A] px-4 py-2.5 text-sm text-[#F5F2EB] focus:border-[#FF5E1A] focus:outline-none"
                  >
                    {PORTFOLIO_CONFIG.pricing.map((tier) => (
                      <option key={tier.id} value={tier.name}>
                        {tier.name} ({tier.price}
                        {tier.cadence})
                      </option>
                    ))}
                    <option value="Single Paid Test Edit">Single Paid Test Edit (Risk-Free Trial)</option>
                    <option value="Custom Retainer">Custom Retainer / Agency</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-mono text-[11px] uppercase text-[#9E9890]">
                    Channel Link & Editing Goals
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your YouTube/IG link and how many videos per month you need..."
                    className="w-full rounded-xl border border-[#292522] bg-[#0C0B0A] px-4 py-2.5 text-sm text-[#F5F2EB] placeholder-[#9E9890]/50 focus:border-[#FF5E1A] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <p className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2 text-xs text-red-300">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5E1A] px-6 py-3.5 text-sm font-bold text-[#0C0B0A] shadow-[0_0_30px_rgba(255,94,26,0.35)] transition-all hover:bg-[#FF9E44] disabled:opacity-60 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{sending ? 'Sending...' : 'Send Inquiry'}</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
