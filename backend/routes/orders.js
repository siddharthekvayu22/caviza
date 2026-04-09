const router = require('express').Router()
const { createOrder, createRazorpayOrder, verifyPayment, getMyOrders, getOrder } = require('../controllers/orderController')
const { protect } = require('../middleware/auth')

router.post('/',          protect, createOrder)
router.post('/razorpay',  protect, createRazorpayOrder)
router.post('/:id/pay',   protect, verifyPayment)
router.get ('/my',        protect, getMyOrders)
router.get ('/:id',       protect, getOrder)

module.exports = router
