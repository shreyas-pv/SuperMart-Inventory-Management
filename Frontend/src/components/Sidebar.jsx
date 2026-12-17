import { FiBox, FiHome, FiMenu, FiPackage, FiX } from 'react-icons/fi'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: FiHome },
  { id: 'products', label: 'Products', icon: FiPackage },
]

export default function Sidebar({ activePage, onNavigate, isOpen, onToggle, onClose }) {
  const handleNavClick = (pageId) => {
    onNavigate(pageId)
    onClose()
  }

  return (
    <>
      <header className="mobile-header">
        <div className="mobile-brand">
          <FiBox />
          <span>SuperMart</span>
        </div>
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onToggle}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isOpen ? <FiX /> : <FiMenu />}
          <span>Menu</span>
        </button>
      </header>

      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">
            <FiBox />
          </div>
          <div>
            <div className="sidebar-brand-title">SuperMart</div>
            <div className="sidebar-brand-subtitle">Inventory System</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activePage === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="nav-icon" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="sidebar-footer">Smart Inventory Management</div>
      </aside>
    </>
  )
}
