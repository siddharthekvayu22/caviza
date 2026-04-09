import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Menu, X, ShoppingBag, Search, Heart } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const { getCartItemsCount } = useCart();
  const location = useLocation();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    // set initial state
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const nav = [
    { name: "Home",    href: "/" },
    { name: "Shop",    href: "/products" },
    { name: "About",   href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href) =>
    href === "/" ? location.pathname === "/" : location.pathname.startsWith(href);

  // transparent + white text only on home hero before scroll
  const heroMode = isHome && !scrolled && !searchOpen;

  return (
    <>
      {/* ── Fixed wrapper — sits over the page ── */}
      <div className="fixed top-0 left-0 right-0 z-50">

        {/* Announcement bar — always visible, scrolls with header */}
        <div
          className="hidden md:flex items-center justify-center py-2 text-[10px] tracking-[0.35em] uppercase font-medium transition-colors duration-500"
          style={{
            backgroundColor: heroMode ? "rgba(248,225,231,0.18)" : "var(--blush)",
            color: heroMode ? "rgba(255,255,255,0.75)" : "var(--charcoal)",
          }}
        >
          ✦ &nbsp; Free shipping on orders over ₹2,999 &nbsp; · &nbsp; New SS 2026 Collection Now Live &nbsp; ✦
        </div>

        {/* Main header bar */}
        <header
          className="transition-all duration-500"
          style={{
            backgroundColor: heroMode ? "transparent" : "rgba(255,248,240,0.97)",
            backdropFilter: heroMode ? "none" : "blur(14px)",
            borderBottom: heroMode ? "none" : "1px solid var(--border)",
            boxShadow: heroMode ? "none" : "0 1px 20px rgba(43,43,43,0.06)",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-14">
            <div className="flex items-center justify-between h-16 lg:h-18">

              {/* Logo */}
              <Link to="/" className="flex items-center gap-2.5 group">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shrink-0"
                  style={{ backgroundColor: heroMode ? "rgba(248,225,231,0.9)" : "var(--rose)" }}
                >
                  <span className="text-[10px] font-bold" style={{ color: "var(--charcoal)" }}>C</span>
                </div>
                <span
                  className="text-xl font-black tracking-[0.18em] uppercase transition-colors duration-300"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: heroMode ? "white" : "var(--charcoal)",
                  }}
                >
                  CAVIZA
                </span>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-10">
                {nav.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className="text-[11px] tracking-[0.22em] uppercase font-medium underline-draw transition-all duration-300"
                    style={{
                      color: heroMode
                        ? isActive(item.href) ? "white" : "rgba(255,255,255,0.65)"
                        : isActive(item.href) ? "var(--charcoal)" : "var(--warm-gray)",
                      fontWeight: isActive(item.href) ? 600 : 500,
                    }}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Actions */}
              <div className="flex items-center gap-5">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="transition-all duration-300 hover:scale-110"
                  style={{ color: heroMode ? "rgba(255,255,255,0.75)" : "var(--warm-gray)" }}
                  aria-label="Search"
                >
                  <Search className="h-4 w-4" />
                </button>

                <button
                  className="hidden md:block transition-all duration-300 hover:scale-110"
                  style={{ color: heroMode ? "rgba(255,255,255,0.75)" : "var(--warm-gray)" }}
                  aria-label="Wishlist"
                >
                  <Heart className="h-4 w-4" />
                </button>

                <Link
                  to="/cart"
                  className="relative transition-all duration-300 hover:scale-110"
                  style={{ color: heroMode ? "rgba(255,255,255,0.75)" : "var(--warm-gray)" }}
                  aria-label="Cart"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {getCartItemsCount() > 0 && (
                    <span
                      className="absolute -top-2 -right-2 text-[9px] font-bold rounded-full h-4 w-4 flex items-center justify-center animate-pulse-ring"
                      style={{ backgroundColor: "var(--rose)", color: "white" }}
                    >
                      {getCartItemsCount()}
                    </span>
                  )}
                </Link>

                <button
                  className="md:hidden transition-all duration-300"
                  style={{ color: heroMode ? "white" : "var(--charcoal)" }}
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label="Menu"
                >
                  {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Search dropdown */}
          {searchOpen && (
            <div
              className="border-t animate-fade-in"
              style={{ backgroundColor: "var(--cream)", borderColor: "var(--border)" }}
            >
              <div className="max-w-7xl mx-auto px-6 lg:px-14 py-5 flex items-center gap-4">
                <Search className="h-4 w-4 shrink-0" style={{ color: "var(--warm-gray)" }} />
                <input
                  autoFocus
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Search bags, shoes, accessories…"
                  className="flex-1 bg-transparent text-sm outline-none"
                  style={{ color: "var(--charcoal)" }}
                />
                {searchVal && (
                  <button onClick={() => setSearchVal("")} style={{ color: "var(--warm-gray)" }}>
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </header>
      </div>

      {/* ── Mobile full-screen menu ── */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 flex flex-col animate-fade-in"
          style={{ backgroundColor: "var(--cream)" }}
        >
          <div
            className="flex items-center justify-between h-16 px-6 border-b"
            style={{ borderColor: "var(--border)" }}
          >
            <span
              className="text-xl font-black tracking-[0.18em] uppercase"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              CAVIZA
            </span>
            <button onClick={() => setMenuOpen(false)} style={{ color: "var(--warm-gray)" }}>
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col items-center justify-center flex-1 gap-8">
            {nav.map((item, i) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-4xl font-light tracking-wide animate-fade-up delay-${(i + 1) * 100}`}
                style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--charcoal)" }}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/cart"
              className="text-4xl font-light tracking-wide animate-fade-up delay-500"
              style={{ fontFamily: "'Cormorant Garamond', serif", color: "var(--charcoal)" }}
            >
              Cart{getCartItemsCount() > 0 && (
                <span className="text-xl ml-2" style={{ color: "var(--rose)" }}>({getCartItemsCount()})</span>
              )}
            </Link>
          </nav>

          <div
            className="pb-10 flex items-center justify-center gap-8 text-[10px] tracking-[0.25em] uppercase"
            style={{ color: "var(--warm-gray)" }}
          >
            <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
            <a href="#" className="hover:text-foreground transition-colors">Pinterest</a>
            <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
