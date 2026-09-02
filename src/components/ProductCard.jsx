import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getCategoryBySlug } from '../data/products'
import { useCart } from '../context/CartContext'
import './ProductCard.css'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)
  const category = getCategoryBySlug(product.category)

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-wrap">
        {product.compareAt && <span className="product-sale">Sale</span>}
        <img src={product.image} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-body">
        {category && <p className="product-category">{category.name}</p>}
        <h3>
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="star-row">
          <strong>{product.rating.toFixed(1)}</strong>
          <span>({product.reviews})</span>
        </p>
        <p className="price-stack">
          <span className="price-now">₹{product.price.toLocaleString('en-IN')}</span>
          {product.compareAt && (
            <span className="price-was">₹{product.compareAt.toLocaleString('en-IN')}</span>
          )}
        </p>
        <button type="button" className="btn btn-primary" onClick={handleAdd}>
          {added ? 'Added' : 'Add to bag'}
        </button>
      </div>
    </article>
  )
}
