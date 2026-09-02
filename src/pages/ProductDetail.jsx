import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategoryBySlug, getProductById, getProductsByCategory } from '../data/products'
import { useCart } from '../context/CartContext'
import ProductGrid from '../components/ProductGrid'
import './ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const product = getProductById(id)
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)
  const category = product ? getCategoryBySlug(product.category) : null
  const related = product
    ? getProductsByCategory(product.category).filter((item) => item.id !== product.id).slice(0, 3)
    : []

  if (!product) {
    return (
      <div className="page-block">
        <h1>Product not found</h1>
        <p>That product does not exist or may have been removed.</p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    )
  }

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <div className="page-block product-detail-page">
      <p className="eyebrow">
        <Link to="/">Home</Link>
        {' / '}
        {category && (
          <>
            <Link to={`/category/${category.slug}`}>{category.name}</Link>
            {' / '}
          </>
        )}
        {product.name}
      </p>

      <div className="product-detail">
        <div className="product-detail-image">
          {product.compareAt && <span className="product-sale">Sale</span>}
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          {category && <p className="product-detail-category">{category.name}</p>}
          <h1>{product.name}</h1>
          <p className="star-row">
            <strong>{product.rating.toFixed(1)}</strong>
            <span>{product.reviews} reviews</span>
          </p>
          <p className="price-stack product-detail-price">
            <span className="price-now">₹{product.price.toLocaleString('en-IN')}</span>
            {product.compareAt && (
              <span className="price-was">₹{product.compareAt.toLocaleString('en-IN')}</span>
            )}
          </p>
          <p className="product-detail-desc">{product.description}</p>
          <ul className="product-detail-perks">
            <li>Free shipping on orders above ₹1,999</li>
            <li>30-day returns on unused items</li>
            <li>UPI, cards, NetBanking, and COD</li>
          </ul>
          <div className="product-detail-actions">
            <button type="button" className="btn btn-primary" onClick={handleAdd}>
              {added ? 'Added to bag' : 'Add to bag'}
            </button>
            {category && (
              <Link to={`/category/${category.slug}`} className="btn btn-ghost">
                More in {category.name}
              </Link>
            )}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="product-related">
          <div className="section-head">
            <h2>You might also like</h2>
            <p>More from {category?.name}.</p>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  )
}
