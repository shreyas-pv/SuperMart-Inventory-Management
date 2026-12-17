import axios from 'axios'

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
})

function extractErrorMessage(error, fallbackMessage) {
  if (error.response) {
    const detail = error.response.data?.detail
    if (typeof detail === 'string') {
      return detail
    }
    if (Array.isArray(detail) && detail.length > 0) {
      return detail.map((item) => item.msg).join(', ')
    }
    if (typeof error.response.data === 'string' && error.response.data.trim()) {
      return error.response.data
    }
  }
  return error.message || fallbackMessage
}

/**
 * Fetch all products sorted by ID ascending for consistent table ordering.
 */
export async function getAllProducts() {
  try {
    const response = await apiClient.get('/products')
    const data = Array.isArray(response.data) ? response.data : []
    return [...data].sort((a, b) => a.id - b.id)
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to fetch products.'), {
      cause: error,
    })
  }
}

/**
 * Fetch a single product by ID.
 */
export async function getProductById(id) {
  try {
    const response = await apiClient.get(`/product/${id}`)
    if (typeof response.data === 'string') {
      throw new Error(response.data)
    }
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, `Failed to fetch product #${id}.`), {
      cause: error,
    })
  }
}

/**
 * Create a new product. Backend expects { id, name, description, price, quantity }.
 */
export async function createProduct(productData) {
  try {
    const payload = {
      id: Number(productData.id),
      name: String(productData.name).trim(),
      description: String(productData.description).trim(),
      price: Number(productData.price),
      quantity: Number(productData.quantity),
    }
    const response = await apiClient.post('/product', payload)
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to add product.'), {
      cause: error,
    })
  }
}

/**
 * Update an existing product via PUT /product?id={id}.
 */
export async function updateProduct(id, productData) {
  try {
    const payload = {
      id: Number(id),
      name: String(productData.name).trim(),
      description: String(productData.description).trim(),
      price: Number(productData.price),
      quantity: Number(productData.quantity),
    }
    const response = await apiClient.put('/product', payload, {
      params: { id: Number(id) },
    })
    if (response.data === 'no product found') {
      throw new Error('Product not found.')
    }
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to update product.'), {
      cause: error,
    })
  }
}

/**
 * Delete a product by ID via DELETE /product/{id}.
 */
export async function deleteProduct(id) {
  try {
    const response = await apiClient.delete(`/product/${id}`)
    if (response.data === 'product not found') {
      throw new Error('Product not found.')
    }
    return response.data
  } catch (error) {
    throw new Error(extractErrorMessage(error, 'Failed to delete product.'), {
      cause: error,
    })
  }
}
