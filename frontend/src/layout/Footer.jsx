import { Link } from "react-router-dom";
import { Instagram, Twitter } from "lucide-react";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}>

      {/* ── Blush top accent ── */}
      <div className="h-0.5 w-full" style={{ backgroundColor: 'var(--rose)' }} />

      {/* ── Main footer grid ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">

          {/* Brand column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-block text-2xl font-black tracking-[0.18em] uppercase mb-5"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: 'var(--cream)' }}
            >
              CAVIZA
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-8" style={{ color: 'rgba(255,248,240,0.5)' }}>
              Minimal luxury. Crafted for those who understand that less is always more beautiful.
            </p>

            {/* Social */}
            <div className="flex gap-5">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter,   label: 'Twitter' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
                  style={{ border: '1px solid rgba(255,248,240,0.2)', color: 'rgba(255,248,240,0.6)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--rose)'; e.currentTarget.style.borderColor = 'var(--rose)'; e.currentTarget.style.color = 'white'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,248,240,0.2)'; e.currentTarget.style.color = 'rgba(255,248,240,0.6)'; }}
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop links */}
          <div className="md:col-span-3">
            <p className="text-[10px] tracking-[0.35em] uppercase font-semibold mb-6" style={{ color: 'var(--rose)' }}>Shop</p>
            <ul className="space-y-3.5">
              {[
                { name: 'All Products',  href: '/products' },
                { name: 'Bags',          href: '/products?category=bags' },
                { name: 'Shoes',         href: '/products?category=shoes' },
                { name: 'Accessories',   href: '/products?category=accessories' },
                { name: 'New Arrivals',  href: '/products' },
              ].map((l) => (
                <li key={l.name}>
                  <Link
                    to={l.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'rgba(255,248,240,0.55)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--blush)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,248,240,0.55)'; }}
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info links */}
          <div className="md:col-span-4">
            <p className="text-[10px] tracking-[0.35em] uppercase font-semibold mb-6" style={{ color: 'var(--rose)' }}>Info</p>
            <ul className="space-y-3.5 mb-10">
              {[
                { name: 'About Us',  href: '/about' },
                { name: 'Contact',   href: '/contact' },
                { name: 'FAQ',       href: '/faq' },
                { name: 'Shipping',  href: '/faq' },
                { name: 'Returns',   href: '/faq' },
              ].map((l) => (
                <li key={l.name}>
                  <Link
                    to={l.href}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'rgba(255,248,240,0.55)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--blush)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,248,240,0.55)'; }}
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Newsletter ── */}
        <div
          className="border-t border-b py-10 mb-10"
          style={{ borderColor: 'rgba(255,248,240,0.1)' }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-[10px] tracking-[0.35em] uppercase font-semibold mb-1" style={{ color: 'var(--rose)' }}>Newsletter</p>
              <p className="text-sm" style={{ color: 'rgba(255,248,240,0.5)' }}>New arrivals, exclusive drops. First to know.</p>
            </div>
            <div className="flex max-w-sm w-full" style={{ border: '1px solid rgba(255,248,240,0.2)' }}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-transparent text-sm px-4 py-3.5 outline-none"
                style={{ color: 'var(--cream)' }}
              />
              <button
                className="px-5 text-[10px] tracking-[0.25em] uppercase font-semibold transition-opacity hover:opacity-80 shrink-0"
                style={{ backgroundColor: 'var(--rose)', color: 'white' }}
              >
                Join
              </button>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-[0.15em]" style={{ color: 'rgba(255,248,240,0.35)' }}>
          <p>© {year} Caviza. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((t) => (
              <Link key={t} to="/faq" className="hover:text-white transition-colors duration-200 uppercase">{t}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
