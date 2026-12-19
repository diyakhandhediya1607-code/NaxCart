
const Cart = require('../models/Cart')
const Product = require('../models/Product')

// Add Product to Cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body

    const product = await Product.findById(productId)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    let cart = await Cart.findOne({ user: req.user.id })

    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [],
      })
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId
    )

    if (existingItem) {
      existingItem.quantity += Number(quantity || 1)
    } else {
      cart.items.push({
        product: productId,
        quantity: Number(quantity || 1),
      })
    }

    await cart.save()

    cart = await Cart.findById(cart._id).populate('items.product')

    res.status(200).json({
      success: true,
      message: 'Product added to cart',
      cart,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Get User Cart
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user.id,
    }).populate('items.product')

    res.status(200).json({
      success: true,
      cart: cart || { items: [] },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Remove Product from Cart
exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params

    const cart = await Cart.findOne({
      user: req.user.id,
    })

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      })
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== productId
    )

    await cart.save()

    res.status(200).json({
      success: true,
      message: 'Product removed from cart',
      cart,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Clear Cart
exports.clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({
      user: req.user.id,
    })

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      })
    }

    cart.items = []
    await cart.save()

    res.status(200).json({
      success: true,
      message: 'Cart cleared successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
// Update Cart Item Quantity
exports.updateCartQuantity = async (req, res) => {
  try {
    const { productId } = req.params
    const { quantity } = req.body

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be at least 1',
      })
    }

    const cart = await Cart.findOne({
      user: req.user.id,
    })

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found',
      })
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    )

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Product not found in cart',
      })
    }

    item.quantity = quantity

    await cart.save()

    const updatedCart = await Cart.findById(cart._id)
      .populate('items.product')

    res.status(200).json({
      success: true,
      message: 'Cart quantity updated',
      cart: updatedCart,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}