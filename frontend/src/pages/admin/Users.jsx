import { useEffect, useState } from 'react'
import { adminAPI } from '../../services/api'
import { Trash2, Shield, User } from 'lucide-react'
import toast from 'react-hot-toast'

const AdminUsers = () => {
  const [users, setUsers]     = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    adminAPI.getAllUsers()
      .then(d => setUsers(d.users))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const onDelete = async (id) => {
    if (!confirm('Delete this user?')) return
    try {
      await adminAPI.deleteUser(id)
      toast.success('User deleted')
      load()
    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[10px] tracking-[0.35em] uppercase font-medium mb-1" style={{ color: 'var(--rose)' }}>✦ Manage</p>
        <h1 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Users</h1>
      </div>

      <div className="bg-white rounded-sm border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
        {loading ? (
          <div className="p-12 text-center text-sm" style={{ color: 'var(--warm-gray)' }}>Loading…</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--beige)' }}>
                {['User', 'Email', 'Role', 'Joined', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-[10px] tracking-[0.2em] uppercase font-semibold" style={{ color: 'var(--warm-gray)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {users.map(u => (
                <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{ backgroundColor: u.role === 'admin' ? 'var(--blush)' : 'var(--beige)', color: 'var(--charcoal)' }}>
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3" style={{ color: 'var(--warm-gray)' }}>{u.email}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-1 text-[10px] font-bold uppercase w-fit px-2 py-0.5 rounded"
                      style={{ backgroundColor: u.role === 'admin' ? 'var(--blush)' : 'var(--beige)', color: 'var(--charcoal)' }}>
                      {u.role === 'admin' ? <Shield className="h-2.5 w-2.5" /> : <User className="h-2.5 w-2.5" />}
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: 'var(--warm-gray)' }}>
                    {new Date(u.createdAt).toLocaleDateString('en-IN')}
                  </td>
                  <td className="px-4 py-3">
                    {u.role !== 'admin' && (
                      <button onClick={() => onDelete(u._id)} className="p-1.5 rounded hover:bg-red-50 text-red-400 hover:text-red-600 transition-colors">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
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

export default AdminUsers
