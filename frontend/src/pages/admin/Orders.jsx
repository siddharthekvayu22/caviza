import { useEffect, useState } from 'react'
import { adminAPI } from '../../services/api'
import toast from 'react-hot-toast'

const fmt = (p) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(p)

const STATUS_COLORS = {
  pending:    { bg: '#fef3c7', color: '#d97706' },
  processing: { bg: '#dbeafe', color: '#2563eb' },
  shipped:    { bg: '#ede9fe', color: '#7c3aed' },
  delivered:  { bg: '#d1fae5', color: '#059669' },
  cancelled:  { bg: '#fee2e2', color: '#dc2626' },
}

const AdminOrders = () => {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter]   = useState('')

  const load = () => {
    setLoading(true)
    adminAPI.getAllOrders(filter ? `status=${filter}` : '')
      .then(d => setOrders(d.orders))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [filter])

  const updateStatus = async (id, status) => {
    try {
      await adminAPI.updateOrderStatus(id, { status })
      toast.success('Status updated')
      load()
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p className="text-[10px] tracking-[0.35em] uppercase font-medium mb-1" style={{ color: 'var(--rose)' }}>✦ Manage</p>
          <h1 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Orders</h1>
        </div>
        <select
          value={filter} onChange={e => setFilter(e.target.value)}
          className="border px-4 py-2 text-sm bg-white outline-none" style={{ borderColor: 'var(--border)' }}
        >
          <option value="">All Status</option>
          {['pending','processing','shipped','delivered','cancelled'].map(s => (
            <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-sm border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
        {loading ? (
          <div className="p-12 text-center text-sm" style={{ color: 'var(--warm-gray)' }}>Loading…</div>
        ) : orders.length === 0 ? (
          <div className="p-12 text-center text-sm" style={{ color: 'var(--warm-gray)' }}>No orders found</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--beige)' }}>
                {['Order ID', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', 'Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-[10px] tracking-[0.2em] uppercase font-semibold" style={{ color: 'var(--warm-gray)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {orders.map(o => (
                <tr key={o._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs">{o._id.slice(-8).toUpperCase()}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium">{o.user?.name}</p>
                    <p className="text-xs" style={{ color: 'var(--warm-gray)' }}>{o.user?.email}</p>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: 'var(--warm-gray)' }}>{o.items.length} item(s)</td>
                  <td className="px-4 py-3 font-semibold">{fmt(o.totalPrice)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${o.isPaid ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {o.isPaid ? 'Paid' : 'Unpaid'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded capitalize"
                      style={STATUS_COLORS[o.status] || {}}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: 'var(--warm-gray)' }}>
                    {new Date(o.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={o.status}
                      onChange={e => updateStatus(o._id, e.target.value)}
                      className="border px-2 py-1 text-xs bg-white outline-none" style={{ borderColor: 'var(--border)' }}
                    >
                      {['pending','processing','shipped','delivered','cancelled'].map(s => (
                        <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default AdminOrders
