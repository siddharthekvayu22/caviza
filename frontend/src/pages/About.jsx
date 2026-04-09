import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const About = () => {
  return (
    <div className="min-h-screen bg-background pt-28">
      {/* Hero */}
      <section className="relative h-[70vh] overflow-hidden flex items-end">
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1800&h=900&fit=crop"
          alt="About Caviza"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-16 w-full">
          <p className="text-white/60 text-xs tracking-[0.4em] uppercase mb-3">Our Story</p>
          <h1 className="text-white text-6xl md:text-8xl font-black tracking-tight leading-none">
            LESS IS<br />ALWAYS MORE
          </h1>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Who We Are</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-8">
              Crafted for the<br />Discerning Few
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Caviza was born from a simple belief: that true luxury lies in restraint. We create pieces that speak quietly but carry weight — bags, shoes, and accessories designed to outlast trends and seasons.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Every product is a study in proportion, material, and purpose. Nothing is added without reason. Nothing is removed without thought.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase font-bold hover:opacity-60 transition-opacity"
            >
              Explore the Collection <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="aspect-4/5 overflow-hidden bg-muted">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=1000&fit=crop"
              alt="Craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12 text-center">Our Values</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                num: '01',
                title: 'Craftsmanship',
                desc: 'Every stitch, every seam is considered. We work with artisans who share our obsession with quality.',
              },
              {
                num: '02',
                title: 'Sustainability',
                desc: 'Responsible sourcing, minimal waste, and materials that age beautifully rather than degrade.',
              },
              {
                num: '03',
                title: 'Timelessness',
                desc: 'We design for decades, not seasons. A Caviza piece should feel as relevant in ten years as it does today.',
              },
            ].map((v) => (
              <div key={v.num} className="border-t border-border pt-8">
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">{v.num}</p>
                <h3 className="text-xl font-black tracking-wide uppercase mb-4">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ backgroundColor: 'var(--color-blush)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: '2019', label: 'Founded' },
              { num: '50K+', label: 'Customers' },
              { num: '25+', label: 'Countries' },
              { num: '100%', label: 'Sustainable' },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-4xl md:text-5xl font-black tracking-tight mb-2">{s.num}</p>
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Ready?</p>
        <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-10">Start Your Edit</h2>
        <Link
          to="/products"
          className="inline-flex items-center gap-3 bg-foreground text-background text-xs tracking-[0.25em] uppercase font-bold px-10 py-4 hover:opacity-80 transition-opacity"
        >
          Shop Now <ArrowRight className="h-3 w-3" />
        </Link>
      </section>
    </div>
  )
}

export default About
