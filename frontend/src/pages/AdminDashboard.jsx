import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API_URL from '../services/api'
import './AdminDashboard.css'

function AdminDashboard() {
  const [section, setSection] = useState('dashboard')
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const isAdmin = user?.role === 'admin'

  const emptyProduct = {
    title: '',
    description: '',
    price: '',
    category: '',
    brand: '',
    stock: '',
    discountPercentage: '0',
    rating: '0',
  }

  const emptyCategory = {
    name: '',
    description: '',
    image: '',
    status: true,
  }

  const [productForm, setProductForm] = useState(emptyProduct)
  const [productImage, setProductImage] = useState(null)
  const [editingProduct, setEditingProduct] = useState(null)
  const [categoryForm, setCategoryForm] = useState(emptyCategory)
  const [editingCategory, setEditingCategory] = useState(null)

  const authHeaders = {
    Authorization: `Bearer ${token}`,
  }

  const loadData = async () => {
    setLoading(true)
    setError('')

    try {
      const [productRes, categoryRes, orderRes] = await Promise.all([
        fetch(`${API_URL}/products`),
        fetch(`${API_URL}/categories`),
        fetch(`${API_URL}/orders/all`, { headers: authHeaders }),
      ])

      const productData = await productRes.json()
      const categoryData = await categoryRes.json()
      const orderData = await orderRes.json()

      if (!productRes.ok) throw new Error(productData.message || 'Products could not be loaded')
      if (!categoryRes.ok) throw new Error(categoryData.message || 'Categories could not be loaded')
      if (!orderRes.ok) throw new Error(orderData.message || 'Orders could not be loaded')

      setProducts(productData.products || [])
      setCategories(categoryData.categories || [])
      setOrders(orderData.orders || [])
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (isAdmin && token) loadData()
    else setLoading(false)
  }, [])

  const showMessage = (text) => {
    setMessage(text)
    setError('')
    window.setTimeout(() => setMessage(''), 3000)
  }

  const resetProductForm = () => {
    setProductForm(emptyProduct)
    setProductImage(null)
    setEditingProduct(null)
  }

  const saveProduct = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const formData = new FormData()

      Object.entries(productForm).forEach(([key, value]) => {
        formData.append(key, value)
      })

      if (productImage) formData.append('thumbnail', productImage)

      const url = editingProduct
        ? `${API_URL}/products/${editingProduct}`
        : `${API_URL}/products`

      const response = await fetch(url, {
        method: editingProduct ? 'PUT' : 'POST',
        headers: authHeaders,
        body: formData,
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Product could not be saved')

      resetProductForm()
      await loadData()
      showMessage(data.message || 'Product saved successfully')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const editProduct = (product) => {
    setProductForm({
      title: product.title || '',
      description: product.description || '',
      price: product.price ?? '',
      category: product.category || '',
      brand: product.brand || '',
      stock: product.stock ?? '',
      discountPercentage: product.discountPercentage ?? 0,
      rating: product.rating ?? 0,
    })
    setProductImage(null)
    setEditingProduct(product._id)
    setSection('products')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return

    try {
      const response = await fetch(`${API_URL}/products/${id}`, {
        method: 'DELETE',
        headers: authHeaders,
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Product could not be deleted')
      await loadData()
      showMessage('Product deleted successfully')
    } catch (err) {
      setError(err.message)
    }
  }

  const saveCategory = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const response = await fetch(
        editingCategory
          ? `${API_URL}/categories/${editingCategory}`
          : `${API_URL}/categories`,
        {
          method: editingCategory ? 'PUT' : 'POST',
          headers: {
            ...authHeaders,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(categoryForm),
        }
      )

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Category could not be saved')

      setCategoryForm(emptyCategory)
      setEditingCategory(null)
      await loadData()
      showMessage(data.message || 'Category saved successfully')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const editCategory = (category) => {
    setCategoryForm({
      name: category.name || '',
      description: category.description || '',
      image: category.image || '',
      status: category.status ?? true,
    })
    setEditingCategory(category._id)
    setSection('categories')
  }

  const deleteCategory = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) return

    try {
      const response = await fetch(`${API_URL}/categories/${id}`, {
        method: 'DELETE',
        headers: authHeaders,
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Category could not be deleted')
      await loadData()
      showMessage('Category deleted successfully')
    } catch (err) {
      setError(err.message)
    }
  }

  const updateOrder = async (id, orderStatus) => {
    try {
      const response = await fetch(`${API_URL}/orders/update-status/${id}`, {
        method: 'PUT',
        headers: {
          ...authHeaders,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ orderStatus }),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Order status could not be updated')
      await loadData()
      showMessage('Order status updated successfully')
    } catch (err) {
      setError(err.message)
    }
  }

  if (!isAdmin || !token) {
    return (
      <div className="admin-access-denied">
        <h2>Admin Access Required</h2>
        <p>Please sign in with your administrator account.</p>
        <Link to="/login">Go to Login</Link>
      </div>
    )
  }

  const money = (value) =>
    `₹${Number(value || 0).toLocaleString('en-IN')}`

  const dateText = (value) =>
    value ? new Date(value).toLocaleDateString('en-IN') : 'N/A'

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <Link to="/" className="admin-brand">naxcart<span>.</span></Link>
        <p className="admin-sidebar-label">ADMIN MENU</p>

        {[
          ['dashboard', '▦', 'Dashboard'],
          ['products', '□', 'Products'],
          ['categories', '◇', 'Categories'],
          ['orders', '▤', 'Orders'],
        ].map(([key, icon, label]) => (
          <button
            key={key}
            className={`admin-nav-link ${section === key ? 'active' : ''}`}
            onClick={() => {
              setSection(key)
              setMessage('')
              setError('')
            }}
          >
            <span>{icon}</span>{label}
          </button>
        ))}

        <div className="admin-sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">
              {(user?.name || 'A').charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || 'Admin'}</strong>
              <small>Administrator</small>
            </div>
          </div>
          <Link to="/" className="admin-back-link">← Back to Store</Link>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p>NAxCART / ADMIN</p>
            <h1>
              {section === 'dashboard' ? 'Dashboard' :
                section === 'products' ? 'Product Management' :
                section === 'categories' ? 'Category Management' : 'Order Management'}
            </h1>
          </div>
          <button className="admin-refresh" onClick={loadData}>↻ Refresh</button>
        </header>

        {message && <div className="admin-alert success">{message}</div>}
        {error && <div className="admin-alert error">{error}</div>}

        {loading ? (
          <div className="admin-loading">Loading dashboard...</div>
        ) : (
          <>
            {section === 'dashboard' && (
              <>
                <div className="admin-welcome">
                  <div>
                    <span>WELCOME BACK</span>
                    <h2>Hello, {user?.name || 'Admin'}!</h2>
                    <p>Here is what's happening with your store today.</p>
                  </div>
                  <div className="admin-welcome-icon">✦</div>
                </div>

                <div className="admin-stats">
                  <div className="admin-stat-card">
                    <span>Total Products</span>
                    <strong>{products.length}</strong>
                    <small>Products in your store</small>
                  </div>
                  <div className="admin-stat-card">
                    <span>Total Categories</span>
                    <strong>{categories.length}</strong>
                    <small>Store categories</small>
                  </div>
                  <div className="admin-stat-card">
                    <span>Total Orders</span>
                    <strong>{orders.length}</strong>
                    <small>Customer orders</small>
                  </div>
                  <div className="admin-stat-card">
                    <span>Processing Orders</span>
                    <strong>{orders.filter(o => o.orderStatus === 'Processing').length}</strong>
                    <small>Need attention</small>
                  </div>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <div><h3>Recent Orders</h3><p>Latest customer orders</p></div>
                    <button onClick={() => setSection('orders')}>View All →</button>
                  </div>
                  {orders.length === 0 ? (
                    <p className="admin-empty">No orders found.</p>
                  ) : (
                    <div className="admin-table-wrap">
                      <table className="admin-table">
                        <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                        <tbody>
                          {orders.slice(0, 5).map(order => (
                            <tr key={order._id}>
                              <td>#{order._id.slice(-7).toUpperCase()}</td>
                              <td>{order.user?.name || 'Customer'}</td>
                              <td>{money(order.totalAmount)}</td>
                              <td><span className={`admin-status ${order.orderStatus?.toLowerCase()}`}>{order.orderStatus}</span></td>
                              <td>{dateText(order.createdAt)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {section === 'products' && (
              <>
                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <div>
                      <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                      <p>Manage your store products</p>
                    </div>
                    {editingProduct && <button onClick={resetProductForm}>Cancel Edit</button>}
                  </div>

                  <form className="admin-form" onSubmit={saveProduct}>
                    <label>Product Title<input required value={productForm.title} onChange={e => setProductForm({...productForm, title: e.target.value})} /></label>
                    <label>Price (₹)<input required type="number" min="0" value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} /></label>
                    <label>Category
                      <input required list="admin-category-list" value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})} />
                      <datalist id="admin-category-list">{categories.map(c => <option key={c._id} value={c.name} />)}</datalist>
                    </label>
                    <label>Brand<input value={productForm.brand} onChange={e => setProductForm({...productForm, brand: e.target.value})} /></label>
                    <label>Stock<input type="number" min="0" value={productForm.stock} onChange={e => setProductForm({...productForm, stock: e.target.value})} /></label>
                    <label>Discount (%)<input type="number" min="0" max="100" value={productForm.discountPercentage} onChange={e => setProductForm({...productForm, discountPercentage: e.target.value})} /></label>
                    <label>Rating<input type="number" min="0" max="5" step="0.1" value={productForm.rating} onChange={e => setProductForm({...productForm, rating: e.target.value})} /></label>
                    <label>Product Image<input type="file" accept="image/*" onChange={e => setProductImage(e.target.files?.[0] || null)} /></label>
                    <label className="admin-full-field">Description<textarea required rows="3" value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} /></label>
                    <div className="admin-full-field">
                      <button className="admin-primary-btn" disabled={saving}>{saving ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}</button>
                    </div>
                  </form>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel-heading"><div><h3>All Products ({products.length})</h3><p>Products currently listed in the store</p></div></div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                      <tbody>
                        {products.map(product => (
                          <tr key={product._id}>
                            <td><div className="admin-product-cell">{product.thumbnail && <img src={`http://localhost:5000${product.thumbnail}`} alt="" />}<span>{product.title}</span></div></td>
                            <td>{product.category}</td>
                            <td>{money(product.price)}</td>
                            <td>{product.stock}</td>
                            <td><div className="admin-actions"><button onClick={() => editProduct(product)}>Edit</button><button className="danger" onClick={() => deleteProduct(product._id)}>Delete</button></div></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {products.length === 0 && <p className="admin-empty">No products found.</p>}
                  </div>
                </div>
              </>
            )}

            {section === 'categories' && (
              <>
                <div className="admin-panel">
                  <div className="admin-panel-heading">
                    <div><h3>{editingCategory ? 'Edit Category' : 'Add New Category'}</h3><p>Manage product categories</p></div>
                    {editingCategory && <button onClick={() => {setCategoryForm(emptyCategory); setEditingCategory(null)}}>Cancel Edit</button>}
                  </div>
                  <form className="admin-form" onSubmit={saveCategory}>
                    <label>Category Name<input required value={categoryForm.name} onChange={e => setCategoryForm({...categoryForm, name: e.target.value})} /></label>
                    <label>Image URL<input value={categoryForm.image} onChange={e => setCategoryForm({...categoryForm, image: e.target.value})} /></label>
                    <label className="admin-full-field">Description<textarea rows="3" value={categoryForm.description} onChange={e => setCategoryForm({...categoryForm, description: e.target.value})} /></label>
                    <label className="admin-checkbox"><input type="checkbox" checked={categoryForm.status} onChange={e => setCategoryForm({...categoryForm, status: e.target.checked})} /> Active category</label>
                    <div className="admin-full-field"><button className="admin-primary-btn" disabled={saving}>{saving ? 'Saving...' : editingCategory ? 'Update Category' : 'Add Category'}</button></div>
                  </form>
                </div>

                <div className="admin-panel">
                  <div className="admin-panel-heading"><div><h3>All Categories ({categories.length})</h3><p>Manage your store categories</p></div></div>
                  <div className="admin-table-wrap">
                    <table className="admin-table">
                      <thead><tr><th>Name</th><th>Description</th><th>Status</th><th>Actions</th></tr></thead>
                      <tbody>
                        {categories.map(category => (
                          <tr key={category._id}>
                            <td>{category.name}</td>
                            <td>{category.description || '—'}</td>
                            <td><span className={`admin-status ${category.status ? 'delivered' : 'cancelled'}`}>{category.status ? 'Active' : 'Inactive'}</span></td>
                            <td><div className="admin-actions"><button onClick={() => editCategory(category)}>Edit</button><button className="danger" onClick={() => deleteCategory(category._id)}>Delete</button></div></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {categories.length === 0 && <p className="admin-empty">No categories found.</p>}
                  </div>
                </div>
              </>
            )}

            {section === 'orders' && (
              <div className="admin-panel">
                <div className="admin-panel-heading"><div><h3>All Orders ({orders.length})</h3><p>Review orders and update delivery status</p></div></div>
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Order Status</th><th>Date</th></tr></thead>
                    <tbody>
                      {orders.map(order => (
                        <tr key={order._id}>
                          <td>#{order._id.slice(-7).toUpperCase()}</td>
                          <td>{order.user?.name || 'Customer'}<small className="admin-subtext">{order.user?.email || ''}</small></td>
                          <td>{order.items?.length || 0} item(s)</td>
                          <td>{money(order.totalAmount)}</td>
                          <td>{order.paymentMethod || 'COD'}<small className="admin-subtext">{order.paymentStatus || 'Pending'}</small></td>
                          <td>
                            <select className="admin-status-select" value={order.orderStatus} onChange={e => updateOrder(order._id, e.target.value)}>
                              {['Processing', 'Shipped', 'Delivered', 'Cancelled'].map(status => <option key={status}>{status}</option>)}
                            </select>
                          </td>
                          <td>{dateText(order.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {orders.length === 0 && <p className="admin-empty">No orders found.</p>}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}

export default AdminDashboard
