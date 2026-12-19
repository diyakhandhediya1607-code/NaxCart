
const Product = require('../models/Product')

// Add Product
exports.addProduct = async (req, res) => {
  try {
    const productData = {
      ...req.body,
    }

    if (req.file) {
      productData.thumbnail = `/uploads/${req.file.filename}`
    }

    const product = await Product.create(productData)

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      product,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Get All Products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find()

    res.status(200).json({
      success: true,
      totalProducts: products.length,
      products,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Get Single Product
exports.getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    res.status(200).json({
      success: true,
      product,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const updateData = {
      ...req.body,
    }

    if (req.file) {
      updateData.thumbnail = `/uploads/${req.file.filename}`
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    )

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      product,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    res.status(200).json({
      success: true,
      message: 'Product deleted successfully',
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}
 
