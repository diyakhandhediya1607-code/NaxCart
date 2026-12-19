
const express = require('express')
const router = express.Router()

const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require('../controllers/orderController')

const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

// User Routes
router.post('/place', authMiddleware, placeOrder)
router.get('/my-orders', authMiddleware, getMyOrders)

// Admin Routes
router.get('/all', authMiddleware, adminMiddleware, getAllOrders)
router.put('/update-status/:id', authMiddleware, adminMiddleware, updateOrderStatus)

module.exports = router
