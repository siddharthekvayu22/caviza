import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ArrowRight, Tag } from 'lucide-react'

const fmt = (p) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(p)

const Cart = () => {
  const { items, removeFromCart, updateQuantity, clearCart, getCartTotal } = useCart()
  const subtotal = getCartTotal()
  const shipping = subtotal > 2999 ? 0 : 199
  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-28" style={{ backgroundColor: 'var(--cream)' }}>
        <div className="text-center px-6">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ backgroundColor: 'var(--blush)' }}
          >
            <ShoppingBag className="h-8 w-8" style={{ color: 'var(--rose)' }} />
          </div>
          <p className="text-[10px] tracking-[0.4em] uppercase mb-3" style={{ color: 'var(--rose)' }}>Empty</p>
          <h2 className="text-5xl font-light mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Your Cart</h2>
          <p className="text-sm mb-10" style={{ color: 'var(--warm-gray)' }}>Nothing here yet. Start exploring.</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-3 text-[11px] tracking-[0.28em] uppercase font-semibold px-9 py-4 transition-all duration-300 hover:gap-5"
            style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}
          >
            Shop Now <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-28" style={{ backgroundColor: 'var(--cream)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-14 py-12">

        {/* Header */}
        <div className="border-b pb-8 mb-10" style={{ borderColor: 'var(--border)' }}>
          <p className="text-[10px] tracking-[0.4em] uppercase font-medium mb-2" style={{ color: 'var(--rose)' }}>✦ &nbsp; Review</p>
          <h1 className="text-5xl lg:text-6xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Your Cart
          </h1>
          <p className="text-sm mt-2" style={{ color: 'var(--warm-gray)' }}>
            {items.length} {items.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

          {/* ── Cart Items ── */}
          <div className="lg:col-span-2 divide-y" style={{ borderColor: 'var(--border)' }}>
            {items.map((item) => (
              <div key={item.id} className="flex gap-6 py-8">
                <Link to={`/products/${item.id}`} className="shrink-0">
                  <div
                    className="w-24 h-32 overflow-hidden img-reveal"
                    style={{ backgroundColor: 'var(--beige)' }}
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                </Link>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] tracking-[0.25em] uppercase mb-1" style={{ color: 'var(--warm-gray)' }}>{item.category}</p>
                      <Link to={`/products/${item.id}`}>
                        <h3 className="font-medium text-sm leading-snug underline-draw truncate">{item.name}</h3>
                      </Link>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="shrink-0 transition-all duration-200 hover:scale-110"
                      style={{ color: 'var(--warm-gray)' }}
                      aria-label="Remove"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border" style={{ borderColor: 'var(--border)' }}>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="w-9 h-9 flex items-center justify-center transition-colors hover:bg-muted disabled:opacity-30"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-10 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center transition-colors hover:bg-muted"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">{fmt(item.price * item.quantity)}</p>
                      {item.quantity > 1 && (
                        <p className="text-[10px] mt-0.5" style={{ color: 'var(--warm-gray)' }}>{fmt(item.price)} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-6 flex items-center justify-between">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-semibold opacity-50 hover:opacity-100 transition-opacity"
              >
                <ArrowLeft className="h-3 w-3" /> Continue Shopping
              </Link>
              <button
                onClick={clearCart}
                className="text-[11px] tracking-[0.22em] uppercase font-semibold opacity-30 hover:opacity-100 transition-opacity"
              >
                Clear All
              </button>
            </div>
          </div>

          {/* ── Order Summary ── */}
          <div className="lg:col-span-1">
            <div
              className="p-8 sticky top-24"
              style={{ backgroundColor: 'var(--blush)', border: '1px solid var(--rose)' }}
            >
              <p className="text-[11px] tracking-[0.28em] uppercase font-semibold mb-7">Order Summary</p>

              <div className="space-y-4 text-sm mb-6">
                <div className="flex justify-between">
                  <span style={{ color: 'var(--warm-gray)' }}>Subtotal</span>
                  <span className="font-medium">{fmt(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: 'var(--warm-gray)' }}>Shipping</span>
                  <span className="font-medium" style={{ color: shipping === 0 ? 'var(--rose)' : 'inherit' }}>
                    {shipping === 0 ? '✦ Free' : fmt(shipping)}
                  </span>
                </div>
                {subtotal < 2999 && (
                  <p className="text-[11px] pt-2 border-t" style={{ color: 'var(--warm-gray)', borderColor: 'var(--rose)' }}>
                    Add {fmt(2999 - subtotal)} more for free shipping
                  </p>
                )}
              </div>

              {/* Promo code */}
              <div className="flex border mb-6" style={{ borderColor: 'var(--rose)' }}>
                <div className="flex items-center pl-3">
                  <Tag className="h-3.5 w-3.5" style={{ color: 'var(--warm-gray)' }} />
                </div>
                <input
                  type="text"
                  placeholder="Promo code"
                  className="flex-1 bg-transparent text-xs px-3 py-3 outline-none placeholder:text-muted-foreground"
                />
                <button
                  className="px-4 text-[10px] tracking-[0.2em] uppercase font-semibold transition-opacity hover:opacity-60"
                  style={{ borderLeft: '1px solid var(--rose)' }}
                >
                  Apply
                </button>
              </div>

              <div
                className="flex justify-between items-center py-5 border-y mb-7"
                style={{ borderColor: 'var(--rose)' }}
              >
                <span className="text-[11px] tracking-[0.22em] uppercase font-semibold">Total</span>
                <span className="text-2xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{fmt(total)}</span>
              </div>

              <Link
                to="/checkout"
                className="block w-full text-center text-[11px] tracking-[0.28em] uppercase font-semibold py-4 mb-4 transition-opacity hover:opacity-80"
                style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}
              >
                Proceed to Checkout
              </Link>

              <p className="text-[10px] text-center" style={{ color: 'var(--warm-gray)' }}>
                🔒 &nbsp; Secure checkout · SSL encrypted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
