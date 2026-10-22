import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { categories, products, searchProducts } from '../data/products'
import { useCart } from '../context/CartContext'
import './Header.css'

export default function Header() {
  const { itemCount } = useCart()
  const navigate = useNavigate()
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const categoriesRef = useRef(null)
  const productsRef = useRef(null)
  const searchRef = useRef(null)
  const results = searchProducts(query).slice(0, 6)

  useEffect(() => {
    const handleClickOutside = (event) => {
      const inCategories = categoriesRef.current?.contains(event.target)
      const inProducts = productsRef.current?.contains(event.target)
      const inSearch = searchRef.current?.contains(event.target)
      if (!inCategories && !inProducts) setOpenMenu(null)
      if (!inSearch) setSearchOpen(false)
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenMenu(null)
        setSearchOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const closeAll = () => {
    setOpenMenu(null)
    setMobileOpen(false)
    setSearchOpen(false)
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const first = results[0]
    if (first) {
      navigate(`/product/${first.id}`)
      setQuery('')
      closeAll()
    }
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="brand" onClick={closeAll}>
          <span className="brand-mark" aria-hidden="true">
            S
          </span>
          ShopEase
        </Link>

        <form className="header-search" role="search" onSubmit={handleSearchSubmit} ref={searchRef}>
          <label className="sr-only" htmlFor="site-search">
            Search products
          </label>
          <input
            id="site-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setSearchOpen(true)
            }}
            onFocus={() => setSearchOpen(true)}
            placeholder="Search headphones, dresses, serum…"
            autoComplete="off"
          />
          {searchOpen && query.trim() && (
            <ul className="search-results" role="listbox">
              {results.length ? (
                results.map((product) => (
                  <li key={product.id}>
                    <Link to={`/product/${product.id}`} onClick={() => { setQuery(''); closeAll() }}>
                      <img src={product.image} alt="" />
                      <span>
                        <strong>{product.name}</strong>
                        <em>₹{product.price.toLocaleString('en-IN')}</em>
                      </span>
                    </Link>
                  </li>
                ))
              ) : (
                <li className="search-empty">No matches for “{query.trim()}”</li>
              )}
            </ul>
          )}
        </form>

        <nav className={`header-nav${mobileOpen ? ' is-open' : ''}`} aria-label="Main">
          <div className="nav-item products-dropdown" ref={categoriesRef}>
            <button
              type="button"
              className={`nav-link dropdown-trigger${openMenu === 'categories' ? ' is-open' : ''}`}
              aria-expanded={openMenu === 'categories'}
              aria-haspopup="true"
              onClick={() => setOpenMenu((prev) => (prev === 'categories' ? null : 'categories'))}
            >
              Categories
              <span className="chevron" aria-hidden="true" />
            </button>
            {openMenu === 'categories' && (
              <ul className="dropdown-menu" role="menu">
                {categories.map((category) => (
                  <li key={category.slug} role="none">
                    <Link
                      to={`/category/${category.slug}`}
                      role="menuitem"
                      onClick={closeAll}
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="nav-item products-dropdown" ref={productsRef}>
            <button
              type="button"
              className={`nav-link dropdown-trigger${openMenu === 'products' ? ' is-open' : ''}`}
              aria-expanded={openMenu === 'products'}
              aria-haspopup="true"
              onClick={() => setOpenMenu((prev) => (prev === 'products' ? null : 'products'))}
            >
              Products
              <span className="chevron" aria-hidden="true" />
            </button>
            {openMenu === 'products' && (
              <ul className="dropdown-menu dropdown-menu-products" role="menu">
                {products.map((product) => (
                  <li key={product.id} role="none">
                    <Link
                      to={`/product/${product.id}`}
                      role="menuitem"
                      onClick={closeAll}
                    >
                      <span>{product.name}</span>
                      <span className="dropdown-price">₹{product.price.toLocaleString('en-IN')}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <NavLink to="/about" className="nav-link" onClick={closeAll}>
            About
          </NavLink>

          <NavLink to="/offers" className="nav-link" onClick={closeAll}>
            Offers
          </NavLink>

          <NavLink to="/customer-care" className="nav-link" onClick={closeAll}>
            Care
          </NavLink>
        </nav>

        <div className="header-actions">
          <NavLink to="/cart" className="nav-link cart-link" onClick={closeAll}>
            Cart
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </NavLink>

          <NavLink to="/profile" className="profile-link" aria-label="Profile" onClick={closeAll}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 19.5c1.8-3.2 4.2-4.8 7-4.8s5.2 1.6 7 4.8" strokeLinecap="round" />
            </svg>
          </NavLink>

          <button
            type="button"
            className={`menu-toggle${mobileOpen ? ' is-open' : ''}`}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
