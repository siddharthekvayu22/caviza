import { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { LayoutDashboard, Package, ShoppingBag, Users, LogOut, Menu, X, ChevronRight } from 'lucide-react'

const nav = [
  { label: 'Dashboard', href: '/admin',          icon: LayoutDashboard },
  { label: 'Products',  href: '/admin/products',  icon: Package },
  { label: 'Orders',    href: '/admin/orders',    icon: ShoppingBag },
  { label: 'Users',     href: '/admin/users',     icon: Users },
]

const AdminLayout = () => {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleLogout = () => { logout(); navigate('/') }

  const isActive = (href) => href === '/admin' ? location.pathname === '/admin' : location.pathname.startsWith(href)

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#f5f0eb', fontFamily: 'Inter, sans-serif' }}>

      {/* ── Sidebar ── */}
      <aside
        className="flex flex-col transition-all duration-300 shrink-0"
        style={{
          width: sidebarOpen ? '240px' : '64px',
          backgroundColor: 'var(--charcoal)',
          color: 'var(--cream)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 h-16 border-b" style={{ borderColor: 'rgba(255,248,240,0.1)' }}>
          {sidebarOpen && (
            <span className="text-lg font-black tracking-[0.15em] uppercase" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              CAVIZA
            </span>
          )}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="opacity-50 hover:opacity-100 transition-opacity ml-auto">
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 py-6 space-y-1 px-2">
          {nav.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              to={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded transition-all duration-200 group"
              style={{
                backgroundColor: isActive(href) ? 'rgba(248,225,231,0.15)' : 'transparent',
                color: isActive(href) ? 'var(--blush)' : 'rgba(255,248,240,0.55)',
              }}
              onMouseEnter={(e) => { if (!isActive(href)) e.currentTarget.style.backgroundColor = 'rgba(255,248,240,0.07)' }}
              onMouseLeave={(e) => { if (!isActive(href)) e.currentTarget.style.backgroundColor = 'transparent' }}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {sidebarOpen && <span className="text-xs tracking-[0.15em] uppercase font-medium">{label}</span>}
              {sidebarOpen && isActive(href) && <ChevronRight className="h-3 w-3 ml-auto" style={{ color: 'var(--rose)' }} />}
            </Link>
          ))}
        </nav>

        {/* User + logout */}
        <div className="px-2 pb-6 border-t pt-4" style={{ borderColor: 'rgba(255,248,240,0.1)' }}>
          {sidebarOpen && (
            <div className="px-3 mb-3">
              <p className="text-xs font-semibold truncate" style={{ color: 'var(--cream)' }}>{user?.name}</p>
              <p className="text-[10px] truncate" style={{ color: 'rgba(255,248,240,0.4)' }}>{user?.email}</p>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded transition-all duration-200"
            style={{ color: 'rgba(255,248,240,0.4)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--rose)'; e.currentTarget.style.backgroundColor = 'rgba(255,248,240,0.07)' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,248,240,0.4)'; e.currentTarget.style.backgroundColor = 'transparent' }}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {sidebarOpen && <span className="text-xs tracking-[0.15em] uppercase font-medium">Logout</span>}
          </button>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-8 border-b bg-white" style={{ borderColor: 'var(--border)' }}>
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase font-medium" style={{ color: 'var(--rose)' }}>Admin Panel</p>
            <p className="text-sm font-semibold capitalize">{location.pathname.split('/').pop() || 'Dashboard'}</p>
          </div>
          <Link to="/" className="text-[11px] tracking-[0.2em] uppercase font-medium opacity-50 hover:opacity-100 transition-opacity">
            ← View Store
          </Link>
        </header>

        <main className="flex-1 p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
