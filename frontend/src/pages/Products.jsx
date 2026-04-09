import React, { useState, useEffect, useCallback } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useAuthPrompt } from '../components/AuthPrompt'
import { productAPI } from '../services/api'
import { SlidersHorizontal, X, ArrowRight, Star, ChevronDown, Loader2 } from 'lucide-react'

const fmt = (p) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(p)

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const CATEGORIES = [
  { id: 'all',         name: 'All Products' },
  { id: 'bags',        name: 'Bags' },
  { id: 'shoes',       name: 'Shoes' },
  { id: 'accessories', name: 'Accessories' },
]

/* ── Skeleton card ── */
const SkeletonCard = () => (
  <div className="animate-pulse">
    <div className="aspect-3/4 mb-4" style={{ backgroundColor: 'var(--beige)' }} />
    <div className="h-3 w-3/4 mb-2 rounded" style={{ backgroundColor: 'var(--beige)' }} />
    <div className="h-3 w-1/3 rounded"      style={{ backgroundColor: 'var(--beige)' }} />
  </div>
)

/* ── Product Card ── */
const ProductCard = ({ product }) => {
  const { addToCart } = useCart()
  const { user } = useAuth()
  const { showPrompt } = useAuthPrompt()
  const [hovered, setHovered] = useState(false)

  // Support both backend (_id, images[]) and static (id, image)
  const pid   = product._id   || product.id
  const img   = product.images?.[0]?.url || product.image || ''
  const price = product.price
  const orig  = product.originalPrice || 0

  const cartProduct = {
    id:            pid,
    name:          product.name,
    price,
    originalPrice: orig,
    image:         img,
    category:      product.category,
  }

  return (
    <div className="luxury-card group">
      <Link to={`/products/${pid}`}>
        <div
          className="img-reveal relative overflow-hidden aspect-3/4 mb-4"
          style={{ backgroundColor: 'var(--beige)' }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {img ? (
            <img src={img} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs" style={{ color: 'var(--warm-gray)' }}>No Image</div>
          )}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{ backgroundColor: 'rgba(43,43,43,0.15)', opacity: hovered ? 1 : 0 }}
          />
          <button
            onClick={(e) => {
              e.preventDefault()
              if (!user) { showPrompt('cart'); return }
              addToCart(cartProduct)
            }}
            className="absolute bottom-0 left-0 right-0 py-3.5 text-[10px] tracking-[0.28em] uppercase font-semibold transition-all duration-300"
            style={{
              backgroundColor: 'var(--cream)',
              color: 'var(--charcoal)',
              opacity: hovered ? 1 : 0,
              transform: hovered ? 'translateY(0)' : 'translateY(100%)',
            }}
          >
            Quick Add
          </button>
          {orig > price && (
            <span className="absolute top-3 left-3 text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1"
              style={{ backgroundColor: 'var(--rose)', color: 'white' }}>
              Sale
            </span>
          )}
          {product.isNewArrival && (
            <span className="absolute top-3 right-3 text-[9px] tracking-[0.2em] uppercase font-bold px-2.5 py-1"
              style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}>
              New
            </span>
          )}
        </div>
      </Link>
      <div className="px-0.5">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/products/${pid}`}>
            <p className="text-sm font-medium leading-snug underline-draw">{product.name}</p>
          </Link>
          {product.rating > 0 && (
            <div className="flex items-center gap-0.5 shrink-0 mt-0.5">
              <Star className="h-2.5 w-2.5 fill-current" style={{ color: 'var(--rose)' }} />
              <span className="text-[10px]" style={{ color: 'var(--warm-gray)' }}>{Number(product.rating).toFixed(1)}</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-sm font-semibold">{fmt(price)}</p>
          {orig > price && (
            <p className="text-xs line-through" style={{ color: 'var(--warm-gray)' }}>{fmt(orig)}</p>
          )}
        </div>
      </div>
    </div>
  )
}

/* ── Filter Accordion ── */
const FilterSection = ({ title, children }) => {
  const [open, setOpen] = useState(true)
  return (
    <div className="border-b py-5" style={{ borderColor: 'var(--border)' }}>
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full text-left">
        <span className="text-[11px] tracking-[0.25em] uppercase font-semibold">{title}</span>
        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          style={{ color: 'var(--warm-gray)' }} />
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  )
}

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const [products, setProducts]   = useState([])
  const [loading, setLoading]     = useState(true)
  const [total, setTotal]         = useState(0)
  const [page, setPage]           = useState(1)
  const [pages, setPages]         = useState(1)

  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all')
  const [sortBy, setSortBy]       = useState(searchParams.get('sort') || 'newest')
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [selectedSizes, setSelectedSizes] = useState([])
  const [filterOpen, setFilterOpen] = useState(true)

  const toggleSize = (s) =>
    setSelectedSizes(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (selectedCategory !== 'all') params.set('category', selectedCategory)
      if (sortBy) params.set('sort', sortBy)
      params.set('page', page)
      params.set('limit', 12)

      const data = await productAPI.getAll(params.toString())
      setProducts(data.products || [])
      setTotal(data.total || 0)
      setPages(data.pages || 1)
    } catch (err) {
      console.error(err)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }, [selectedCategory, sortBy, page])

  useEffect(() => {
    setPage(1)
  }, [selectedCategory, sortBy])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  // Sync category from URL param
  useEffect(() => {
    const cat = searchParams.get('category')
    if (cat) setSelectedCategory(cat)
  }, [searchParams])

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat)
    const p = new URLSearchParams(searchParams)
    if (cat === 'all') p.delete('category')
    else p.set('category', cat)
    setSearchParams(p)
  }

  // Client-side price filter on fetched products
  const filtered = products.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

  const activeFilters = [
    selectedCategory !== 'all' && selectedCategory,
    ...selectedSizes,
  ].filter(Boolean)

  const catLabel = CATEGORIES.find(c => c.id === selectedCategory)?.name || 'All Products'

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: 'var(--cream)' }}>

      {/* ── Page Hero ── */}
      <div className="relative overflow-hidden py-20 lg:py-24 text-center" style={{ backgroundColor: 'var(--beige)' }}>
        <p className="text-[10px] tracking-[0.4em] uppercase font-medium mb-3" style={{ color: 'var(--rose)' }}>
          ✦ &nbsp; Caviza Collection
        </p>
        <h1 className="font-light" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
          {catLabel}
        </h1>
        <p className="text-sm mt-3" style={{ color: 'var(--warm-gray)' }}>
          {loading ? 'Loading…' : `${total} pieces`}
        </p>
        <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full opacity-30" style={{ backgroundColor: 'var(--blush)' }} />
        <div className="absolute -bottom-16 -right-8 w-64 h-64 rounded-full opacity-20" style={{ backgroundColor: 'var(--rose)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-14">
        {/* ── Toolbar ── */}
        <div className="flex items-center justify-between py-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-semibold hover:opacity-60 transition-opacity"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {filterOpen ? 'Hide' : 'Filter'}
            </button>
            {activeFilters.map(f => (
              <span key={f} className="hidden sm:flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase font-medium px-3 py-1.5"
                style={{ backgroundColor: 'var(--blush)', border: '1px solid var(--rose)' }}>
                {f}
                <button onClick={() => {
                  if (f === selectedCategory) handleCategoryChange('all')
                  else toggleSize(f)
                }}>
                  <X className="h-2.5 w-2.5" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] tracking-[0.15em] uppercase hidden sm:block" style={{ color: 'var(--warm-gray)' }}>Sort:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-[11px] tracking-[0.15em] uppercase bg-transparent border-none outline-none cursor-pointer font-semibold"
            >
              <option value="newest">Newest</option>
              <option value="name">A–Z</option>
              <option value="price-low">Price ↑</option>
              <option value="price-high">Price ↓</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-10 py-10">
          {/* ── Sidebar ── */}
          {filterOpen && (
            <aside className="w-52 shrink-0 animate-slide-left">
              <FilterSection title="Category">
                <ul className="space-y-2.5">
                  {CATEGORIES.map(cat => (
                    <li key={cat.id}>
                      <button
                        onClick={() => handleCategoryChange(cat.id)}
                        className="flex items-center justify-between w-full text-left group"
                      >
                        <span className={`text-sm transition-all ${selectedCategory === cat.id ? 'font-semibold' : 'opacity-50 group-hover:opacity-100'}`}>
                          {cat.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </FilterSection>

              <FilterSection title="Price">
                <div className="space-y-2.5">
                  {[
                    [0, 1500,  'Under ₹1,500'],
                    [1500, 3000, '₹1,500 – ₹3,000'],
                    [3000, 5000, '₹3,000 – ₹5,000'],
                    [5000, 10000, 'Above ₹5,000'],
                  ].map(([min, max, label]) => (
                    <button key={label} onClick={() => setPriceRange([min, max])}
                      className={`block text-sm w-full text-left transition-all ${priceRange[0] === min && priceRange[1] === max ? 'font-semibold' : 'opacity-50 hover:opacity-100'}`}>
                      {label}
                    </button>
                  ))}
                  <button onClick={() => setPriceRange([0, 10000])}
                    className="text-[10px] tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity mt-1">
                    Clear
                  </button>
                </div>
              </FilterSection>

              <FilterSection title="Size">
                <div className="flex flex-wrap gap-2">
                  {SIZES.map(size => (
                    <button key={size} onClick={() => toggleSize(size)}
                      className="w-10 h-10 text-xs font-semibold border transition-all duration-200"
                      style={{
                        backgroundColor: selectedSizes.includes(size) ? 'var(--charcoal)' : 'transparent',
                        color:           selectedSizes.includes(size) ? 'var(--cream)'    : 'var(--charcoal)',
                        borderColor:     selectedSizes.includes(size) ? 'var(--charcoal)' : 'var(--border)',
                      }}>
                      {size}
                    </button>
                  ))}
                </div>
              </FilterSection>
            </aside>
          )}

          {/* ── Grid ── */}
          <div className="flex-1">
            {loading ? (
              <div className={`grid gap-5 lg:gap-7 ${filterOpen ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4'}`}>
                {Array(8).fill(null).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <p className="text-5xl font-light mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>No Results</p>
                <p className="text-sm mb-8" style={{ color: 'var(--warm-gray)' }}>Try adjusting your filters.</p>
                <button
                  onClick={() => { handleCategoryChange('all'); setPriceRange([0, 10000]); setSelectedSizes([]) }}
                  className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-semibold hover:opacity-60 transition-opacity"
                >
                  Clear All <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            ) : (
              <>
                <div className={`grid gap-5 lg:gap-7 ${filterOpen ? 'grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4'}`}>
                  {filtered.map(p => <ProductCard key={p._id || p.id} product={p} />)}
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-16">
                    <button
                      onClick={() => setPage(p => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="px-4 py-2 text-[11px] tracking-[0.2em] uppercase font-semibold border transition-all disabled:opacity-30 hover:bg-muted"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      Prev
                    </button>
                    {Array.from({ length: pages }, (_, i) => i + 1).map(n => (
                      <button
                        key={n}
                        onClick={() => setPage(n)}
                        className="w-10 h-10 text-xs font-semibold border transition-all"
                        style={{
                          backgroundColor: page === n ? 'var(--charcoal)' : 'transparent',
                          color:           page === n ? 'var(--cream)'    : 'var(--charcoal)',
                          borderColor:     page === n ? 'var(--charcoal)' : 'var(--border)',
                        }}
                      >
                        {n}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage(p => Math.min(pages, p + 1))}
                      disabled={page === pages}
                      className="px-4 py-2 text-[11px] tracking-[0.2em] uppercase font-semibold border transition-all disabled:opacity-30 hover:bg-muted"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
