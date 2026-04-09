const router = require('express').Router()
const { getDashboardStats, getAllOrders, updateOrderStatus, getAllUsers, deleteUser } = require('../controllers/adminController')
const { protect, adminOnly } = require('../middleware/auth')

router.use(protect, adminOnly)

router.get   ('/stats',         getDashboardStats)
router.get   ('/orders',        getAllOrders)
router.put   ('/orders/:id',    updateOrderStatus)
router.get   ('/users',         getAllUsers)
router.delete('/users/:id',     deleteUser)

module.exports = router
