
const express = require('express')
const router = express.Router()

const {
  addProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController')

const authMiddleware = require('../middleware/authMiddleware')
const adminMiddleware = require('../middleware/adminMiddleware')
const upload = require('../middleware/uploadMiddleware')

router.post(
  '/',
  authMiddleware,
  adminMiddleware,
  upload.single('thumbnail'),
  addProduct
)

router.get('/', getProducts)
router.get('/:id', getSingleProduct)

router.put(
  '/:id',
  authMiddleware,
  adminMiddleware,
  upload.single('thumbnail'),
  updateProduct
)

router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct)

module.exports = router
