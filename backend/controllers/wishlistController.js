
const Wishlist = require('../models/Wishlist')
const Product = require('../models/Product')

// Add Product to Wishlist
exports.addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body

    const product = await Product.findById(productId)

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    let wishlist = await Wishlist.findOne({
      user: req.user.id,
    })

    if (!wishlist) {
      wishlist = await Wishlist.create({
        user: req.user.id,
        products: [],
      })
    }

    const alreadyExists = wishlist.products.some(
      (id) => id.toString() === productId
    )

    if (alreadyExists) {
      return res.status(400).json({
        success: false,
        message: 'Product already in wishlist',
      })
    }

    wishlist.products.push(productId)

    await wishlist.save()

    wishlist = await Wishlist.findById(wishlist._id)
      .populate('products')

    res.status(200).json({
      success: true,
      message: 'Product added to wishlist',
      wishlist,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Get User Wishlist
exports.getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({
      user: req.user.id,
    }).populate('products')

    res.status(200).json({
      success: true,
      wishlist: wishlist || { products: [] },
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}

// Remove Product from Wishlist
exports.removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params

    const wishlist = await Wishlist.findOne({
      user: req.user.id,
    })

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: 'Wishlist not found',
      })
    }

    wishlist.products = wishlist.products.filter(
      (id) => id.toString() !== productId
    )

    await wishlist.save()

    res.status(200).json({
      success: true,
      message: 'Product removed from wishlist',
      wishlist,
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    })
  }
}

// Clear Wishlist
exports.clearWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findOne({
      user: req.user.id,
    })

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: 'Wishlist not found',
      })
    }

    wishlist.products = []

    await wishlist.save()

    res.status(200).json({
      success: true,
      message: 'Wishlist cleared successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    })
  }
}
