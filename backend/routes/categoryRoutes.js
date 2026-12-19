const express = require('express')
const router = express.Router()

const {
  addCategory,
  getCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory,
} = require('../controllers/categoryController')

const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')

// Admin Routes
router.post('/', authMiddleware, adminMiddleware, addCategory)
router.put('/:id', authMiddleware, adminMiddleware, updateCategory)
router.delete('/:id', authMiddleware, adminMiddleware, deleteCategory)

// Public Routes
router.get('/', getCategories)
router.get('/:id', getSingleCategory)

module.exports = router
