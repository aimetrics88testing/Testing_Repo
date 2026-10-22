import { Link } from 'react-router-dom'
import { useState } from 'react'
import { getCategoryBySlug } from '../data/products'
import { useCart } from '../context/CartContext'
import './Cart.css'

const FREE_SHIPPING_THRESHOLD = 1999
const SHIPPING_FEE = 79

export default function Cart() {
  const { items, itemCount, subtotal, updateQuantity, removeFromCart, clearCart } = useCart()
  const [checkoutNote, setCheckoutNote] = useState('')

  if (!items.length) {
    return (
      <div className="cart-empty-page">
        <div className="cart-empty-panel">
          <div className="content-block">
            <p className="cart-kicker">Cart</p>
            <h1>Your bag is empty</h1>
            <p>Start with featured picks, or jump into a category and add a few things.</p>
          </div>
          <div className="cart-empty-actions">
            <Link to="/" className="btn btn-primary">
              Shop featured
            </Link>
            <Link to="/offers" className="btn btn-ghost">
              View offers
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE
  const total = subtotal + shipping
  const amountToFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)

  const handleCheckout = () => {
    setCheckoutNote('Order noted for this demo — totals above are in Indian Rupees.')
  }

  return (
    <div className="page-block cart-page">
      <div className="cart-header">
        <div className="content">
          <p className="cart-kicker">Cart</p>
          <h1>Your shopping bag</h1>
          <p className="cart-count">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} · ₹{subtotal.toLocaleString('en-IN')}
          </p>
        </div>
        <button type="button" className="btn btn-ghost" onClick={clearCart}>
          Clear bag
        </button>
      </div>

      <div className="cart-layout">
        <ul className="cart-list">
          {items.map((item) => {
            const category = getCategoryBySlug(item.category)
            return (
              <li key={item.id} className="cart-item">
                <Link to={`/product/${item.id}`} className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  {category && <p className="cart-item-category">{category.name}</p>}
                  <h3>
                    <Link to={`/product/${item.id}`}>{item.name}</Link>
                  </h3>
                  <p className="cart-unit-price">₹{item.price.toLocaleString('en-IN')} each</p>
                  <div className="qty-controls">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-side">
                  <p className="line-total">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            )
          })}
        </ul>

        <aside className="cart-summary">
          <h2>Order summary</h2>

          {amountToFreeShip > 0 ? (
            <p className="cart-shipping-hint">
              Add ₹{amountToFreeShip.toLocaleString('en-IN')} more for free shipping.
            </p>
          ) : (
            <p className="cart-shipping-hint is-free">You unlocked free shipping.</p>
          )}

          <div className="summary-row">
            <span>Subtotal</span>
            <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <strong>{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString('en-IN')}`}</strong>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <strong>₹{total.toLocaleString('en-IN')}</strong>
          </div>

          <p className="summary-note">Taxes shown at final confirmation. Prices in Indian Rupees.</p>

          <button type="button" className="btn btn-primary btn-block" onClick={handleCheckout}>
            Place order
          </button>
          {checkoutNote && <p className="cart-checkout-note">{checkoutNote}</p>}
          <Link to="/" className="continue-link">
            Continue shopping
          </Link>
          <Link to="/offers" className="continue-link continue-link-secondary">
            Browse offers
          </Link>
        </aside>
      </div>
    </div>
  )
}
