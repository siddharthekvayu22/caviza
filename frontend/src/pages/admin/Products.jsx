import { useEffect, useState } from 'react'
import { productAPI } from '../../services/api'
import { Plus, Pencil, Trash2, X, Upload, Check } from 'lucide-react'
import toast from 'react-hot-toast'

const EMPTY = { name: '', description: '', price: '', originalPrice: '', category: 'bags', stock: '', features: '', sizes: '', isFeatured: false, isNewArrival: false }

const AdminProducts = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [modal, setModal]       = useState(false)
  const [editing, setEditing]   = useState(null)
  const [form, setForm]         = useState(EMPTY)
  const [files, setFiles]       = useState([])
  const [saving, setSaving]     = useState(false)

  const load = () => {
    setLoading(true)
    productAPI.getAll('limit=100')
      .then(d => setProducts(d.products))
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const openCreate = () => { setEditing(null); setForm(EMPTY); setFiles([]); setModal(true) }
  const openEdit   = (p) => {
    setEditing(p)
    setForm({
      name: p.name, description: p.description, price: p.price, originalPrice: p.originalPrice,
      category: p.category, stock: p.stock,
      features: p.features.join(', '), sizes: p.sizes.join(', '),
      isFeatured: p.isFeatured, isNewArrival: p.isNewArrival,
    })
    setFiles([])
    setModal(true)
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const fd = new FormData()
      Object.entries(form).forEach(([k, v]) => fd.append(k, v))
      // Convert comma-separated to JSON arrays
      fd.set('features', JSON.stringify(form.features.split(',').map(s => s.trim()).filter(Boolean)))
      fd.set('sizes',    JSON.stringify(form.sizes.split(',').map(s => s.trim()).filter(Boolean)))
      files.forEach(f => fd.append('images', f))

      if (editing) {
        await productAPI.update(editing._id, fd)
        toast.success('Product updated')
      } else {
        await productAPI.create(fd)
        toast.success('Product created')
      }
      setModal(false)
      load()
    } catch (err) {
      toast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  const onDelete = async (id) => {
    if (!confirm('Delete this product?')) return
    try {
      await productAPI.delete(id)
      toast.success('Deleted')
      load()
    } catch (err) {
      toast.error(err.message)
    }
  }

  const fmt = (p) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(p)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[10px] tracking-[0.35em] uppercase font-medium mb-1" style={{ color: 'var(--rose)' }}>✦ Manage</p>
          <h1 className="text-3xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Products</h1>
        </div>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase font-semibold transition-opacity hover:opacity-80"
          style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}
        >
          <Plus className="h-3.5 w-3.5" /> Add Product
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-sm border overflow-hidden" style={{ borderColor: 'var(--border)' }}>
        {loading ? (
          <div className="p-12 text-center text-sm" style={{ color: 'var(--warm-gray)' }}>Loading…</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--beige)' }}>
                {['Image', 'Name', 'Category', 'Price', 'Stock', 'Status', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-[10px] tracking-[0.2em] uppercase font-semibold" style={{ color: 'var(--warm-gray)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
              {products.map(p => (
                <tr key={p._id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="w-12 h-14 overflow-hidden rounded" style={{ backgroundColor: 'var(--beige)' }}>
                      <img src={p.images[0]?.url} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium max-w-[180px] truncate">{p.name}</td>
                  <td className="px-4 py-3 capitalize text-xs tracking-widest" style={{ color: 'var(--warm-gray)' }}>{p.category}</td>
                  <td className="px-4 py-3 font-semibold">{fmt(p.price)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${p.stock === 0 ? 'bg-red-100 text-red-600' : p.stock <= 5 ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {p.isFeatured   && <span className="text-[9px] px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--blush)', color: 'var(--charcoal)' }}>Featured</span>}
                      {p.isNewArrival && <span className="text-[9px] px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--beige)', color: 'var(--charcoal)' }}>New</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded hover:bg-gray-100 transition-colors" style={{ color: 'var(--warm-gray)' }}>
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => onDelete(p._id)} className="p-1.5 rounded hover:bg-red-50 transition-colors text-red-400 hover:text-red-600">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(43,43,43,0.6)' }}>
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: 'var(--border)' }}>
              <h2 className="text-xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                {editing ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button onClick={() => setModal(false)} className="opacity-40 hover:opacity-100"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={onSubmit} className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">Product Name *</label>
                  <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                    className="w-full border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors" style={{ borderColor: 'var(--border)' }} />
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">Price (₹) *</label>
                  <input required type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})}
                    className="w-full border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors" style={{ borderColor: 'var(--border)' }} />
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">Original Price (₹)</label>
                  <input type="number" value={form.originalPrice} onChange={e => setForm({...form, originalPrice: e.target.value})}
                    className="w-full border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors" style={{ borderColor: 'var(--border)' }} />
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">Category *</label>
                  <select required value={form.category} onChange={e => setForm({...form, category: e.target.value})}
                    className="w-full border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors bg-white" style={{ borderColor: 'var(--border)' }}>
                    <option value="bags">Bags</option>
                    <option value="shoes">Shoes</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">Stock *</label>
                  <input required type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})}
                    className="w-full border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors" style={{ borderColor: 'var(--border)' }} />
                </div>
                <div className="col-span-2">
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">Description *</label>
                  <textarea required rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})}
                    className="w-full border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors resize-none" style={{ borderColor: 'var(--border)' }} />
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">Features (comma separated)</label>
                  <input value={form.features} onChange={e => setForm({...form, features: e.target.value})} placeholder="Genuine leather, Adjustable strap"
                    className="w-full border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors" style={{ borderColor: 'var(--border)' }} />
                </div>
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">Sizes (comma separated)</label>
                  <input value={form.sizes} onChange={e => setForm({...form, sizes: e.target.value})} placeholder="XS, S, M, L, XL"
                    className="w-full border px-3 py-2.5 text-sm outline-none focus:border-foreground transition-colors" style={{ borderColor: 'var(--border)' }} />
                </div>
                <div className="col-span-2 flex gap-6">
                  {[['isFeatured','Featured'], ['isNewArrival','New Arrival']].map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2 cursor-pointer">
                      <div
                        onClick={() => setForm({...form, [key]: !form[key]})}
                        className="w-5 h-5 border flex items-center justify-center transition-colors"
                        style={{ backgroundColor: form[key] ? 'var(--charcoal)' : 'transparent', borderColor: form[key] ? 'var(--charcoal)' : 'var(--border)' }}
                      >
                        {form[key] && <Check className="h-3 w-3 text-white" />}
                      </div>
                      <span className="text-sm">{label}</span>
                    </label>
                  ))}
                </div>

                {/* Image upload */}
                <div className="col-span-2">
                  <label className="text-[10px] tracking-[0.2em] uppercase font-semibold block mb-1.5">
                    Images {editing ? '(leave empty to keep existing)' : '*'}
                  </label>
                  <label
                    className="flex flex-col items-center justify-center gap-2 border-2 border-dashed py-8 cursor-pointer transition-colors hover:border-foreground"
                    style={{ borderColor: 'var(--border)' }}
                  >
                    <Upload className="h-5 w-5 opacity-40" />
                    <span className="text-xs" style={{ color: 'var(--warm-gray)' }}>
                      {files.length > 0 ? `${files.length} file(s) selected` : 'Click to upload images (max 5)'}
                    </span>
                    <input type="file" multiple accept="image/*" className="hidden"
                      onChange={e => setFiles(Array.from(e.target.files).slice(0, 5))} />
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving}
                  className="flex-1 py-3 text-[11px] tracking-[0.25em] uppercase font-semibold transition-opacity hover:opacity-80 disabled:opacity-50"
                  style={{ backgroundColor: 'var(--charcoal)', color: 'var(--cream)' }}>
                  {saving ? 'Saving…' : editing ? 'Update Product' : 'Create Product'}
                </button>
                <button type="button" onClick={() => setModal(false)}
                  className="px-6 py-3 text-[11px] tracking-[0.25em] uppercase font-semibold border transition-colors hover:bg-gray-50"
                  style={{ borderColor: 'var(--border)' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminProducts
