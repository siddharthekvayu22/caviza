import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { X, ArrowRight, ShoppingBag, Heart, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

/**
 * AuthPrompt — shows a luxury sign-in nudge modal
 *
 * Triggers:
 *  1. Auto: 10s after mount if user is not logged in (once per session)
 *  2. Manual: call showPrompt() from context anywhere
 *
 * Usage:
 *   const { showPrompt } = useAuthPrompt()
 *   showPrompt()   // call on add-to-cart / wishlist click for guests
 */

import { createContext, useContext, useCallback, useRef } from 'react'

const AuthPromptContext = createContext()

export const useAuthPrompt = () => useContext(AuthPromptContext)

export const AuthPromptProvider = ({ children }) => {
  const { user, loading } = useAuth()
  const [visible, setVisible]   = useState(false)
  const [reason, setReason]     = useState('default') // 'default' | 'cart' | 'wishlist'
  const shownAuto = useRef(false)

  // Auto-trigger after 10s for guests
  useEffect(() => {
    if (loading) return
    if (user) return
    if (shownAuto.current) return
    if (sessionStorage.getItem('auth_prompt_shown')) return

    const t = setTimeout(() => {
      shownAuto.current = true
      sessionStorage.setItem('auth_prompt_shown', '1')
      setReason('default')
      setVisible(true)
    }, 10000)

    return () => clearTimeout(t)
  }, [user, loading])

  const showPrompt = useCallback((r = 'default') => {
    if (user) return // already logged in
    setReason(r)
    setVisible(true)
  }, [user])

  const hide = () => setVisible(false)

  return (
    <AuthPromptContext.Provider value={{ showPrompt }}>
      {children}
      {visible && !user && <AuthPromptModal reason={reason} onClose={hide} />}
    </AuthPromptContext.Provider>
  )
}

/* ── The Modal ── */
const CONTENT = {
  default: {
    eyebrow: 'Welcome to Caviza',
    title:   'Sign in for the\nfull experience.',
    sub:     'Save your wishlist, track orders, and get early access to new drops.',
    perks: [
      { icon: ShoppingBag, text: 'Track all your orders in one place' },
      { icon: Heart,       text: 'Save pieces to your wishlist' },
      { icon: Sparkles,    text: 'Early access to new collections' },
    ],
  },
  cart: {
    eyebrow: 'Almost there',
    title:   'Sign in to add\nto your cart.',
    sub:     'Create a free account to start shopping and save your favourites.',
    perks: [
      { icon: ShoppingBag, text: 'Seamless checkout experience' },
      { icon: Heart,       text: 'Save items for later' },
      { icon: Sparkles,    text: 'Exclusive member offers' },
    ],
  },
  wishlist: {
    eyebrow: 'Save your favourites',
    title:   'Sign in to build\nyour wishlist.',
    sub:     'Never lose track of pieces you love. Sign in to save them forever.',
    perks: [
      { icon: Heart,       text: 'Save unlimited pieces' },
      { icon: ShoppingBag, text: 'Move wishlist items to cart instantly' },
      { icon: Sparkles,    text: 'Get notified on price drops' },
    ],
  },
}

const AuthPromptModal = ({ reason, onClose }) => {
  const content = CONTENT[reason] || CONTENT.default

  // Close on backdrop click
  const onBackdrop = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  // Close on Escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-9999 flex items-end sm:items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(43,43,43,0.55)', backdropFilter: 'blur(4px)' }}
      onClick={onBackdrop}
    >
      <div
        className="w-full max-w-md animate-fade-up"
        style={{
          backgroundColor: 'var(--cream)',
          border: '1px solid var(--border)',
          boxShadow: '0 32px 64px rgba(43,43,43,0.18)',
        }}
      >
        {/* Top blush strip */}
        <div className="h-1 w-full" style={{ backgroundColor: 'var(--rose)' }} />

        <div className="p-8 sm:p-10">
          {/* Close */}
          <div className="flex justify-end mb-2">
            <button
              onClick={onClose}
              className="opacity-30 hover:opacity-100 transition-opacity"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Eyebrow */}
          <p className="text-[10px] tracking-[0.4em] uppercase font-medium mb-3" style={{ color: 'var(--rose)' }}>
            ✦ &nbsp; {content.eyebrow}
          </p>

          {/* Heading */}
          <h2
            className="font-light leading-tight mb-4 whitespace-pre-line"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}
          >
            {content.title}
          </h2>

          <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--warm-gray)' }}>
            {content.sub}
          </p>

          {/* Perks */}
          <div className="space-y-3 mb-8 p-5" style={{ backgroundColor: 'var(--blush)' }}>
            {content.perks.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: 'var(--cream)' }}
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: 'var(--rose)' }} />
                </div>
                <p className="text-xs" style={{ color: 'var(--charcoal)' }}>{text}</p>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3">
            <Link
              to="/login"
              onClick={onClose}
              className="flex items-center justify-center gap-3 py-4 text-[11px] tracking-[0.28em] uppercase font-semibold transition-all duration-300 hover:gap-5"
              style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}
            >
              Sign In <ArrowRight className="h-3 w-3" />
            </Link>
            <Link
              to="/register"
              onClick={onClose}
              className="flex items-center justify-center gap-3 py-4 text-[11px] tracking-[0.28em] uppercase font-semibold border transition-all duration-300 hover:bg-muted"
              style={{ borderColor: 'var(--border)', color: 'var(--charcoal)' }}
            >
              Create Free Account
            </Link>
            <button
              onClick={onClose}
              className="text-[10px] tracking-[0.2em] uppercase text-center py-2 transition-opacity hover:opacity-60"
              style={{ color: 'var(--warm-gray)' }}
            >
              Continue browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
