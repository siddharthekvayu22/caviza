import { useEffect, useState } from 'react'
import { adminAPI } from '../../services/api'
import { ShoppingBag, Users, Package, TrendingUp, AlertTriangle } from 'lucide-react'

const fmt = (p) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(p)

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white p-6 rounded-sm border" style={{ borderColor: 'var(--border)' }}>
    <div className="flex items-start justify-between mb-4">
      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: color + '20' }}>
        <Icon className="h-5 w-5" style={{ color }} />
      </div>
    </div>
    <p className="text-2xl font-bold mb-1">{value}</p>
    <p className="text-xs tracking-[0.2em] uppercase" style={{ color: 'var(--warm-gray)' }}>{label}</p>
  </div>
)

const Dashboard = () => {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    adminAPI.getStats()
      .then(d => setData(d))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="flex items-center justify-center h-64 text-sm" style={{ color: 'var(--warm-gray)' }}>Loading…</div>

  const { stats, lowStock } = data || {}

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[10px] tracking-[0.35em] uppercase font-medium mb-1" style={{ color: 'var(--rose)' }}>✦ Overview</p>
        <h1 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Dashboard</h1>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={TrendingUp} label="Total Revenue"   value={fmt(stats?.totalRevenue || 0)}   color="var(--rose)" />
        <StatCard icon={ShoppingBag} label="Total Orders"   value={stats?.totalOrders || 0}          color="#8b5cf6" />
        <StatCard icon={Package}     label="Products"       value={stats?.totalProducts || 0}        color="#0ea5e9" />
        <StatCard icon={Users}       label="Customers"      value={stats?.totalUsers || 0}           color="#10b981" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Order status */}
        <div className="bg-white p-6 rounded-sm border" style={{ borderColor: 'var(--border)' }}>
          <p className="text-[10px] tracking-[0.25em] uppercase font-semibold mb-5">Order Status</p>
          <div className="space-y-4">
            {[
              { label: 'Pending',   value: stats?.pendingOrders || 0,   color: '#f59e0b' },
              { label: 'Delivered', value: stats?.deliveredOrders || 0, color: '#10b981' },
            ].map(({ label, value, color }) => (
              <div key={label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-sm">{label}</span>
                </div>
                <span className="text-sm font-bold">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Low stock */}
        <div className="bg-white p-6 rounded-sm border" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle className="h-4 w-4" style={{ color: 'var(--rose)' }} />
            <p className="text-[10px] tracking-[0.25em] uppercase font-semibold">Low Stock Alert</p>
          </div>
          {lowStock?.length === 0 ? (
            <p className="text-sm" style={{ color: 'var(--warm-gray)' }}>All products well stocked ✓</p>
          ) : (
            <div className="space-y-3">
              {lowStock?.map(p => (
                <div key={p._id} className="flex items-center justify-between">
                  <span className="text-sm truncate">{p.name}</span>
                  <span
                    className="text-xs font-bold px-2 py-0.5 rounded"
                    style={{ backgroundColor: p.stock === 0 ? '#fee2e2' : '#fef3c7', color: p.stock === 0 ? '#dc2626' : '#d97706' }}
                  >
                    {p.stock} left
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
