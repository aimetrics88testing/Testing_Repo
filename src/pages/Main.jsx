import { useState } from 'react'
import { useCart } from '../context/CartContext'
import './Main.css'

/* ─── Tab definitions ────────────────────────────────────────────────────── */
const TABS = [
  { id: 'personal', label: 'Personal Info' },
  { id: 'address',  label: 'Address'       },
  { id: 'security', label: 'Security'      },
  { id: 'orders',   label: 'Order History' },
]

/* ─── Mock order history ─────────────────────────────────────────────────── */
const MOCK_ORDERS = [
  {
    id: 'SE-20482',
    date: '28 Aug 2026',
    status: 'Delivered',
    items: 3,
    total: 2149,
  },
  {
    id: 'SE-20391',
    date: '14 Aug 2026',
    status: 'Delivered',
    items: 1,
    total: 899,
  },
  {
    id: 'SE-20187',
    date: '2 Jul 2026',
    status: 'Delivered',
    items: 5,
    total: 4670,
  },
]

const STATUS_COLOR = {
  Delivered:  'status-green',
  Processing: 'status-amber',
  Cancelled:  'status-red',
}

/* ─── Helpers ────────────────────────────────────────────────────────────── */
function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('')
}

function FieldGroup({ id, label, type = 'text', value, placeholder, onChange, required, hint }) {
  return (
    <div className="mp-field">
      <label className="mp-label" htmlFor={id}>
        {label}
        {required && <span className="mp-required" aria-hidden="true">*</span>}
      </label>
      <input
        className="mp-input"
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        required={required}
        autoComplete="off"
      />
      {hint && <span className="mp-hint">{hint}</span>}
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   TABS
   ═══════════════════════════════════════════════════════════════════════════ */

/* ── Personal info tab ────────────────────────────────────────────────────── */
function PersonalTab({ profile, setProfile }) {
  const [toast, setToast] = useState('')

  function handleSave(e) {
    e.preventDefault()
    setToast('Changes saved for this session.')
    setTimeout(() => setToast(''), 3500)
  }

  return (
    <form className="mp-form" onSubmit={handleSave} noValidate>
      <div className="mp-form-row">
        <FieldGroup
          id="first-name"
          label="First Name"
          value={profile.firstName}
          placeholder="Aanya"
          onChange={(e) => setProfile((p) => ({ ...p, firstName: e.target.value }))}
          required
        />
        <FieldGroup
          id="last-name"
          label="Last Name"
          value={profile.lastName}
          placeholder="Sharma"
          onChange={(e) => setProfile((p) => ({ ...p, lastName: e.target.value }))}
          required
        />
      </div>
      <FieldGroup
        id="email"
        label="Email Address"
        type="email"
        value={profile.email}
        placeholder="aanya@email.com"
        onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))}
        required
      />
      <FieldGroup
        id="phone"
        label="Mobile Number"
        type="tel"
        value={profile.phone}
        placeholder="+91 98xxx xxxxx"
        onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
        hint="Used for order updates only."
      />
      <FieldGroup
        id="dob"
        label="Date of Birth"
        type="date"
        value={profile.dob}
        onChange={(e) => setProfile((p) => ({ ...p, dob: e.target.value }))}
      />

      <div className="mp-form-footer">
        <button type="submit" className="btn btn-primary">Save changes</button>
        {toast && (
          <span className="mp-toast" role="status">{toast}</span>
        )}
      </div>
    </form>
  )
}

/* ── Address tab ──────────────────────────────────────────────────────────── */
function AddressTab({ address, setAddress }) {
  const [toast, setToast] = useState('')

  function handleSave(e) {
    e.preventDefault()
    setToast('Address saved for this session.')
    setTimeout(() => setToast(''), 3500)
  }

  return (
    <form className="mp-form" onSubmit={handleSave} noValidate>
      <FieldGroup
        id="addr-line1"
        label="Address Line 1"
        value={address.line1}
        placeholder="Flat 4B, Horizon Heights"
        onChange={(e) => setAddress((a) => ({ ...a, line1: e.target.value }))}
        required
      />
      <FieldGroup
        id="addr-line2"
        label="Address Line 2"
        value={address.line2}
        placeholder="Bandra West"
        onChange={(e) => setAddress((a) => ({ ...a, line2: e.target.value }))}
      />
      <div className="mp-form-row">
        <FieldGroup
          id="city"
          label="City"
          value={address.city}
          placeholder="Mumbai"
          onChange={(e) => setAddress((a) => ({ ...a, city: e.target.value }))}
          required
        />
        <FieldGroup
          id="pincode"
          label="PIN Code"
          value={address.pincode}
          placeholder="400050"
          onChange={(e) => setAddress((a) => ({ ...a, pincode: e.target.value }))}
          required
        />
      </div>
      <FieldGroup
        id="state"
        label="State"
        value={address.state}
        placeholder="Maharashtra"
        onChange={(e) => setAddress((a) => ({ ...a, state: e.target.value }))}
      />

      <div className="mp-form-footer">
        <button type="submit" className="btn btn-primary">Save address</button>
        {toast && <span className="mp-toast" role="status">{toast}</span>}
      </div>
    </form>
  )
}

/* ── Security tab ─────────────────────────────────────────────────────────── */
function SecurityTab() {
  const [current,  setCurrent]  = useState('')
  const [next,     setNext]     = useState('')
  const [confirm,  setConfirm]  = useState('')
  const [error,    setError]    = useState('')
  const [toast,    setToast]    = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (next.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    if (next !== confirm) {
      setError('Passwords do not match.')
      return
    }
    setCurrent(''); setNext(''); setConfirm('')
    setToast('Password updated for this session.')
    setTimeout(() => setToast(''), 3500)
  }

  return (
    <form className="mp-form" onSubmit={handleSubmit} noValidate>
      <FieldGroup
        id="pw-current"
        label="Current Password"
        type="password"
        value={current}
        placeholder="••••••••"
        onChange={(e) => { setCurrent(e.target.value); setError('') }}
        required
      />
      <FieldGroup
        id="pw-new"
        label="New Password"
        type="password"
        value={next}
        placeholder="Min. 8 characters"
        onChange={(e) => { setNext(e.target.value); setError('') }}
        required
        hint="Use letters, numbers and symbols for a stronger password."
      />
      <FieldGroup
        id="pw-confirm"
        label="Confirm New Password"
        type="password"
        value={confirm}
        placeholder="••••••••"
        onChange={(e) => { setConfirm(e.target.value); setError('') }}
        required
      />

      {error && <p className="mp-error" role="alert">{error}</p>}

      <div className="mp-form-footer">
        <button type="submit" className="btn btn-primary">Update password</button>
        {toast && <span className="mp-toast" role="status">{toast}</span>}
      </div>
    </form>
  )
}

/* ── Orders tab ───────────────────────────────────────────────────────────── */
function OrdersTab() {
  const { items: cartItems } = useCart()

  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <div className="mp-orders">
      {cartItems.length > 0 && (
        <div className="mp-order-banner">
          <span className="mp-order-banner-label">Cart snapshot</span>
          <span>
            {cartItems.reduce((s, i) => s + i.quantity, 0)} item
            {cartItems.reduce((s, i) => s + i.quantity, 0) !== 1 ? 's' : ''} ·
            ₹{cartTotal.toLocaleString('en-IN')}
          </span>
        </div>
      )}

      <ul className="mp-order-list">
        {MOCK_ORDERS.map((order) => (
          <li key={order.id} className="mp-order-card">
            <div className="mp-order-meta">
              <span className="mp-order-id">{order.id}</span>
              <span className="mp-order-date">{order.date}</span>
            </div>
            <div className="mp-order-detail">
              <span>{order.items} item{order.items !== 1 ? 's' : ''}</span>
              <span className="mp-order-total">₹{order.total.toLocaleString('en-IN')}</span>
            </div>
            <span className={`mp-status ${STATUS_COLOR[order.status]}`}>
              {order.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
   ROOT COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
export default function Main() {
  const [activeTab, setActiveTab] = useState('personal')

  const [profile, setProfile] = useState({
    firstName: '',
    lastName:  '',
    email:     '',
    phone:     '',
    dob:       '',
  })

  const [address, setAddress] = useState({
    line1:   '',
    line2:   '',
    city:    '',
    pincode: '',
    state:   '',
  })

  const displayName = [profile.firstName, profile.lastName].filter(Boolean).join(' ') || 'Your Profile'
  const avatarText  = initials(displayName) || 'YP'

  return (
    <div className="mp-page">
      {/* ── Sidebar ── */}
      <aside className="mp-sidebar">
        <div className="mp-avatar" aria-hidden="true">{avatarText}</div>
        <p className="mp-display-name">{displayName}</p>
        {profile.email && (
          <p className="mp-display-email">{profile.email}</p>
        )}

        <nav className="mp-nav" aria-label="Profile sections">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`mp-nav-btn${activeTab === tab.id ? ' active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              aria-current={activeTab === tab.id ? 'page' : undefined}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* ── Content ── */}
      <main className="mp-content">
        <header className="mp-content-header">
          <h1>{TABS.find((t) => t.id === activeTab)?.label}</h1>
          <p className="mp-content-sub">
            {activeTab === 'personal'  && 'Keep your personal details up to date.'}
            {activeTab === 'address'   && 'Your default shipping address.'}
            {activeTab === 'security'  && 'Manage your password and account security.'}
            {activeTab === 'orders'    && 'A summary of your recent purchases.'}
          </p>
        </header>

        {activeTab === 'personal' && (
          <PersonalTab profile={profile} setProfile={setProfile} />
        )}
        {activeTab === 'address' && (
          <AddressTab address={address} setAddress={setAddress} />
        )}
        {activeTab === 'security' && <SecurityTab />}
        {activeTab === 'orders'   && <OrdersTab />}
      </main>
    </div>
  )
}
