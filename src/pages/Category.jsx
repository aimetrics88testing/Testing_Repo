import { Link, useParams } from 'react-router-dom'
import { getCategoryBySlug, getProductsByCategory } from '../data/products'
import ProductGrid from '../components/ProductGrid'
import './Category.css'

export default function Category() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)
  const products = getProductsByCategory(slug)

  if (!category) {
    return (
      <div className="page-block">
        <h1>Category not found</h1>
        <p>That category does not exist.</p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    )
  }

  return (
    <div className="category-page">
      <section className="category-hero">
        <img src={category.image} alt="" />
        <div className="category-hero-copy">
          <p className="eyebrow">
            <Link to="/">Home</Link> / Shop
          </p>
          <h1>{category.name}</h1>
          <p>
            {category.blurb} · {products.length} products
          </p>
        </div>
      </section>
      <div className="page-block category-grid-wrap">
        <ProductGrid products={products} />
      </div>
    </div>
  )
}
