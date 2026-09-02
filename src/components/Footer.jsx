import { Link } from 'react-router-dom'
import { categories } from '../data/products'
import './Footer.css'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-newsletter">
        <div className="footer-newsletter-inner">
          <div className="footer-newsletter-copy">
            <p className="footer-kicker">Notes from Mumbai</p>
            <h2>Deals and restocks, once a week</h2>
            <p>No spam — just offers, new arrivals, and care tips in ₹.</p>
          </div>
          <form
            className="footer-newsletter-form"
            onSubmit={(event) => event.preventDefault()}
            aria-label="Newsletter signup"
          >
            <label className="sr-only" htmlFor="footer-email">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              name="email"
              placeholder="you@email.com"
              autoComplete="email"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-inner">
        <div className="footer-col footer-col-brand">
          <Link to="/" className="footer-brand">
            ShopEase
          </Link>
          <p>
            A quieter storefront for fashion, electronics, beauty, medicines, and home — priced
            clearly in ₹, with care that answers.
          </p>
          <address className="footer-address">
            ShopEase Retail Pvt. Ltd.
            <br />
            14th Floor, Horizon Tower
            <br />
            Bandra Kurla Complex, Mumbai 400051
          </address>
          <ul className="footer-contact">
            <li>
              <a href="tel:+912255550142">+91 22 5555 0142</a>
            </li>
            <li>
              <a href="mailto:care@shopease.demo">care@shopease.demo</a>
            </li>
            <li>
              <span>Mon–Sat · 9:00–19:00 IST</span>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Shop</h4>
          <ul>
            {categories.map((category) => (
              <li key={category.slug}>
                <Link to={`/category/${category.slug}`}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Help</h4>
          <ul>
            <li>
              <Link to="/customer-care">Help center</Link>
            </li>
            <li>
              <Link to="/customer-care">Shipping</Link>
            </li>
            <li>
              <Link to="/customer-care">Returns</Link>
            </li>
            <li>
              <Link to="/cart">Your bag</Link>
            </li>
            <li>
              <Link to="/profile">Your profile</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <Link to="/about">About ShopEase</Link>
            </li>
            <li>
              <Link to="/offers">This week’s offers</Link>
            </li>
            <li>
              <Link to="/">Home</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Connect</h4>
          <ul className="footer-social">
            <li>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </li>
          </ul>
          <div className="footer-trust">
            <p className="footer-trust-label">We accept</p>
            <ul className="footer-payments" aria-label="Accepted payment methods">
              <li>UPI</li>
              <li>Visa</li>
              <li>Mastercard</li>
              <li>NetBanking</li>
              <li>COD</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>&copy; {year} ShopEase Retail Pvt. Ltd. All rights reserved.</p>
          <ul className="footer-legal">
            <li>
              <Link to="/customer-care">Help</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/offers">Offers</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
