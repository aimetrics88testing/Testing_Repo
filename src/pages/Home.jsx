import { Link } from 'react-router-dom'
import { categories, getFeaturedProducts } from '../data/products'
import ProductGrid from '../components/ProductGrid'
import './Home.css'

const promises = [
  { title: 'Free shipping', text: 'On orders above ₹1,999, anywhere in India.' },
  { title: 'Easy returns', text: 'Unused items come back within 30 days.' },
  { title: 'Clear ₹ prices', text: 'No surprise conversions at checkout.' },
  { title: 'Care that answers', text: 'Mon–Sat, 9:00–19:00 IST — plus in-app chat.' },
]

export default function Home() {
  const featured = getFeaturedProducts()

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="hero-kicker">ShopEase · Mumbai</p>
            <h1>
              Shop this week. Skip the <em>noise</em>.
            </h1>
            <p className="hero-sub">
              Six clear aisles — fashion, tech, beauty, medicine, and home — with honest ₹ prices
              from browse to bag.
            </p>
            <div className="hero-actions">
              <a href="#featured" className="btn btn-primary">
                Shop now
              </a>
              <Link to="/offers" className="btn btn-ghost">
                This week’s deals
              </Link>
            </div>
          </div>
          <div className="hero-collage" aria-hidden="true">
            <img
              className="hero-photo hero-photo-main"
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&h=1100&fit=crop"
              alt=""
            />
            <img
              className="hero-photo hero-photo-side"
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop"
              alt=""
            />
          </div>
        </div>
      </section>

      <section className="home-promises">
        <ul>
          {promises.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section home-categories">
        <div className="section-head">
          <p className="eyebrow">Aisles</p>
          <h2>Shop by category</h2>
          <p>Six rooms. One storefront.</p>
        </div>
        <div className="category-mosaic">
          {categories.map((category, index) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className={`category-tile${index === 0 ? ' is-wide' : ''}`}
            >
              <img src={category.image} alt="" loading="lazy" />
              <span className="category-tile-copy">
                <strong>{category.name}</strong>
                <span>{category.blurb}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section home-featured" id="featured">
        <div className="section-head home-featured-head">
          <div>
            <p className="eyebrow">Editor’s picks</p>
            <h2>Featured this week</h2>
            <p>Handpicked favorites from across the store.</p>
          </div>
          <Link to="/offers" className="home-featured-link">
            See all offers
          </Link>
        </div>
        <ProductGrid products={featured} />
      </section>

      <section className="home-offer-band">
        <div className="home-offer-inner">
          <div>
            <p className="home-offer-kicker">Limited deals</p>
            <h2>Save in ₹ before Friday fades</h2>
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
