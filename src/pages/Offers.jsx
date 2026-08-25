import { Link } from 'react-router-dom'
import './Offers.css'

const featuredOffer = {
  id: 'featured',
  title: 'Electronics Fest',
  discount: '15% OFF',
  description:
    'Headphones, watches, speakers, and hubs — save across the electronics aisle this month.',
  validUntil: '31 Aug 2026',
  link: '/category/electronics',
  linkLabel: 'Shop electronics',
  image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=800&fit=crop',
}

const offers = [
  {
    id: 2,
    title: 'Beauty Refresh',
    discount: 'Buy 1 Get 1',
    description: 'Pick any two beauty essentials. Pay for one at checkout (demo offer).',
    validUntil: '30 Sep 2026',
    link: '/category/beauty-products',
    linkLabel: 'Shop beauty',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?w=800&h=600&fit=crop',
  },
  {
    id: 3,
    title: 'Medicine Care Deal',
    discount: 'Flat ₹50 OFF',
    description: 'On medicine orders above ₹299. Use code CARE50 at checkout (demo).',
    validUntil: '15 Sep 2026',
    link: '/category/medicines',
    linkLabel: 'Shop medicines',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&h=600&fit=crop',
  },
  {
    id: 4,
    title: 'Fashion Friday',
    discount: '20% OFF',
    description: 'Extra savings on women and men dresses every Friday.',
    validUntil: 'Ongoing Fridays',
    link: '/category/women-dresses',
    secondaryLink: '/category/men-dresses',
    linkLabel: 'Women dresses',
    secondaryLabel: 'Men dresses',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop',
  },
  {
    id: 5,
    title: 'Daily Essentials Bundle',
    discount: '10% OFF',
    description: 'Soap, bottles, towels, and more — small savings on everyday staples.',
    validUntil: '30 Sep 2026',
    link: '/category/daily-essentials',
    linkLabel: 'Shop essentials',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=600&fit=crop',
  },
]

export default function Offers() {
  return (
    <div className="offers-page">
      <section className="offers-hero">
        <div className="offers-hero-inner">
          <p className="offers-kicker offers-kicker-light">Offers</p>
          <h1>Deals worth opening your bag for</h1>
          <p>
            Seasonal savings across ShopEase — priced in ₹. Offer codes are demo-only until
            checkout is live.
          </p>
        </div>
      </section>

      <section className="offers-section">
        <article className="offers-featured">
          <div className="offers-featured-media" aria-hidden="true">
            <img src={featuredOffer.image} alt="" />
          </div>
          <div className="offers-featured-copy">
            <p className="offers-badge">{featuredOffer.discount}</p>
            <h2>{featuredOffer.title}</h2>
            <p>{featuredOffer.description}</p>
            <p className="offers-valid">Valid until {featuredOffer.validUntil}</p>
            <Link to={featuredOffer.link} className="btn btn-primary">
              {featuredOffer.linkLabel}
            </Link>
          </div>
        </article>
      </section>

      <section className="offers-section">
        <div className="offers-section-head">
          <h2>More ways to save</h2>
          <p>Pick a deal and jump straight into the matching category.</p>
        </div>

        <ul className="offers-grid">
          {offers.map((offer) => (
            <li key={offer.id} className="offer-tile">
              <Link to={offer.link} className="offer-tile-media">
                <img src={offer.image} alt="" loading="lazy" />
                <span className="offers-badge">{offer.discount}</span>
              </Link>
              <div className="offer-tile-body">
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
                <p className="offers-valid">Valid: {offer.validUntil}</p>
                <div className="offer-tile-actions">
                  <Link to={offer.link} className="btn btn-primary">
                    {offer.linkLabel}
                  </Link>
                  {offer.secondaryLink && (
                    <Link to={offer.secondaryLink} className="btn btn-ghost">
                      {offer.secondaryLabel}
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="offers-section offers-foot">
        <div className="offers-foot-panel">
          <div>
            <p className="offers-kicker">Need a hand?</p>
            <h2>Questions about a deal?</h2>
            <p>Customer Care can help with offer timing, returns, and order support.</p>
          </div>
          <div className="offers-foot-actions">
            <Link to="/customer-care" className="btn btn-primary">
              Contact care
            </Link>
            <Link to="/cart" className="btn btn-ghost">
              View cart
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
