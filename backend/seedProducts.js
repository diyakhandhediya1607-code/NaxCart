
const mongoose = require('mongoose')
require('dotenv').config()

const Product = require('./models/Product')

const products = [
  {
    title: 'Wireless Bluetooth Earbuds',
    description: 'Premium wireless earbuds with clear sound and long battery life.',
    price: 1999,
    category: 'electronics',
    brand: 'SoundPro',
    thumbnail: 'https://static.vecteezy.com/system/resources/thumbnails/085/936/055/small/beige-wireless-earbuds-inside-charging-case-on-wooden-table-closeup-photo.jpg',
    stock: 25,
    discountPercentage: 10,
    rating: 4.5
  },
  {
    title: 'Wireless Headphones',
    description: 'Comfortable over-ear headphones with immersive audio.',
    price: 2999,
    category: 'electronics',
    brand: 'AudioMax',
    thumbnail: 'https://static.vecteezy.com/system/resources/previews/072/709/570/non_2x/modern-wireless-headphones-in-neutral-beige-and-white-on-a-clean-white-background-photo.jpg',
    stock: 20,
    discountPercentage: 10,
    rating: 4.6
  },
  {
    title: 'Smart Watch',
    description: 'Modern smartwatch with fitness and notification features.',
    price: 3499,
    category: 'electronics',
    brand: 'TechFit',
   thumbnail: 'https://i.etsystatic.com/20632314/r/il/845ee3/7115629249/il_794xN.7115629249_cdhf.jpg',
    stock: 18,
    discountPercentage: 5,
    rating: 4.4
  },
  {
    title: 'Portable Power Bank',
    description: 'Compact power bank for charging your devices on the go.',
    price: 1499,
    category: 'electronics',
    brand: 'PowerMax',
    thumbnail: 'https://maskice.hr/upload/products/magsafe_powerbank1.png',
    stock: 30,
    discountPercentage: 8,
    rating: 4.3
  },
  {
    title: 'Men Casual T-Shirt',
    description: 'Comfortable cotton casual t-shirt for everyday wear.',
    price: 699,
    category: 'fashion',
    brand: 'UrbanWear',
    thumbnail: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
    stock: 40,
    discountPercentage: 10,
    rating: 4.2
  },
  {
    title: 'Women Summer Dress',
    description: 'Elegant summer dress with a comfortable modern fit.',
    price: 1499,
    category: 'fashion',
    brand: 'StyleHub',
    thumbnail: 'https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=600',
    stock: 22,
    discountPercentage: 12,
    rating: 4.6
  },
  {
    title: 'Classic Blue Jeans',
    description: 'Stylish denim jeans suitable for everyday outfits.',
    price: 1799,
    category: 'fashion',
    brand: 'DenimCo',
    thumbnail: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600',
    stock: 28,
    discountPercentage: 10,
    rating: 4.4
  },
  {
    title: 'Casual Sneakers',
    description: 'Lightweight sneakers designed for everyday comfort.',
    price: 2299,
    category: 'fashion',
    brand: 'StepUp',
    thumbnail: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    stock: 24,
    discountPercentage: 15,
    rating: 4.5
  },
  {
    title: 'Winter Hoodie',
    description: 'Soft and warm hoodie for a comfortable casual look.',
    price: 1299,
    category: 'fashion',
    brand: 'UrbanWear',
    thumbnail: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600',
    stock: 20,
    discountPercentage: 10,
    rating: 4.3
  },
  {
    title: 'Classic Wrist Watch',
    description: 'Elegant wrist watch with a timeless design.',
    price: 2499,
    category: 'accessories',
    brand: 'TimeCraft',
    thumbnail: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600',
    stock: 15,
    discountPercentage: 10,
    rating: 4.5
  },
  {
    title: 'Women Handbag',
    description: 'Stylish handbag with a spacious everyday design.',
    price: 1899,
    category: 'accessories',
    brand: 'Elegance',
    thumbnail: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600',
    stock: 18,
    discountPercentage: 12,
    rating: 4.4
  },
  {
    title: 'Sunglasses',
    description: 'Modern sunglasses with a stylish everyday look.',
    price: 999,
    category: 'accessories',
    brand: 'SunStyle',
    thumbnail: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
    stock: 30,
    discountPercentage: 5,
    rating: 4.2
  },
  {
    title: 'Leather Wallet',
    description: 'Compact wallet with a clean and practical design.',
    price: 799,
    category: 'accessories',
    brand: 'LeatherCraft',
    thumbnail: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600',
    stock: 25,
    discountPercentage: 8,
    rating: 4.3
  },
  {
    title: 'Fashion Jewellery Set',
    description: 'Beautiful jewellery set for special occasions.',
    price: 1199,
    category: 'accessories',
    brand: 'Glamour',
    thumbnail: 'https://simpleanddainty.com/cdn/shop/files/8_452ce35b-a330-4d01-ae8b-b87efeb48bf5_1400x.jpg?v=1733440582',
    stock: 16,
    discountPercentage: 10,
    rating: 4.5
  },
  {
    title: 'Modern Table Lamp',
    description: 'Minimal table lamp for your bedroom or living room.',
    price: 1599,
    category: 'lifestyle',
    brand: 'HomeGlow',
    thumbnail: 'https://i.pinimg.com/736x/0e/8c/c1/0e8cc1ffd316a1c2ac6b886c5c01ef06.jpg',
    stock: 20,
    discountPercentage: 10,
    rating: 4.4
  },
  {
    title: 'Decorative Flower Vase',
    description: 'Elegant decorative vase for modern home interiors.',
    price: 899,
    category: 'lifestyle',
    brand: 'DecorNest',
    thumbnail: 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600',
    stock: 22,
    discountPercentage: 5,
    rating: 4.3
  },
  {
    title: 'Decorative Cushion',
    description: 'Soft decorative cushion for sofas and beds.',
    price: 599,
    category: 'lifestyle',
    brand: 'CozyHome',
    thumbnail: 'https://m.media-amazon.com/images/I/71IBCn6+tNL._AC_UF894,1000_QL80_.jpg',
    stock: 35,
    discountPercentage: 8,
    rating: 4.2
  },
  {
    title: 'Reusable Water Bottle',
    description: 'Reusable bottle for daily use, travel and fitness.',
    price: 499,
    category: 'lifestyle',
    brand: 'EcoLife',
    thumbnail: 'https://m.media-amazon.com/images/I/71-Cq-90zHL._AC_UF1000,1000_QL80_.jpg',
    stock: 40,
    discountPercentage: 5,
    rating: 4.4
  },
  {
    title: 'Storage Organizer',
    description: 'Practical organizer to keep your home essentials tidy.',
    price: 799,
    category: 'lifestyle',
    brand: 'OrganizeIt',
    thumbnail: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600',
    stock: 25,
    discountPercentage: 10,
    rating: 4.1
  },
  {
    title: 'Wall Decor Frame',
    description: 'Modern wall art frame to enhance your home interiors.',
    price: 1099,
    category: 'lifestyle',
    brand: 'DecorNest',
    thumbnail: 'https://theprintemporium.com/cdn/shop/products/TPE1278-Cactus-Shadow-Photo-Contemporary-White-No-Mat-by-The-Print-Emporium_Interior171_800x.jpg?v=1679954649',
    stock: 18,
    discountPercentage: 8,
    rating: 4.3
  }
]

const replacementImages = {
  'Men Casual T-Shirt':
    'https://i5.walmartimages.com/asr/976307be-f7fa-49b3-aa60-66c8e8d89f70.df6c43c5a75d9e29bb055952c24659a8.jpeg?odnBg=FFFFFF&odnHeight=768&odnWidth=768',

  'Women Summer Dress':
    'https://us.boden.com/cdn/shop/files/26wsum_d1671_wht_w01_69d15e28-562d-4c63-9c01-11d4a6d7ff82.jpg?v=1778590981',

  'Classic Blue Jeans':
    'https://www.ayr.com/cdn/shop/files/Normie-Cowboss_Flatlay.jpg?v=1716244204&width=1440',

  'Casual Sneakers':
    'https://images.pexels.com/photos/13536939/pexels-photo-13536939.jpeg',

  'Winter Hoodie':
    'https://luxemeadow.co.uk/assets/black-hoodie-D8pfBsf6.jpg',

  'Classic Wrist Watch':
     'https://danishdesign.com/cdn/shop/files/1269-IV65Q1269.png?v=1705365480&width=1520',
  'Women Handbag':
    'https://cdn.mos.cms.futurecdn.net/whowhatwear/posts/305707/kate-middleton-mini-bag-305707-1677108355045-main.jpg',
  'Sunglasses':
    'https://weari.com/cdn/shop/files/LON07738.jpg?v=1771503762&width=1090',

  'Leather Wallet':
    'https://cafeleather.com/cdn/shop/products/ultra-slim-wallet-front-black.webp?v=1682451249&width=1100',

  'Decorative Flower Vase':
    'https://wabihome.com/cdn/shop/files/Jarron-Sand-1.jpg?v=1729607660',

  'Storage Organizer':
    'https://theyamazakihome.com/cdn/shop/files/offy39yqzvsw77obsnds.jpg?v=1755795649'
}

products.forEach((product) => {
  if (replacementImages[product.title]) {
    product.thumbnail = replacementImages[product.title]
  }
})


const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    let updatedCount = 0
    let addedCount = 0

    for (const product of products) {
      const existingProduct = await Product.findOne({
        title: product.title
      })

      if (existingProduct) {
        await Product.updateOne(
          { _id: existingProduct._id },
          {
            $set: {
              thumbnail: product.thumbnail
            }
          }
        )
        updatedCount++
      } else {
        await Product.create(product)
        addedCount++
      }
    }

    console.log(`${updatedCount} product images updated successfully.`)
    console.log(`${addedCount} new products added successfully.`)
  } catch (error) {
    console.log('Error:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

seedProducts()
