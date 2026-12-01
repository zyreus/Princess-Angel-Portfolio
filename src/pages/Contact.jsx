import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Copy,
  LoaderCircle,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { profile } from '../data/portfolio'
import { contactContent, siteProfile } from '../data/siteContent'

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.67 3H4.33C3.6 3 3 3.58 3 4.3v15.4c0 .72.6 1.3 1.33 1.3h15.34c.73 0 1.33-.58 1.33-1.3V4.3c0-.72-.6-1.3-1.33-1.3ZM8.34 18.34H5.67V9.75h2.67v8.59ZM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1Zm11.34 9.76h-2.66v-4.18c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.08-1.6 2.2v4.26h-2.66V9.75h2.55v1.17h.04c.35-.68 1.23-1.39 2.52-1.39 2.7 0 3.2 1.78 3.2 4.09v4.72Z" />
    </svg>
  )
}

const initialFormData = { name: '', email: '', subject: '', message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'mt-1.5 w-full rounded-xl border border-[#E9DDF6] bg-white px-3.5 py-2.5 text-sm text-[#292631] outline-none transition duration-200 placeholder:text-[#7546A6]/45 focus:border-[#7546A6] focus:ring-2 focus:ring-[#E9DDF6]'

function Contact() {
  const [formData, setFormData] = useState(initialFormData)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSending, setIsSending] = useState(false)
  const [copied, setCopied] = useState(false)

  const validate = () => {
    const { name, email, message } = formData
    if (!name.trim() || !email.trim() || !message.trim())
      return 'Please fill in your name, email, and message.'
    if (!emailPattern.test(email.trim())) return 'Please enter a valid email address.'
    return ''
  }

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (status.type === 'error') setStatus({ type: '', message: '' })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    if (err) { setStatus({ type: 'error', message: err }); return }
    setIsSending(true)
    setStatus({ type: 'loading', message: 'Sending your message…' })
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Failed to send. Please try again.')
      setStatus({ type: 'success', message: "Message sent! I'll get back to you soon." })
      setFormData(initialFormData)
    } catch (err) {
      setStatus({ type: 'error', message: err.message || 'Something went wrong. Please email me directly.' })
    } finally {
      setIsSending(false)
    }
  }

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isSuccess = status.type === 'success'
  const isError = status.type === 'error'

  return (
    <section className="py-8 md:py-10">
      <div
        className="overflow-hidden rounded-[1.35rem] border border-[#E9DDF6] bg-[#F8F6FC] shadow-[0_8px_28px_rgba(76,38,127,0.06)]"
      >
        <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
          {/* Intro panel */}
          <div className="relative border-b border-[#E9DDF6] px-5 py-7 sm:px-7 sm:py-8 lg:border-b-0 lg:border-r lg:px-8 lg:py-9">
            <div
              className="pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full opacity-60 blur-3xl"
              style={{ background: 'radial-gradient(circle, #E9DDF6 0%, transparent 70%)' }}
              aria-hidden
            />

            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7546A6]">
              Contact
            </p>

            <h1
              className="mt-2 font-display text-[2rem] font-semibold leading-tight sm:text-[2.35rem]"
              style={{
                background: 'linear-gradient(120deg, #4C267F 0%, #7546A6 52%, #A987D1 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {contactContent.title}
            </h1>

            <p className="mt-2 text-[15px] font-medium text-[#7546A6]">
              {contactContent.tagline}
            </p>

            <p className="mt-4 max-w-[42ch] text-sm leading-7 text-[#292631]/75">
              {contactContent.message}
            </p>

            <div className="mt-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7546A6]">
                Open to Opportunities In
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {contactContent.openTo.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center rounded-full border border-[#E9DDF6] bg-white px-3.5 py-1.5 text-[13px] font-medium text-[#7546A6] transition duration-200 hover:border-[#A987D1] hover:bg-[#E9DDF6]/70"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-5 font-display text-lg font-semibold text-[#4C267F] sm:text-xl">
              {contactContent.closing}
            </p>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E9DDF6] bg-white px-3.5 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7546A6]">Email</p>
                <p className="mt-1 break-all text-sm font-medium text-[#292631]">{profile.email}</p>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7546A6] transition hover:text-[#4C267F]"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden />
                  {copied ? 'Copied!' : 'Copy email'}
                </button>
              </div>

              <div className="rounded-xl border border-[#E9DDF6] bg-white px-3.5 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7546A6]">Phone</p>
                <a
                  href={`tel:${siteProfile.phone}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#292631] transition hover:text-[#7546A6]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#7546A6]" aria-hidden />
                  {siteProfile.phone}
                </a>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DDF6] bg-white px-3 py-1.5 text-xs font-semibold text-[#7546A6] transition hover:border-[#A987D1] hover:bg-[#E9DDF6]/50"
              >
                <LinkedInIcon className="h-3.5 w-3.5" aria-hidden />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DDF6] bg-white px-3 py-1.5 text-xs font-semibold text-[#7546A6] transition hover:border-[#A987D1] hover:bg-[#E9DDF6]/50"
              >
                <Code2 className="h-3.5 w-3.5" aria-hidden />
                GitHub
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E9DDF6] bg-white px-3 py-1.5 text-xs font-semibold text-[#7546A6] transition hover:border-[#A987D1] hover:bg-[#E9DDF6]/50"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden />
                Email
              </a>
            </div>
          </div>

          {/* Form panel */}
          <div className="bg-white px-5 py-7 sm:px-7 sm:py-8 lg:px-8 lg:py-9">
            <div className="mb-5">
              <h2 className="font-display text-xl font-semibold text-[#4C267F]">Send a Message</h2>
              <p className="mt-1 text-sm text-[#292631]/60">
                Share a role, project, or collaboration idea — I&apos;d love to hear from you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid gap-3.5 sm:grid-cols-2">
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#7546A6]">
                  Name *
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className={inputClass}
                  />
                </label>
                <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#7546A6]">
                  Email *
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </label>
              </div>

              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#7546A6]">
                Subject
                <input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Opportunity, Collaboration…"
                  className={inputClass}
                />
              </label>

              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#7546A6]">
                Message *
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about the opportunity or how we can work together…"
                  className={`${inputClass} resize-none`}
                />
              </label>

              {status.message ? (
                <p
                  className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-sm ${isError ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'}`}
                  aria-live="polite"
                >
                  {isError
                    ? <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
                  {status.message}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition duration-200 disabled:cursor-not-allowed disabled:opacity-70"
                style={{
                  background: 'linear-gradient(120deg, #4C267F 0%, #7546A6 55%, #A987D1 100%)',
                  boxShadow: '0 4px 16px rgba(76, 38, 127, 0.24)',
                }}
              >
                {isSending
                  ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
                  : isSuccess
                    ? <CheckCircle2 className="h-4 w-4" aria-hidden />
                    : <Send className="h-4 w-4" aria-hidden />}
                {isSending ? 'Sending…' : isSuccess ? 'Sent!' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
