import { useMemo, useState } from 'react'
import { FiEdit2, FiPlus, FiSearch, FiTrash2 } from 'react-icons/fi'
import ConfirmDialog from '../components/ConfirmDialog'
import Pagination from '../components/Pagination'
import ProductFormModal from '../components/ProductFormModal'
import { formatPrice, isLowStock } from '../utils/productHelpers'

const PAGE_SIZE = 5

export default function Products({
  products,
  loading,
  error,
  onRetry,
  onCreateProduct,
  onUpdateProduct,
  onDeleteProduct,
}) {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  const [deletingProduct, setDeletingProduct] = useState(null)
  const [isDeleting, setIsDeleting] = useState(false)

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) {
      return products
    }
    return products.filter(
      (item) =>
        item.name.toLowerCase().includes(query) || String(item.id).includes(query)
    )
  }, [products, searchTerm])

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)

  const paginatedProducts = useMemo(() => {
    const startIndex = (safePage - 1) * PAGE_SIZE
    return filteredProducts.slice(startIndex, startIndex + PAGE_SIZE)
  }, [filteredProducts, safePage])

  const existingIds = useMemo(() => products.map((item) => item.id), [products])

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
    setCurrentPage(1)
  }

  const openAddModal = () => {
    setEditingProduct(null)
    setIsFormOpen(true)
  }

  const openEditModal = (product) => {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  const closeFormModal = () => {
    if (!isSaving) {
      setIsFormOpen(false)
      setEditingProduct(null)
    }
  }

  const handleFormSubmit = async (formValues) => {
    setIsSaving(true)
    try {
      if (editingProduct) {
        await onUpdateProduct(editingProduct.id, formValues)
      } else {
        await onCreateProduct(formValues)
      }
      setIsFormOpen(false)
      setEditingProduct(null)
    } catch {
      // Errors are surfaced via toast notifications in App
    } finally {
      setIsSaving(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deletingProduct) {
      return
    }
    setIsDeleting(true)
    try {
      await onDeleteProduct(deletingProduct)
      setDeletingProduct(null)
    } catch {
      // Errors are surfaced via toast notifications in App
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-subtitle">Add, edit, search, and manage inventory items</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={openAddModal}>
          <FiPlus />
          <span>Add Product</span>
        </button>
      </div>

      {error ? (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onRetry}>
            Retry
          </button>
        </div>
      ) : null}

      <div className="panel">
        <div className="table-toolbar">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="Search by product name or ID..."
              value={searchTerm}
              onChange={handleSearchChange}
              aria-label="Search products by name or ID"
            />
          </div>
          <div className="toolbar-info">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
          </div>
        </div>

        {loading ? (
          <div className="state-box">Loading products...</div>
        ) : paginatedProducts.length === 0 ? (
          <div className="state-box">
            {searchTerm.trim()
              ? `No products matching "${searchTerm.trim()}".`
              : 'No products found. Click "Add Product" to create one.'}
          </div>
        ) : (
          <>
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProducts.map((product) => (
                    <tr key={product.id}>
                      <td className="cell-id">#{product.id}</td>
                      <td className="cell-name">{product.name}</td>
                      <td className="cell-desc">{product.description}</td>
                      <td>{formatPrice(product.price)}</td>
                      <td>
                        <span
                          className={`stock-badge ${
                            Number(product.quantity) === 0
                              ? 'out'
                              : isLowStock(product.quantity)
                                ? 'low'
                                : ''
                          }`}
                        >
                          {product.quantity}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            type="button"
                            className="btn btn-soft-blue btn-sm"
                            onClick={() => openEditModal(product)}
                            aria-label={`Edit ${product.name}`}
                          >
                            <FiEdit2 />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => setDeletingProduct(product)}
                            aria-label={`Delete ${product.name}`}
                          >
                            <FiTrash2 />
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={filteredProducts.length}
              pageSize={PAGE_SIZE}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      {isFormOpen ? (
        <ProductFormModal
          key={editingProduct ? editingProduct.id : 'new'}
          product={editingProduct}
          existingIds={existingIds}
          isSubmitting={isSaving}
          onClose={closeFormModal}
          onSubmit={handleFormSubmit}
        />
      ) : null}

      <ConfirmDialog
        isOpen={Boolean(deletingProduct)}
        title="Delete Product"
        message={
          deletingProduct
            ? `Are you sure you want to delete "${deletingProduct.name}" (ID #${deletingProduct.id})? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        isProcessing={isDeleting}
        onCancel={() => {
          if (!isDeleting) {
            setDeletingProduct(null)
          }
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}
