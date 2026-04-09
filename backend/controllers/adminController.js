const asyncHandler = require('express-async-handler')
const User    = require('../models/User')
const Product = require('../models/Product')
const Order   = require('../models/Order')

// @desc  Dashboard stats
// @route GET /api/admin/stats
const getDashboardStats = asyncHandler(async (req, res) => {
  const [totalUsers, totalProducts, totalOrders, orders] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.find().select('totalPrice status createdAt'),
  ])

  const totalRevenue   = orders.filter(o => o.isPaid).reduce((s, o) => s + o.totalPrice, 0)
  const pendingOrders  = orders.filter(o => o.status === 'pending').length
  const deliveredOrders = orders.filter(o => o.status === 'delivered').length

  // Revenue last 7 days
  const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  const recentOrders = await Order.find({ createdAt: { $gte: sevenDaysAgo }, isPaid: true })
    .select('totalPrice createdAt')

  // Low stock products
  const lowStock = await Product.find({ stock: { $lte: 5 } }).select('name stock category').limit(10)

  res.json({
    success: true,
    stats: {
      totalUsers,
      totalProducts,
      totalOrders,
      totalRevenue,
      pendingOrders,
      deliveredOrders,
      recentRevenue: recentOrders.reduce((s, o) => s + o.totalPrice, 0),
    },
    lowStock,
  })
})

// @desc  Get all orders (admin)
// @route GET /api/admin/orders
const getAllOrders = asyncHandler(async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query
  const query = status ? { status } : {}
  const skip  = (Number(page) - 1) * Number(limit)
  const total = await Order.countDocuments(query)

  const orders = await Order.find(query)
    .populate('user', 'name email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(Number(limit))

  res.json({ success: true, total, orders })
})

// @desc  Update order status (admin)
// @route PUT /api/admin/orders/:id
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body
  const order = await Order.findById(req.params.id)
  if (!order) { res.status(404); throw new Error('Order not found') }

  order.status = status
  if (status === 'delivered') order.deliveredAt = new Date()
  await order.save()

  res.json({ success: true, order })
})

// @desc  Get all users (admin)
// @route GET /api/admin/users
const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 })
  res.json({ success: true, users })
})

// @desc  Delete user (admin)
// @route DELETE /api/admin/users/:id
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id)
  if (!user) { res.status(404); throw new Error('User not found') }
  if (user.role === 'admin') { res.status(400); throw new Error('Cannot delete admin') }
  await user.deleteOne()
  res.json({ success: true, message: 'User deleted' })
})

module.exports = { getDashboardStats, getAllOrders, updateOrderStatus, getAllUsers, deleteUser }
