import { useCallback, useEffect, useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import ToastContainer from './components/ToastContainer'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
} from './services/productService'

export default function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [toasts, setToasts] = useState([])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const showToast = useCallback(
    (type, message) => {
      const id = Date.now() + Math.random()
      setToasts((prev) => [...prev, { id, type, message }])
      setTimeout(() => {
        dismissToast(id)
      }, 4000)
    },
    [dismissToast]
  )

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getAllProducts()
      setProducts(data)
    } catch (err) {
      const message = err.message || 'Could not load products from server.'
      setError(message)
      showToast('error', message)
    } finally {
      setLoading(false)
    }
  }, [showToast])

  useEffect(() => {
    let isMounted = true

    getAllProducts()
      .then((data) => {
        if (isMounted) {
          setProducts(data)
          setError('')
        }
      })
      .catch((err) => {
        if (isMounted) {
          const message = err.message || 'Could not load products from server.'
          setError(message)
          showToast('error', message)
        }
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false)
        }
      })

    return () => {
      isMounted = false
    }
  }, [showToast])

  const handleCreateProduct = async (productData) => {
    try {
      await createProduct(productData)
      await fetchProducts()
      showToast('success', `Product "${productData.name}" added successfully.`)
    } catch (err) {
      const message = err.message || 'Failed to add product.'
      showToast('error', message)
      throw err
    }
  }

  const handleUpdateProduct = async (id, productData) => {
    try {
      await updateProduct(id, productData)
      await fetchProducts()
      showToast('success', `Product "${productData.name}" updated successfully.`)
    } catch (err) {
      const message = err.message || 'Failed to update product.'
      showToast('error', message)
      throw err
    }
  }

  const handleDeleteProduct = async (product) => {
    try {
      await deleteProduct(product.id)
      await fetchProducts()
      showToast('success', `Product "${product.name}" deleted successfully.`)
    } catch (err) {
      const message = err.message || 'Failed to delete product.'
      showToast('error', message)
      throw err
    }
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen((prev) => !prev)}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="main-content">
        {activePage === 'dashboard' ? (
          <Dashboard
            products={products}
            loading={loading}
            error={error}
            onRetry={fetchProducts}
            onNavigateToProducts={() => setActivePage('products')}
          />
        ) : (
          <Products
            products={products}
            loading={loading}
            error={error}
            onRetry={fetchProducts}
            onCreateProduct={handleCreateProduct}
            onUpdateProduct={handleUpdateProduct}
            onDeleteProduct={handleDeleteProduct}
          />
        )}
      </main>

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  )
}
