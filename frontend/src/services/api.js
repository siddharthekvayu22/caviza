const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const getToken = () => localStorage.getItem('caviza_token')

const headers = (isForm = false) => {
  const h = {}
  const token = getToken()
  if (token) h['Authorization'] = `Bearer ${token}`
  if (!isForm) h['Content-Type'] = 'application/json'
  return h
}

const request = async (method, path, body = null, isForm = false) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(isForm),
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  })
  const data = await res.json()
  if (!data.success) throw new Error(data.message || 'Request failed')
  return data
}

// ── Auth ──
export const authAPI = {
  register: (body)    => request('POST', '/auth/register', body),
  login:    (body)    => request('POST', '/auth/login', body),
  getMe:    ()        => request('GET',  '/auth/me'),
  updateMe: (body)    => request('PUT',  '/auth/me', body),
  changePassword: (b) => request('PUT',  '/auth/password', b),
}

// ── Products ──
export const productAPI = {
  getAll:   (params = '') => request('GET', `/products?${params}`),
  getOne:   (id)          => request('GET', `/products/${id}`),
  create:   (form)        => request('POST', '/products', form, true),
  update:   (id, form)    => request('PUT',  `/products/${id}`, form, true),
  delete:   (id)          => request('DELETE', `/products/${id}`),
  addReview:(id, body)    => request('POST', `/products/${id}/reviews`, body),
}

// ── Orders ──
export const orderAPI = {
  create:          (body) => request('POST', '/orders', body),
  createRazorpay:  (body) => request('POST', '/orders/razorpay', body),
  verifyPayment:   (id, body) => request('POST', `/orders/${id}/pay`, body),
  getMyOrders:     ()     => request('GET',  '/orders/my'),
  getOne:          (id)   => request('GET',  `/orders/${id}`),
}

// ── Admin ──
export const adminAPI = {
  getStats:          ()         => request('GET',    '/admin/stats'),
  getAllOrders:       (params='')=> request('GET',    `/admin/orders?${params}`),
  updateOrderStatus: (id, body) => request('PUT',    `/admin/orders/${id}`, body),
  getAllUsers:        ()         => request('GET',    '/admin/users'),
  deleteUser:        (id)       => request('DELETE', `/admin/users/${id}`),
}
