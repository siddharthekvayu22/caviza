import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, MessageCircle, Send, CheckCircle, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitting(true)
    setTimeout(() => {
      setSubmitting(false)
      setSent(true)
      toast.success('Message sent! We\'ll be in touch within 24 hours.')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setSent(false), 4000)
    }, 1500)
  }

  const inputClass = `
    w-full bg-transparent border-b py-3 text-sm outline-none transition-colors duration-300
    placeholder:text-muted-foreground
    focus:border-foreground
  `

  const channels = [
    { icon: Mail,          label: 'Email',     value: 'hello@cavizastore.com',  sub: 'Reply within 24 hours',       href: 'mailto:hello@cavizastore.com' },
    { icon: Phone,         label: 'Phone',     value: '+91 98989 89898',         sub: 'Mon–Sat, 9 AM – 7 PM IST',    href: 'tel:+919898989898' },
    { icon: MessageCircle, label: 'WhatsApp',  value: 'Chat with us',            sub: 'Quick responses',             href: 'https://wa.me/919898989898' },
    { icon: MapPin,        label: 'Studio',    value: '123 Fashion Street',      sub: 'Mumbai, India 400001',        href: '#' },
  ]

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: 'var(--cream)' }}>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Decorative blush blob */}
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-40 pointer-events-none"
          style={{ backgroundColor: 'var(--blush)' }}
        />
        <div
          className="absolute top-20 -left-20 w-64 h-64 rounded-full opacity-20 pointer-events-none"
          style={{ backgroundColor: 'var(--rose)' }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-14 py-20 lg:py-28 relative z-10">
          <div className="max-w-2xl">
            <p className="text-[10px] tracking-[0.45em] uppercase font-medium mb-4" style={{ color: 'var(--rose)' }}>
              ✦ &nbsp; We'd Love to Hear From You
            </p>
            <h1
              className="font-light leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(3rem, 7vw, 6rem)' }}
            >
              Get in<br />
              <em style={{ fontStyle: 'italic', color: 'var(--rose)' }}>Touch.</em>
            </h1>
            <p className="text-sm leading-relaxed max-w-md" style={{ color: 'var(--warm-gray)' }}>
              Questions about your order, styling advice, or just want to say hello — our team is here for you, always.
            </p>
          </div>
        </div>
      </section>

      {/* ── Main Grid ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-14 pb-24 lg:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20">

          {/* ── Contact Form ── */}
          <div className="lg:col-span-3">
            <div
              className="p-10 lg:p-14"
              style={{ backgroundColor: 'var(--blush)', border: '1px solid var(--rose)' }}
            >
              <p className="text-[10px] tracking-[0.35em] uppercase font-medium mb-2" style={{ color: 'var(--rose)' }}>✦ &nbsp; Send a Message</p>
              <h2
                className="text-3xl font-light mb-10"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                We reply within 24 hours
              </h2>

              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-6"
                    style={{ backgroundColor: 'var(--cream)' }}
                  >
                    <CheckCircle className="h-7 w-7" style={{ color: 'var(--rose)' }} />
                  </div>
                  <h3 className="text-2xl font-light mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Message Sent</h3>
                  <p className="text-sm" style={{ color: 'var(--warm-gray)' }}>We'll be in touch very soon.</p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">
                        Your Name <span style={{ color: 'var(--rose)' }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        placeholder="Priya Sharma"
                        required
                        className={inputClass}
                        style={{ borderColor: 'var(--rose)' }}
                      />
                    </div>
                    <div>
                      <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">
                        Email Address <span style={{ color: 'var(--rose)' }}>*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={onChange}
                        placeholder="priya@email.com"
                        required
                        className={inputClass}
                        style={{ borderColor: 'var(--rose)' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">
                      Subject <span style={{ color: 'var(--rose)' }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={onChange}
                      placeholder="How can we help?"
                      required
                      className={inputClass}
                      style={{ borderColor: 'var(--rose)' }}
                    />
                  </div>

                  <div>
                    <label className="text-[10px] tracking-[0.25em] uppercase font-semibold block mb-2">
                      Message <span style={{ color: 'var(--rose)' }}>*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      rows={5}
                      placeholder="Tell us everything…"
                      required
                      className={inputClass + ' resize-none'}
                      style={{ borderColor: 'var(--rose)' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold px-10 py-4 transition-all duration-300 hover:gap-5 disabled:opacity-50"
                    style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}
                  >
                    {submitting ? (
                      'Sending…'
                    ) : (
                      <><Send className="h-3 w-3" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* ── Right Column ── */}
          <div className="lg:col-span-2 flex flex-col gap-10">

            {/* Contact channels */}
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase font-medium mb-6" style={{ color: 'var(--rose)' }}>✦ &nbsp; Reach Us</p>
              <div className="space-y-0 divide-y" style={{ borderColor: 'var(--border)' }}>
                {channels.map(({ icon: Icon, label, value, sub, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="flex items-start gap-5 py-6 group transition-all duration-300"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: 'var(--blush)' }}
                    >
                      <Icon className="h-4 w-4" style={{ color: 'var(--rose)' }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] tracking-[0.2em] uppercase font-semibold mb-0.5" style={{ color: 'var(--warm-gray)' }}>{label}</p>
                      <p className="text-sm font-medium group-hover:opacity-70 transition-opacity">{value}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--warm-gray)' }}>{sub}</p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" style={{ color: 'var(--rose)' }} />
                  </a>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div
              className="p-8"
              style={{ backgroundColor: 'var(--beige)', border: '1px solid var(--border)' }}
            >
              <div className="flex items-center gap-3 mb-5">
                <Clock className="h-4 w-4" style={{ color: 'var(--rose)' }} />
                <p className="text-[10px] tracking-[0.25em] uppercase font-semibold">Business Hours</p>
              </div>
              <div className="space-y-2.5 text-sm" style={{ color: 'var(--warm-gray)' }}>
                {[
                  ['Monday – Friday', '9:00 AM – 7:00 PM'],
                  ['Saturday',        '10:00 AM – 6:00 PM'],
                  ['Sunday',          'Closed'],
                ].map(([day, time]) => (
                  <div key={day} className="flex justify-between items-center">
                    <span>{day}</span>
                    <span className="font-medium" style={{ color: 'var(--charcoal)' }}>{time}</span>
                  </div>
                ))}
                <p className="text-[10px] tracking-widest uppercase pt-2 border-t" style={{ borderColor: 'var(--border)' }}>All times in IST</p>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase font-medium mb-5" style={{ color: 'var(--rose)' }}>✦ &nbsp; Quick Links</p>
              <div className="space-y-3">
                {[
                  { label: 'Frequently Asked Questions', href: '/faq' },
                  { label: 'Returns & Exchange Policy',  href: '/faq' },
                  { label: 'Shipping Information',       href: '/faq' },
                  { label: 'Size Guide',                 href: '/faq' },
                  { label: 'About Caviza',               href: '/about' },
                ].map((l) => (
                  <Link
                    key={l.label}
                    to={l.href}
                    className="flex items-center justify-between group py-1"
                  >
                    <span className="text-sm underline-draw group-hover:opacity-70 transition-opacity">{l.label}</span>
                    <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0" style={{ color: 'var(--rose)' }} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Response Promise ── */}
      <section style={{ backgroundColor: 'var(--charcoal)' }} className="py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <p className="text-[10px] tracking-[0.4em] uppercase font-medium text-center mb-3" style={{ color: 'var(--rose)' }}>✦ &nbsp; Our Promise</p>
          <h2
            className="text-center font-light mb-14"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--cream)' }}
          >
            We're always here for you
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border" style={{ borderColor: 'rgba(255,248,240,0.1)' }}>
            {[
              { icon: Mail,          title: 'Email',    time: '< 24 hours',  desc: 'Detailed, thoughtful replies to every message.' },
              { icon: Phone,         title: 'Phone',    time: 'Immediate',   desc: 'Speak directly with our team during business hours.' },
              { icon: MessageCircle, title: 'WhatsApp', time: '< 2 hours',   desc: 'Quick answers for quick questions, any time.' },
            ].map(({ icon: Icon, title, time, desc }, i) => (
              <div
                key={title}
                className={`p-10 text-center ${i < 2 ? 'md:border-r' : ''}`}
                style={{ borderColor: 'rgba(255,248,240,0.1)' }}
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-5"
                  style={{ backgroundColor: 'rgba(248,225,231,0.12)' }}
                >
                  <Icon className="h-5 w-5" style={{ color: 'var(--rose)' }} />
                </div>
                <p className="text-[10px] tracking-[0.3em] uppercase font-medium mb-1" style={{ color: 'var(--rose)' }}>{title}</p>
                <p
                  className="text-3xl font-light mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif", color: 'var(--cream)' }}
                >
                  {time}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,248,240,0.45)' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default Contact
