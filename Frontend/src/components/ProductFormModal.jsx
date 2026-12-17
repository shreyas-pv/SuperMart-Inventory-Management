import { useState } from 'react'
import { FiX } from 'react-icons/fi'

function getInitialValues(product) {
  if (product) {
    return {
      id: String(product.id),
      name: product.name ?? '',
      description: product.description ?? '',
      price: String(product.price ?? ''),
      quantity: String(product.quantity ?? ''),
    }
  }
  return {
    id: '',
    name: '',
    description: '',
    price: '',
    quantity: '',
  }
}

export default function ProductFormModal({
  product,
  existingIds = [],
  isSubmitting,
  onClose,
  onSubmit,
}) {
  const isEditMode = Boolean(product)
  const [formData, setFormData] = useState(() => getInitialValues(product))
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    const parsedId = Number(formData.id)
    const parsedPrice = Number(formData.price)
    const parsedQuantity = Number(formData.quantity)

    if (!isEditMode) {
      if (!formData.id.trim()) {
        nextErrors.id = 'Product ID is required.'
      } else if (!Number.isInteger(parsedId) || parsedId <= 0) {
        nextErrors.id = 'Product ID must be a positive whole number.'
      } else if (existingIds.includes(parsedId)) {
        nextErrors.id = `Product ID ${parsedId} already exists.`
      }
    }

    if (!formData.name.trim()) {
      nextErrors.name = 'Product name is required.'
    }

    if (!formData.description.trim()) {
      nextErrors.description = 'Description is required.'
    }

    if (formData.price === '' || Number.isNaN(parsedPrice) || parsedPrice < 0) {
      nextErrors.price = 'Price must be 0 or greater.'
    }

    if (
      formData.quantity === '' ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 0
    ) {
      nextErrors.quantity = 'Quantity must be a whole number (0 or greater).'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) {
      return
    }

    onSubmit({
      id: Number(formData.id),
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    })
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="product-modal-title" className="modal-title">
            {isEditMode ? `Edit Product #${product.id}` : 'Add New Product'}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close modal"
          >
            <FiX />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="product-id" className="form-label">
                Product ID
              </label>
              <input
                id="product-id"
                name="id"
                type="number"
                min="1"
                step="1"
                className="form-input"
                value={formData.id}
                onChange={handleChange}
                disabled={isEditMode || isSubmitting}
                placeholder="e.g. 5"
              />
              {errors.id ? <span className="form-error">{errors.id}</span> : null}
            </div>

            <div className="form-group">
              <label htmlFor="product-name" className="form-label">
                Name
              </label>
              <input
                id="product-name"
                name="name"
                type="text"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="e.g. Wireless Mouse"
              />
              {errors.name ? <span className="form-error">{errors.name}</span> : null}
            </div>

            <div className="form-group">
              <label htmlFor="product-description" className="form-label">
                Description
              </label>
              <textarea
                id="product-description"
                name="description"
                rows="3"
                className="form-input"
                value={formData.description}
                onChange={handleChange}
                disabled={isSubmitting}
                placeholder="Brief product description"
              />
              {errors.description ? (
                <span className="form-error">{errors.description}</span>
              ) : null}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="product-price" className="form-label">
                  Price ($)
                </label>
                <input
                  id="product-price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  className="form-input"
                  value={formData.price}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  placeholder="0.00"
                />
                {errors.price ? <span className="form-error">{errors.price}</span> : null}
              </div>

              <div className="form-group">
                <label htmlFor="product-quantity" className="form-label">
                  Quantity
                </label>
                <input
                  id="product-quantity"
                  name="quantity"
                  type="number"
                  min="0"
                  step="1"
                  className="form-input"
                  value={formData.quantity}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  placeholder="0"
                />
                {errors.quantity ? (
                  <span className="form-error">{errors.quantity}</span>
                ) : null}
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting
                ? 'Saving...'
                : isEditMode
                  ? 'Save Changes'
                  : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
