
import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { products } from '../data/products'
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react'

/* ── Scroll-reveal hook ── */
function useInView(threshold = 0.12) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect() } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, inView]
}

const fmt = (p) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(p)

/* ── Luxury Product Card ── */
const ProductCard = ({ product, delay = 0 }) => {
  const { addToCart } = useCart()
  const [hovered, setHovered] = useState(false)
  const [ref, inView] = useInView()

  return (
    <div
      ref={ref}
      className="luxury-card"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      <Link to={`/products/${product.id}`}>
        <div
          className="img-reveal relative aspect-3/4 mb-4 overflow-hidden"
          style={{ backgroundColor: 'var(--beige)' }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 transition-opacity duration-400"
            style={{ backgroundColor: 'rgba(43,43,43,0.18)', opacity: hovered ? 1 : 0 }}
          />

          {/* Quick add */}
          <button
            onClick={(e) => { e.preventDefault(); addToCart(product) }}
            className="absolute bottom-0 left-0 right-0 py-3.5 text-[10px] tracking-[0.28em] uppercase font-semibold transition-all duration-400"
            style={{
              backgroundColor: 'var(--cream)',
              color: 'var(--charcoal)',
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'translateY(0)' : 'translateY(100%)',
            }}
          >
            Quick Add
          </button>

          {/* Badges */}
          {product.originalPrice > product.price && (
            <span
              className="absolute top-3 left-3 text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1"
              style={{ backgroundColor: 'var(--rose)', color: 'white' }}
            >
              Sale
            </span>
          )}
          {product.rating >= 4.8 && (
            <span
              className="absolute top-3 right-3 text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1"
              style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}
            >
              ✦ Top
            </span>
          )}
        </div>
      </Link>

      <div className="px-0.5">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/products/${product.id}`}>
            <p className="text-sm font-medium leading-snug underline-draw" style={{ fontFamily: 'Inter, sans-serif' }}>
              {product.name}
            </p>
          </Link>
          <div className="flex items-center gap-0.5 shrink-0 mt-0.5">
            <Star className="h-2.5 w-2.5 fill-current" style={{ color: 'var(--rose)' }} />
            <span className="text-[10px] text-muted-foreground">{product.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-sm font-semibold">{fmt(product.price)}</p>
          {product.originalPrice > product.price && (
            <p className="text-xs line-through" style={{ color: 'var(--warm-gray)' }}>{fmt(product.originalPrice)}</p>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Animated section label + heading ── */
const SectionTitle = ({ eyebrow, title, subtitle, center = false }) => {
  const [ref, inView] = useInView()
  return (
    <div ref={ref} className={`mb-14 ${center ? 'text-center' : ''}`}>
      <p
        className="text-[10px] tracking-[0.4em] uppercase font-medium mb-3 transition-all duration-600"
        style={{ color: 'var(--rose)', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(12px)', transitionDelay: '0ms' }}
      >
        ✦ &nbsp;{eyebrow}
      </p>
      <h2
        className="text-4xl md:text-5xl lg:text-6xl font-light transition-all duration-700"
        style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(20px)', transitionDelay: '80ms' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="mt-4 text-sm max-w-md leading-relaxed transition-all duration-700"
          style={{ color: 'var(--warm-gray)', opacity: inView ? 1 : 0, transitionDelay: '160ms', marginLeft: center ? 'auto' : 0, marginRight: center ? 'auto' : 0 }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}

const Home = () => {
  const featured = products.slice(0, 4)
  const newArrivals = products.slice(4, 8)
  const bestSellers = products.filter(p => p.rating >= 4.7).slice(0, 3)

  const categories = [
    { name: 'Bags',        tag: 'Structured & Soft',   href: '/products?category=bags',        img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&h=1100&fit=crop&q=85' },
    { name: 'Shoes',       tag: 'Step Into Luxury',    href: '/products?category=shoes',       img: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=900&h=1100&fit=crop&q=85' },
    { name: 'Accessories', tag: 'The Finishing Touch',  href: '/products?category=accessories', img: 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=900&h=1100&fit=crop&q=85' },
  ]

  const editorials = [
    { img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&h=1300&fit=crop&q=85', label: 'SS 2026', title: 'The Soft Edit', sub: 'Feminine forms, quiet luxury' },
    { img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1000&h=1300&fit=crop&q=85', label: 'Collection', title: 'Minimal Form', sub: 'Less noise, more presence' },
  ]

  const testimonials = [
    { name: 'Priya S.', text: 'The leather bag I ordered is absolutely stunning. The quality is unmatched — I get compliments every single day.', rating: 5 },
    { name: 'Ananya R.', text: 'Caviza has completely changed how I think about accessories. Every piece feels intentional and timeless.', rating: 5 },
    { name: 'Meera K.', text: 'The packaging alone made me feel special. The shoes fit perfectly and the craftsmanship is extraordinary.', rating: 5 },
  ]

  return (
    <div style={{ backgroundColor: 'var(--cream)' }}>

      {/* ════════════════════════════════════════
          HERO — Split editorial layout
          ════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
        {/* Background image */}
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1920&h=1200&fit=crop&q=90"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover animate-scale-in"
        />
        {/* Stronger gradient — readable text guaranteed */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(20,15,10,0.90) 0%, rgba(20,15,10,0.50) 45%, rgba(20,15,10,0.15) 75%, rgba(20,15,10,0.05) 100%)' }}
        />

        {/* Floating badge top-right — pushed below fixed header */}
        <div
          className="absolute top-36 right-8 lg:right-16 hidden lg:flex flex-col items-center justify-center w-24 h-24 rounded-full animate-float"
          style={{ backgroundColor: 'var(--blush)', border: '1px solid var(--rose)' }}
        >
          <span className="text-[9px] tracking-[0.2em] uppercase font-semibold text-center leading-tight" style={{ color: 'var(--charcoal)' }}>
            New<br />SS 2026
          </span>
        </div>

        {/* Hero content — pt clears the fixed header (announcement ~36px + nav ~72px = ~108px) */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-14 pt-36 pb-16 lg:pb-28">
          <div className="max-w-3xl">
            <p className="text-white/60 text-[10px] tracking-[0.5em] uppercase mb-5 animate-fade-up delay-200">
              Caviza — Soft Luxury Collection
            </p>
            <h1
              className="text-white leading-none mb-6 animate-fade-up delay-300"
              style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, textShadow: '0 2px 24px rgba(0,0,0,0.35)' }}
            >
              Dress Like<br />
              <em style={{ fontStyle: 'italic', color: 'var(--blush)' }}>You Mean It.</em>
            </h1>
            <p className="text-white/80 text-sm leading-relaxed max-w-sm mb-10 animate-fade-up delay-400" style={{ textShadow: '0 1px 8px rgba(0,0,0,0.4)' }}>
              Bags, shoes & accessories crafted for women who move through the world with intention and grace.
            </p>
            <div className="flex flex-wrap items-center gap-5 animate-fade-up delay-500">
              <Link
                to="/products"
                className="btn-luxury inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold px-9 py-4 transition-all duration-300 hover:gap-5"
                style={{ backgroundColor: 'var(--cream)', color: 'var(--charcoal)' }}
              >
                Shop the Collection <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                to="/about"
                className="text-white/80 text-[11px] tracking-[0.28em] uppercase font-medium hover:text-white transition-colors duration-300 underline-draw"
              >
                Our Story
              </Link>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 right-8 lg:right-14 hidden lg:flex flex-col items-center gap-2 opacity-50">
            <div className="w-px h-12 bg-white/40" style={{ animation: 'float 2s ease-in-out infinite' }} />
            <span className="text-white text-[9px] tracking-[0.3em] uppercase rotate-90 origin-center mt-4">Scroll</span>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          MARQUEE TICKER
          ════════════════════════════════════════ */}
      <div
        className="py-3.5 overflow-hidden border-y"
        style={{ backgroundColor: 'var(--blush)', borderColor: 'var(--rose)' }}
      >
        <div className="flex animate-marquee whitespace-nowrap">
          {Array(10).fill(null).map((_, i) => (
            <span key={i} className="text-[10px] tracking-[0.35em] uppercase font-medium mx-10" style={{ color: 'var(--charcoal)' }}>
              ✦ &nbsp; New Arrivals &nbsp; · &nbsp; Free Shipping Over ₹2,999 &nbsp; · &nbsp; Crafted to Last &nbsp; · &nbsp; Soft Luxury &nbsp; · &nbsp; SS 2026 &nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ════════════════════════════════════════
          CATEGORIES — Asymmetric editorial grid
          ════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 lg:px-14 py-24 lg:py-32">
        <SectionTitle eyebrow="Explore" title="Shop by Category" subtitle="Every collection, thoughtfully curated for you." />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Large left card */}
          {(() => {
            const [ref, inView] = useInView()
            const cat = categories[0]
            return (
              <Link
                key={cat.name}
                to={cat.href}
                ref={ref}
                className="md:col-span-6 group relative overflow-hidden block"
                style={{
                  aspectRatio: '3/4',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(24px)',
                  transition: 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1)',
                }}
              >
                <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 transition-colors duration-400" style={{ background: 'linear-gradient(to top, rgba(43,43,43,0.65) 0%, transparent 55%)' }} />
                <div className="absolute bottom-7 left-7 right-7">
                  <p className="text-[10px] tracking-[0.3em] uppercase mb-1.5" style={{ color: 'var(--blush)' }}>{cat.tag}</p>
                  <div className="flex items-end justify-between">
                    <h3 className="text-white text-4xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{cat.name}</h3>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0" style={{ backgroundColor: 'var(--blush)' }}>
                      <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--charcoal)' }} />
                    </div>
                  </div>
                </div>
              </Link>
            )
          })()}

          {/* Right column — two stacked */}
          <div className="md:col-span-6 grid grid-rows-2 gap-4" style={{ aspectRatio: '3/4' }}>
            {categories.slice(1).map((cat, i) => {
              const [ref, inView] = useInView()
              return (
                <Link
                  key={cat.name}
                  to={cat.href}
                  ref={ref}
                  className="group relative overflow-hidden block"
                  style={{
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(24px)',
                    transition: `opacity 0.7s ease ${(i + 1) * 120}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${(i + 1) * 120}ms`,
                  }}
                >
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(43,43,43,0.6) 0%, transparent 55%)' }} />
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-[10px] tracking-[0.3em] uppercase mb-1" style={{ color: 'var(--blush)' }}>{cat.tag}</p>
                    <div className="flex items-end justify-between">
                      <h3 className="text-white text-2xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{cat.name}</h3>
                      <ArrowUpRight className="h-4 w-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          FEATURED PRODUCTS
          ════════════════════════════════════════ */}
      <section style={{ backgroundColor: 'var(--blush)' }} className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <div className="flex items-end justify-between mb-14">
            <SectionTitle eyebrow="Curated" title="Featured Pieces" subtitle="Handpicked for the season." />
            <Link
              to="/products"
              className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-semibold underline-draw mb-16 transition-opacity hover:opacity-60"
            >
              View All <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
            {featured.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 80} />)}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          EDITORIAL SPLIT — Brand story
          ════════════════════════════════════════ */}
      {(() => {
        const [ref, inView] = useInView(0.1)
        return (
          <section ref={ref} className="max-w-7xl mx-auto px-6 lg:px-14 py-24 lg:py-32">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div
                className="relative"
                style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(-28px)', transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1)' }}
              >
                <div className="img-reveal aspect-4/5 overflow-hidden" style={{ backgroundColor: 'var(--beige)' }}>
                  <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&h=1100&fit=crop&q=85"
                    alt="Brand story"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating stat card */}
                <div
                  className="absolute -bottom-6 -right-4 lg:-right-8 p-6 shadow-xl"
                  style={{ backgroundColor: 'var(--cream)', border: '1px solid var(--border)', minWidth: '160px' }}
                >
                  <p className="text-3xl font-light mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>50K+</p>
                  <p className="text-[10px] tracking-[0.25em] uppercase" style={{ color: 'var(--warm-gray)' }}>Happy Customers</p>
                </div>
              </div>

              <div
                style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateX(28px)', transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 150ms' }}
              >
                <p className="text-[10px] tracking-[0.4em] uppercase font-medium mb-4" style={{ color: 'var(--rose)' }}>✦ &nbsp; Our Philosophy</p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mb-7 leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Less is always<br /><em style={{ fontStyle: 'italic' }}>more beautiful.</em>
                </h2>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--warm-gray)' }}>
                  Caviza was born from a belief that true luxury lives in restraint. We create pieces that speak quietly — bags, shoes, and accessories designed to outlast trends and seasons.
                </p>
                <p className="text-sm leading-relaxed mb-10" style={{ color: 'var(--warm-gray)' }}>
                  Every stitch is considered. Every material is chosen with care. Nothing is added without reason.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold underline-draw hover:gap-5 transition-all duration-300"
                >
                  Discover Our Story <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </section>
        )
      })()}

      {/* ════════════════════════════════════════
          LOOKBOOK — Editorial images
          ════════════════════════════════════════ */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: 'var(--beige)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <SectionTitle eyebrow="Lookbook" title="The Edit" subtitle="Styled for the season." center />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {editorials.map((item, i) => {
              const [ref, inView] = useInView()
              return (
                <div
                  key={i}
                  ref={ref}
                  className="img-reveal relative overflow-hidden group cursor-pointer"
                  style={{
                    aspectRatio: '4/5',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(24px)',
                    transition: `all 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 150}ms`,
                  }}
                >
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 transition-colors duration-500" style={{ background: 'linear-gradient(to top, rgba(43,43,43,0.7) 0%, rgba(43,43,43,0.1) 50%, transparent 100%)' }} />
                  <div className="absolute bottom-8 left-8 right-8">
                    <p className="text-[10px] tracking-[0.35em] uppercase mb-2" style={{ color: 'var(--blush)' }}>{item.label}</p>
                    <h3 className="text-white text-4xl font-light mb-1" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{item.title}</h3>
                    <p className="text-white/60 text-xs tracking-wide">{item.sub}</p>
                  </div>
                  <div
                    className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                    style={{ backgroundColor: 'var(--blush)' }}
                  >
                    <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--charcoal)' }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          NEW ARRIVALS
          ════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 lg:px-14 py-24 lg:py-32">
        <div className="flex items-end justify-between mb-14">
          <SectionTitle eyebrow="Just In" title="New Arrivals" />
          <Link
            to="/products"
            className="hidden md:inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-semibold underline-draw mb-16 hover:opacity-60 transition-opacity"
          >
            View All <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
          {newArrivals.map((p, i) => <ProductCard key={p.id} product={p} delay={i * 80} />)}
        </div>
      </section>

      {/* ════════════════════════════════════════
          FULL-WIDTH CAMPAIGN BANNER
          ════════════════════════════════════════ */}
      {(() => {
        const [ref, inView] = useInView(0.1)
        return (
          <section ref={ref} className="relative overflow-hidden" style={{ height: 'clamp(400px, 65vh, 700px)' }}>
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&h=900&fit=crop&q=85"
              alt="Campaign"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ transform: inView ? 'scale(1)' : 'scale(1.06)', transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1)' }}
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(248,225,231,0.55) 0%, rgba(43,43,43,0.55) 100%)' }} />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
              <p
                className="text-[10px] tracking-[0.5em] uppercase font-medium mb-5"
                style={{ color: 'var(--blush)', opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(16px)', transition: 'all 0.7s ease 200ms' }}
              >
                ✦ &nbsp; Limited Edition
              </p>
              <h2
                className="text-white font-light mb-8"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 'clamp(2.5rem, 7vw, 6rem)',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(24px)',
                  transition: 'all 0.8s cubic-bezier(0.16,1,0.3,1) 300ms',
                }}
              >
                The Capsule<br /><em>Collection</em>
              </h2>
              <Link
                to="/products"
                className="btn-luxury inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold px-9 py-4 transition-all duration-300 hover:gap-5"
                style={{
                  border: '1px solid white',
                  color: 'white',
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(16px)',
                  transition: 'opacity 0.7s ease 450ms, transform 0.7s ease 450ms, gap 0.3s ease',
                }}
              >
                Explore Now <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </section>
        )
      })()}

      {/* ════════════════════════════════════════
          TESTIMONIALS
          ════════════════════════════════════════ */}
      <section className="py-24 lg:py-32" style={{ backgroundColor: 'var(--blush)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <SectionTitle eyebrow="Reviews" title="What They Say" center />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => {
              const [ref, inView] = useInView()
              return (
                <div
                  key={t.name}
                  ref={ref}
                  className="p-8"
                  style={{
                    backgroundColor: 'var(--cream)',
                    border: '1px solid var(--border)',
                    opacity: inView ? 1 : 0,
                    transform: inView ? 'none' : 'translateY(20px)',
                    transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 100}ms`,
                  }}
                >
                  <div className="flex gap-0.5 mb-5">
                    {Array(t.rating).fill(null).map((_, j) => (
                      <Star key={j} className="h-3 w-3 fill-current" style={{ color: 'var(--rose)' }} />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed mb-6 italic" style={{ color: 'var(--warm-gray)', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.05rem' }}>
                    "{t.text}"
                  </p>
                  <p className="text-[11px] tracking-[0.2em] uppercase font-semibold">{t.name}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════
          BRAND PILLARS
          ════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 lg:px-14 py-24 lg:py-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-border">
          {[
            { num: '01', title: 'Craftsmanship', desc: 'Every stitch, every seam is considered. We work with artisans who share our obsession with quality.' },
            { num: '02', title: 'Sustainability', desc: 'Responsible sourcing, minimal waste, and materials that age beautifully rather than degrade.' },
            { num: '03', title: 'Timelessness', desc: 'Designed for decades, not seasons. A Caviza piece feels as relevant in ten years as it does today.' },
          ].map((v, i) => {
            const [ref, inView] = useInView()
            return (
              <div
                key={v.num}
                ref={ref}
                className={`p-10 lg:p-12 ${i < 2 ? 'md:border-r border-border' : ''}`}
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? 'none' : 'translateY(20px)',
                  transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${i * 120}ms`,
                }}
              >
                <p className="text-[10px] tracking-[0.35em] uppercase font-medium mb-5" style={{ color: 'var(--rose)' }}>{v.num}</p>
                <h3 className="text-2xl font-light mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--warm-gray)' }}>{v.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ════════════════════════════════════════
          NEWSLETTER — Elegant CTA
          ════════════════════════════════════════ */}
      {(() => {
        const [ref, inView] = useInView()
        return (
          <section
            ref={ref}
            className="py-20 lg:py-28 text-center px-6"
            style={{ backgroundColor: 'var(--charcoal)' }}
          >
            <p
              className="text-[10px] tracking-[0.4em] uppercase font-medium mb-4"
              style={{ color: 'var(--rose)', opacity: inView ? 1 : 0, transition: 'opacity 0.6s ease' }}
            >
              ✦ &nbsp; Stay in the Loop
            </p>
            <h2
              className="text-white font-light mb-4"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(20px)',
                transition: 'all 0.7s ease 100ms',
              }}
            >
              New arrivals. Exclusive drops.<br />
              <em style={{ color: 'var(--blush)' }}>First to know.</em>
            </h2>
            <p
              className="text-sm mb-10 max-w-sm mx-auto"
              style={{ color: 'rgba(255,248,240,0.5)', opacity: inView ? 1 : 0, transition: 'opacity 0.7s ease 200ms' }}
            >
              Join 50,000+ who receive our curated edits and early access to new collections.
            </p>
            <div
              className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto"
              style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translateY(16px)', transition: 'all 0.7s ease 300ms' }}
            >
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-5 py-4 text-sm outline-none"
                style={{ backgroundColor: 'rgba(255,248,240,0.08)', color: 'var(--cream)', border: '1px solid rgba(255,248,240,0.15)', borderRight: 'none' }}
              />
              <button
                className="px-7 py-4 text-[11px] tracking-[0.25em] uppercase font-semibold transition-opacity hover:opacity-80"
                style={{ backgroundColor: 'var(--blush)', color: 'var(--charcoal)' }}
              >
                Subscribe
              </button>
            </div>
          </section>
        )
      })()}

    </div>
  )
}

export default Home
