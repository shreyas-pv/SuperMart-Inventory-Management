import { FiAlertTriangle, FiBox, FiLayers } from 'react-icons/fi'
import SummaryCard from '../components/SummaryCard'
import { formatPrice, isLowStock, LOW_STOCK_THRESHOLD } from '../utils/productHelpers'

export default function Dashboard({
  products,
  loading,
  error,
  onRetry,
  onNavigateToProducts,
}) {
  const totalProducts = products.length
  const totalStockQuantity = products.reduce(
    (sum, item) => sum + Number(item.quantity || 0),
    0
  )
  const lowStockProducts = products.filter((item) => isLowStock(item.quantity))

  return (
    <div className="page-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Overview of SuperMart inventory</p>
        </div>
        <button type="button" className="btn btn-soft-blue" onClick={onNavigateToProducts}>
          Manage Products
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

      <div className="summary-grid">
        <SummaryCard
          label="Total Products"
          value={loading ? '...' : totalProducts}
          hint="Distinct items in catalog"
          icon={FiBox}
        />
        <SummaryCard
          label="Total Stock Quantity"
          value={loading ? '...' : totalStockQuantity}
          hint="Combined units in stock"
          icon={FiLayers}
        />
        <SummaryCard
          label="Low Stock Products"
          value={loading ? '...' : lowStockProducts.length}
          hint={`Quantity ≤ ${LOW_STOCK_THRESHOLD}`}
          icon={FiAlertTriangle}
          tone="warning"
        />
      </div>

      {loading ? (
        <div className="panel">
          <div className="state-box">Loading inventory data...</div>
        </div>
      ) : (
        <div className="dashboard-sections">
          <section className="panel" aria-labelledby="dashboard-products-heading">
            <div className="panel-header">
              <h2 id="dashboard-products-heading" className="panel-title">
                Products List
              </h2>
              <span className="panel-badge">{products.length} items</span>
            </div>

            {products.length === 0 ? (
              <div className="state-box">No products found in inventory.</div>
            ) : (
              <ul className="simple-list">
                {products.map((product) => (
                  <li key={product.id} className="simple-list-item">
                    <div className="simple-list-main">
                      <div className="simple-list-name">
                        #{product.id} — {product.name}
                      </div>
                      <div className="simple-list-desc">{product.description}</div>
                    </div>
                    <div className="simple-list-meta">
                      <div className="simple-list-price">{formatPrice(product.price)}</div>
                      <span
                        className={`stock-badge ${
                          Number(product.quantity) === 0
                            ? 'out'
                            : isLowStock(product.quantity)
                              ? 'low'
                              : ''
                        }`}
                      >
                        Qty: {product.quantity}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="panel" aria-labelledby="dashboard-low-stock-heading">
            <div className="panel-header">
              <h2 id="dashboard-low-stock-heading" className="panel-title">
                Low Stock Products
              </h2>
              <span className="panel-badge warning">{lowStockProducts.length} alerts</span>
            </div>

            {lowStockProducts.length === 0 ? (
              <div className="state-box">All products have sufficient stock.</div>
            ) : (
              <ul className="simple-list">
                {lowStockProducts.map((product) => (
                  <li key={product.id} className="simple-list-item">
                    <div className="simple-list-main">
                      <div className="simple-list-name">{product.name}</div>
                      <div className="simple-list-desc">Product ID: #{product.id}</div>
                    </div>
                    <div className="simple-list-meta">
                      <span
                        className={`stock-badge ${
                          Number(product.quantity) === 0 ? 'out' : 'low'
                        }`}
                      >
                        {Number(product.quantity) === 0
                          ? 'Out of stock'
                          : `${product.quantity} left`}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  )
}
