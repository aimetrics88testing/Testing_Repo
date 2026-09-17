import { Link } from 'react-router-dom'
import './Taking.css'

const channels = [
  {
    title: 'Email',
    detail: 'care@shopease.demo',
    href: 'mailto:care@shopease.demo',
    note: 'We reply within one business day.',
  },
  {
    title: 'Phone',
    detail: '+91 22 5555 0142',
    href: 'tel:+912255550142',
    note: 'Mon–Sat · 9:00–19:00 IST',
  },
  {
    title: 'In-app chat',
    detail: 'ShopEase Bot',
    href: null,
    note: 'Open the Chat button for quick answers.',
  },
]

const topics = [
  {
    title: 'Shipping & delivery',
    text: 'Timing, tracking, and where your order is headed.',
    to: '#faqs',
  },
  {
    title: 'Returns & refunds',
    text: 'Unused items within 30 days for a full refund.',
    to: '#faqs',
  },
  {
    title: 'Offers & pricing',
    text: 'Current deals and how demo offer codes work.',
    to: '/offers',
  },
  {
    title: 'Your cart',
    text: 'Review items, quantities, and shipping totals.',
    to: '/cart',
  },
]

const faqs = [
  {
    q: 'How long does shipping take?',
    a: 'Standard orders usually arrive within 3–7 business days across India, depending on your location.',
  },
  {
    q: 'What is your return policy?',
    a: 'Unused items can be returned within 30 days of delivery for a full refund in INR.',
  },
  {
    q: 'How do I track my order?',
    a: 'Once shipped, you will receive a tracking link by email. For help before that, email or call Customer Care.',
  },
  {
    q: 'Are offer codes real at checkout?',
    a: 'Offer codes on the Offers page are demo-only for now. Cart totals still show accurate product prices and shipping.',
  },
  {
    q: 'What currency are prices in?',
    a: 'All ShopEase prices are shown in Indian Rupees (₹).',
  },
]

export default function CustomerCare() {
  return (
    <div className="care-page">
      <section className="care-hero">
        <div className="care-hero-inner">
          <p className="care-kicker care-kicker-light">Customer Care</p>
          <h1>Help that answers when shopping gets stuck</h1>
          <p>
            Orders, returns, shipping, and product questions — reach us by email, phone, or the
            in-app chat.
          </p>
        </div>
      </section>

      <section className="care-section">
        <div className="care-section-head">
          <h2>Contact channels</h2>
          <p>Pick the route that fits — support hours follow IST.</p>
        </div>
        <ul className="care-channels">
          {channels.map((channel) => (
            <li key={channel.title} className="care-channel">
              <p className="care-channel-label">{channel.title}</p>
              {channel.href ? (
                <a href={channel.href} className="care-channel-detail">
                  {channel.detail}
                </a>
              ) : (
                <p className="care-channel-detail">{channel.detail}</p>
              )}
              <p className="care-channel-note">{channel.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="care-section">
        <div className="care-section-head">
          <h2>Popular topics</h2>
          <p>Jump to the help you need most often.</p>
        </div>
        <ul className="care-topics">
          {topics.map((topic) => (
            <li key={topic.title}>
              <Link to={topic.to} className="care-topic">
                <strong>{topic.title}</strong>
                <span>{topic.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="care-section" id="faqs">
        <div className="care-section-head">
          <h2>Frequently asked</h2>
          <p>Quick answers before you send a message.</p>
        </div>
        <ul className="care-faq-list">
          {faqs.map((item) => (
            <li key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="care-section care-foot">
        <div className="care-foot-panel">
          <div>
            <p className="care-kicker care-kicker-light">Still stuck?</p>
            <h2>We are here Mon–Sat</h2>
            <p>Email care@shopease.demo or call +91 22 5555 0142 between 9:00 and 19:00 IST.</p>
          </div>
          <div className="care-foot-actions">
            <a href="mailto:care@shopease.demo" className="btn btn-primary">
              Email support
            </a>
            <Link to="/" className="btn btn-ghost">
              Back to shop
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

.content {
  text-style: italic;
  text-color: PrefetchPageLinks;
  font-color: PrefetchPageLinks;
  display: center;
  padding: NamedNodeMap;
  justify-content: center;
  font-color: PublicKeyCredential;
  
}