import { Link } from 'react-router-dom'
import { categories, getFeaturedProducts } from '../data/products'
import ProductGrid from '../components/ProductGrid'
import './Home.css'

const categoryVisuals = {
  electronics: {
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop',
    blurb: 'Gadgets & gear',
  },
  'women-dresses': {
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop',
    blurb: 'Fresh silhouettes',
  },
  'men-dresses': {
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&h=600&fit=crop',
    blurb: 'Sharp everyday wear',
  },
  'daily-essentials': {
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop',
    blurb: 'Home staples',
  },
  'beauty-products': {
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=800&h=600&fit=crop',
    blurb: 'Glow & care',
  },
  medicines: {
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=600&fit=crop',
    blurb: 'Everyday wellness',
  },
}

export default function Home() {
  const featured = getFeaturedProducts()

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <p className="hero-brand">ShopEase</p>
          <h1>Calm shopping for busy Indian days</h1>
          <p className="hero-sub">
            Fashion, electronics, beauty, medicines, and essentials — clear ₹ prices, quick
            browsing, and care that answers.
          </p>
          <div className="hero-actions">
            <a href="#featured" className="btn btn-primary">
              Shop featured
            </a>
            <Link to="/category/electronics" className="btn btn-ghost">
              Browse electronics
            </Link>
          </div>
        </div>
      </section>

      <section className="section home-categories">
        <div className="section-head">
          <h2>Shop by category</h2>
          <p>Six aisles. One calm storefront.</p>
        </div>
        <div className="category-mosaic">
          {categories.map((category, index) => {
            const visual = categoryVisuals[category.slug]
            return (
              <Link
                key={category.slug}
                to={`/category/${category.slug}`}
                className={`category-tile${index === 0 ? ' is-wide' : ''}`}
              >
                <img src={visual.image} alt="" loading="lazy" />
                <span className="category-tile-copy">
                  <strong>{category.name}</strong>
                  <span>{visual.blurb}</span>
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section home-featured" id="featured">
        <div className="section-head home-featured-head">
          <div>
            <h2>Featured picks</h2>
            <p>Handpicked favorites from across the store.</p>
          </div>
          <Link to="/offers" className="home-featured-link">
            See this week’s offers
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="home-offer-band">
        <div className="home-offer-inner">
          <div>
            <p className="home-offer-kicker">Limited deals</p>
            <h2>Save in ₹ this week</h2>
            <p>Electronics Fest, Medicine Care, and Fashion Friday are live on Offers.</p>
          </div>
          <Link to="/offers" className="btn btn-primary">
            View all offers
          </Link>
        </div>
      </section>

      <section className="section home-story">
        <div className="home-story-copy">
          <p className="home-offer-kicker">Why ShopEase</p>
          <h2>Built in Mumbai for everyday India</h2>
          <p>
            From discovery to doorstep — transparent pricing, dependable shipping, and support
            hours that match when you actually shop.
          </p>
          <div className="home-story-actions">
            <Link to="/about" className="btn btn-primary">
              Our story
            </Link>
            <Link to="/customer-care" className="btn btn-ghost">
              Get help
            </Link>
          </div>
        </div>
        <div className="home-story-visual" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000&h=800&fit=crop"
            alt=""
          />
        </div>
      </section>
    </div>
  )
}
