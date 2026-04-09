import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useAuthPrompt } from '../components/AuthPrompt'
import { productAPI } from '../services/api'
import { ArrowLeft, Plus, Minus, Heart, Share2, Star, Truck, RotateCcw, Shield, Check, Loader2 } from 'lucide-react'

const fmt = (p) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(p)

const ProductDetail = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const { user } = useAuth()
  const { showPrompt } = useAuthPrompt()

  const [product, setProduct]   = useState(null)
  const [loading, setLoading]   = useState(true)
  const [related, setRelated]   = useState([])

  const [qty, setQty]           = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [size, setSize]         = useState(null)
  const [wishlist, setWishlist] = useState(false)
  const [added, setAdded]       = useState(false)

  // Fetch product
  useEffect(() => {
    setLoading(true)
    setActiveImg(0)
    productAPI.getOne(id)
      .then(data => {
        setProduct(data.product)
        // Fetch related
        return productAPI.getAll(`category=${data.product.category}&limit=4`)
      })
      .then(data => {
        setRelated((data.products || []).filter(p => p._id !== id).slice(0, 4))
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-28" style={{ backgroundColor: 'var(--cream)' }}>
        <Loader2 className="h-8 w-8 animate-spin" style={{ color: 'var(--rose)' }} />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-28" style={{ backgroundColor: 'var(--cream)' }}>
        <div className="text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase mb-4" style={{ color: 'var(--rose)' }}>404</p>
          <h2 className="text-5xl font-light mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Product Not Found</h2>
          <Link to="/products" className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-semibold hover:opacity-60 transition-opacity">
            <ArrowLeft className="h-3 w-3" /> Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  const images   = product.images?.length ? product.images : [{ url: '', publicId: '' }]
  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0
  const sizes = product.sizes?.length ? product.sizes : ['XS', 'S', 'M', 'L', 'XL']

  const handleAdd = () => {
    if (!user) { showPrompt('cart'); return }
    addToCart({
      id:            product._id,
      name:          product.name,
      price:         product.price,
      originalPrice: product.originalPrice,
      image:         images[0]?.url || '',
      category:      product.category,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleWishlist = () => {
    if (!user) { showPrompt('wishlist'); return }
    setWishlist(!wishlist)
  }

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: 'var(--cream)' }}>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-6">
        <div className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--warm-gray)' }}>
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-foreground transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-foreground transition-colors capitalize">{product.category}</Link>
          <span>/</span>
          <span style={{ color: 'var(--charcoal)' }} className="truncate max-w-40">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-14 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* ── Image Gallery ── */}
          <div className="space-y-3">
            <div className="img-reveal overflow-hidden aspect-4/5" style={{ backgroundColor: 'var(--beige)' }}>
              {images[activeImg]?.url ? (
                <img
                  src={images[activeImg].url}
                  alt={product.name}
                  className="w-full h-full object-cover transition-opacity duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-sm" style={{ color: 'var(--warm-gray)' }}>
                  No Image
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className="overflow-hidden aspect-square transition-all duration-200"
                    style={{
                      backgroundColor: 'var(--beige)',
                      outline:        activeImg === i ? '2px solid var(--charcoal)' : '2px solid transparent',
                      outlineOffset:  '2px',
                      opacity:        activeImg === i ? 1 : 0.6,
                    }}
                  >
                    <img src={img.url} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Product Info ── */}
          <div className="lg:pt-2">
            <p className="text-[10px] tracking-[0.4em] uppercase font-medium mb-3" style={{ color: 'var(--rose)' }}>
              ✦ &nbsp; {product.category}
            </p>
            <h1 className="font-light leading-tight mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              {product.name}
            </h1>

            {/* Rating */}
            {product.numReviews > 0 && (
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-0.5">
                  {Array(5).fill(null).map((_, i) => (
                    <Star key={i} className="h-3 w-3"
                      style={{ fill: i < Math.floor(product.rating) ? 'var(--rose)' : 'transparent', color: 'var(--rose)' }} />
                  ))}
                </div>
                <span className="text-xs" style={{ color: 'var(--warm-gray)' }}>
                  {Number(product.rating).toFixed(1)} · {product.numReviews} reviews
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-center gap-4 py-5 mb-6 border-y" style={{ borderColor: 'var(--border)' }}>
              <span className="text-3xl font-semibold">{fmt(product.price)}</span>
              {discount > 0 && (
                <>
                  <span className="text-lg line-through" style={{ color: 'var(--warm-gray)' }}>{fmt(product.originalPrice)}</span>
                  <span className="text-[10px] tracking-[0.2em] uppercase font-bold px-2.5 py-1"
                    style={{ backgroundColor: 'var(--rose)', color: 'white' }}>
                    -{discount}%
                  </span>
                </>
              )}
            </div>

            {/* Stock badge */}
            <div className="mb-5">
              {product.stock > 0 ? (
                <span className="text-[10px] tracking-[0.2em] uppercase font-semibold px-3 py-1.5"
                  style={{ backgroundColor: '#d1fae5', color: '#065f46' }}>
                  ✓ In Stock ({product.stock} left)
                </span>
              ) : (
                <span className="text-[10px] tracking-[0.2em] uppercase font-semibold px-3 py-1.5"
                  style={{ backgroundColor: '#fee2e2', color: '#991b1b' }}>
                  Out of Stock
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--warm-gray)' }}>
              {product.description}
            </p>

            {/* Size */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11px] tracking-[0.22em] uppercase font-semibold">Select Size</p>
                <button className="text-[10px] tracking-[0.2em] uppercase underline-draw" style={{ color: 'var(--warm-gray)' }}>
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {sizes.map(s => (
                  <button key={s} onClick={() => setSize(s)}
                    className="w-12 h-12 text-xs font-semibold border transition-all duration-200"
                    style={{
                      backgroundColor: size === s ? 'var(--charcoal)' : 'transparent',
                      color:           size === s ? 'var(--cream)'    : 'var(--charcoal)',
                      borderColor:     size === s ? 'var(--charcoal)' : 'var(--border)',
                    }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-5 mb-8">
              <p className="text-[11px] tracking-[0.22em] uppercase font-semibold">Qty</p>
              <div className="flex items-center border" style={{ borderColor: 'var(--border)' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1}
                  className="w-10 h-10 flex items-center justify-center transition-colors hover:bg-muted disabled:opacity-30">
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-12 text-center text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} disabled={qty >= product.stock}
                  className="w-10 h-10 flex items-center justify-center transition-colors hover:bg-muted disabled:opacity-30">
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAdd}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-3 py-4 text-[11px] tracking-[0.28em] uppercase font-semibold transition-all duration-300 disabled:opacity-40"
                style={{ backgroundColor: added ? 'var(--rose)' : 'var(--charcoal)', color: 'var(--cream)' }}
              >
                {added ? <><Check className="h-3.5 w-3.5" /> Added!</> : 'Add to Cart'}
              </button>
              <button onClick={handleWishlist}
                className="w-14 border flex items-center justify-center transition-all duration-200 hover:bg-muted"
                style={{ borderColor: wishlist ? 'var(--rose)' : 'var(--border)', color: wishlist ? 'var(--rose)' : 'var(--charcoal)' }}>
                <Heart className={`h-4 w-4 ${wishlist ? 'fill-current' : ''}`} />
              </button>
              <button className="w-14 border flex items-center justify-center transition-colors hover:bg-muted"
                style={{ borderColor: 'var(--border)' }}>
                <Share2 className="h-4 w-4" />
              </button>
            </div>

            {/* Features */}
            {product.features?.length > 0 && (
              <div className="border-t pt-7 mb-7" style={{ borderColor: 'var(--border)' }}>
                <p className="text-[11px] tracking-[0.22em] uppercase font-semibold mb-4">Details</p>
                <ul className="space-y-2.5">
                  {product.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm" style={{ color: 'var(--warm-gray)' }}>
                      <span className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: 'var(--rose)' }} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Shipping perks */}
            <div className="grid grid-cols-3 gap-4 p-6 text-center"
              style={{ backgroundColor: 'var(--blush)', border: '1px solid var(--rose)' }}>
              {[
                { icon: Truck,     label: 'Free Shipping', sub: 'Over ₹2,999' },
                { icon: RotateCcw, label: 'Easy Returns',  sub: '30 days' },
                { icon: Shield,    label: 'Secure Pay',    sub: '100% safe' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label}>
                  <Icon className="h-4 w-4 mx-auto mb-2" style={{ color: 'var(--rose)' }} />
                  <p className="text-[10px] font-semibold tracking-wide">{label}</p>
                  <p className="text-[10px] mt-0.5" style={{ color: 'var(--warm-gray)' }}>{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-24 border-t pt-16" style={{ borderColor: 'var(--border)' }}>
            <p className="text-[10px] tracking-[0.4em] uppercase font-medium mb-2" style={{ color: 'var(--rose)' }}>✦ &nbsp; You May Also Like</p>
            <h2 className="text-4xl font-light mb-12" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Related Pieces</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-7">
              {related.map(p => {
                const rImg = p.images?.[0]?.url || ''
                return (
                  <div key={p._id} className="luxury-card group">
                    <Link to={`/products/${p._id}`}>
                      <div className="img-reveal overflow-hidden aspect-3/4 mb-4" style={{ backgroundColor: 'var(--beige)' }}>
                        {rImg
                          ? <img src={rImg} alt={p.name} className="w-full h-full object-cover" />
                          : <div className="w-full h-full" style={{ backgroundColor: 'var(--beige)' }} />
                        }
                      </div>
                    </Link>
                    <Link to={`/products/${p._id}`}>
                      <p className="text-sm font-medium underline-draw">{p.name}</p>
                    </Link>
                    <p className="text-sm mt-1" style={{ color: 'var(--warm-gray)' }}>{fmt(p.price)}</p>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductDetail
