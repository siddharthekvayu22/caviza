const asyncHandler = require('express-async-handler')
const Razorpay     = require('razorpay')
const crypto       = require('crypto')
const Order        = require('../models/Order')
const Product      = require('../models/Product')

const razorpay = new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})

// @desc  Create order
// @route POST /api/orders
const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentMethod } = req.body

  if (!items?.length) { res.status(400); throw new Error('No order items') }

  // Verify stock & calculate price
  let itemsPrice = 0
  const orderItems = []

  for (const item of items) {
    const product = await Product.findById(item.product)
    if (!product) { res.status(404); throw new Error(`Product not found: ${item.product}`) }
    if (product.stock < item.quantity) {
      res.status(400); throw new Error(`Insufficient stock for ${product.name}`)
    }
    itemsPrice += product.price * item.quantity
    orderItems.push({
      product:  product._id,
      name:     product.name,
      image:    product.images[0]?.url || '',
      price:    product.price,
      quantity: item.quantity,
      size:     item.size || '',
    })
  }

  const shippingPrice = itemsPrice > 2999 ? 0 : 199
  const totalPrice    = itemsPrice + shippingPrice

  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    paymentInfo: { method: paymentMethod || 'cod' },
    itemsPrice,
    shippingPrice,
    totalPrice,
  })

  // Deduct stock
  for (const item of items) {
    await Product.findByIdAndUpdate(item.product, { $inc: { stock: -item.quantity } })
  }

  res.status(201).json({ success: true, order })
})

// @desc  Create Razorpay order
// @route POST /api/orders/razorpay
const createRazorpayOrder = asyncHandler(async (req, res) => {
  const { amount } = req.body // amount in paise
  const options = {
    amount:   Math.round(amount * 100),
    currency: 'INR',
    receipt:  `receipt_${Date.now()}`,
  }
  const rzOrder = await razorpay.orders.create(options)
  res.json({ success: true, order: rzOrder, key: process.env.RAZORPAY_KEY_ID })
})

// @desc  Verify Razorpay payment
// @route POST /api/orders/:id/pay
const verifyPayment = asyncHandler(async (req, res) => {
  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body

  const body      = razorpayOrderId + '|' + razorpayPaymentId
  const expected  = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET).update(body).digest('hex')

  if (expected !== razorpaySignature) {
    res.status(400); throw new Error('Payment verification failed')
  }

  const order = await Order.findById(req.params.id)
  if (!order) { res.status(404); throw new Error('Order not found') }

  order.isPaid              = true
  order.status              = 'processing'
  order.paymentInfo.razorpayOrderId   = razorpayOrderId
  order.paymentInfo.razorpayPaymentId = razorpayPaymentId
  order.paymentInfo.razorpaySignature = razorpaySignature
  order.paymentInfo.paidAt            = new Date()

  await order.save()
  res.json({ success: true, order })
})

// @desc  Get my orders
// @route GET /api/orders/my
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
  res.json({ success: true, orders })
})

// @desc  Get single order
// @route GET /api/orders/:id
const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email')
  if (!order) { res.status(404); throw new Error('Order not found') }
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    res.status(403); throw new Error('Not authorized')
  }
  res.json({ success: true, order })
})

module.exports = { createOrder, createRazorpayOrder, verifyPayment, getMyOrders, getOrder }
