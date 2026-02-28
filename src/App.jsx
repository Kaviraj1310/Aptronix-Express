// App.jsx — Aptronix Express | Premium Apple Reseller
// Supabase-compatible React app
// Import your supabase client: import { supabase } from './supabaseClient'

import { useState, useEffect, useRef } from "react";
import "./App.css";

// ─── Supabase client setup ────────────────────────────────────────────────────
// Create a file `supabaseClient.js` with:
// import { createClient } from '@supabase/supabase-js'
// export const supabase = createClient(YOUR_URL, YOUR_ANON_KEY)
// Then uncomment the import above and the supabase calls below.

// Mock supabase for demo (replace with real import)
const supabase = {
  from: (table) => ({
    select: async (cols) => ({ data: [], error: null }),
    insert: async (rows) => ({ data: rows, error: null }),
    update: async (vals) => ({
      eq: async () => ({ data: [], error: null }),
    }),
  }),
  channel: () => ({
    on: () => ({ subscribe: () => {} }),
  }),
};

// ─── Icons (inline SVG to avoid dependencies) ────────────────────────────────
const Icon = ({ name, size = 22 }) => {
  const icons = {
    home: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    devices: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    bag: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
    ),
    truck: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
    cancel: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
      </svg>
    ),
    location: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    mail: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    cart: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
      </svg>
    ),
    trash: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
      </svg>
    ),
    check: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <polyline points="20 6 9 17 4 12"/>
      </svg>
    ),
    lock: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    bot: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="15" x2="8" y2="15"/><line x1="16" y1="15" x2="16" y2="15"/>
      </svg>
    ),
    sun: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
      </svg>
    ),
    moon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
      </svg>
    ),
    upload: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/>
      </svg>
    ),
    store: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    phone: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.51 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
      </svg>
    ),
    at: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94"/>
      </svg>
    ),
    send: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
      </svg>
    ),
    chat: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
  };
  return icons[name] || null;
};

// ─── Products Data ────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    badge: "Titanium",
    name: "iPhone 15 Pro",
    tagline: "Strong. Light. Titanium.",
    price: 999,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgJ1kEd_A19VOedRDxXJ-LJmVXdC9TWFrDDxeOBNaxSPXOPQWdlJ0aLFDkQzfLQGOFd6MT6bkn30LYriWTYVwEMbE7fedFQd5xHoM5JgPK9S3tArYKcVV0cmo9UsjcBW8w_PkBcTdxCT3GUkJpqQ0VhRWiuo4piX3E6fiyNGWDU0e6eIZtT7b0IWAU6OyzCmzTZLmgugR3_MsVHoIsWtKDyOYKXkq9_mUlE4zogfoz4TkyN0nLFHtH0xI9U6d_uFh3fge5EOUzlnQe",
  },
  {
    id: 2,
    badge: "M3 Chip",
    name: "MacBook Air M3",
    tagline: "Lean. Mean. M3 Machine.",
    price: 1099,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEpk7crh9ILyaXzSRN8K40rlgHjOD2iULQh5-qFt23SoAh7a9WDH05JKs4DIW_3cST5WpbhFSg0LD_RAYlkZigaA7cgmI0V8WukThf9fLOtEEPmHDQZAHCj2gqfztjJ_k0Mx7ZZVGdzoSsXk-1nDAmZ6q5mv5UgDrLvfCbc6gE5hrer3E52aiEJKSUCDcM-fl1to9mN1NPDYFVrY4h9488zDrfFZ_nxxmz3D5dnPFIeynAwWcQ3fMUBErrlbwDDhYgrk2AsV7k1UlF",
  },
  {
    id: 3,
    badge: "Ultra Retina",
    name: "iPad Pro",
    tagline: "Thinner. Brighter. Faster.",
    price: 999,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfAgWu3DBy_kxUAFX4cRJ54GcOO3Wvm6oooxQ7vdrQH-1omANtEy6dihqaEXo8WebhO3m2c_pfLQbljMwZBKDuHEizkdNXSH0T1CEHSmf3JC-pa0l-fl0wT_SndaYdUa6KrUYmcvTfUewBgKx1g07MVpiQc06Bt2PcOIktqNNe6k3AfB6peNDRmXKQWre-jiemo3IOr-UuzYzp4uoVcJRKPuAFuPjVDyf0r98ygjHyyjJ2QW9JQhyF_AAREvbad8XyEbZ0fGenj2fg",
  },
];

// ─── Nav Links ────────────────────────────────────────────────────────────────
const NAV = [
  { id: "home", label: "Home", icon: "home" },
  { id: "products", label: "Products", icon: "devices" },
  { id: "cart", label: "Cart", icon: "bag" },
  { id: "track", label: "Track Order", icon: "truck" },
  { id: "cancel", label: "Cancel Order", icon: "cancel" },
  { id: "stores", label: "Nearby Stores", icon: "location" },
  { id: "contact", label: "Contact Us", icon: "mail" },
];

// ─── Cart Item Component ──────────────────────────────────────────────────────
function CartItem({ item, onQty, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.img} alt={item.name} className="cart-thumb" />
      <div className="cart-info">
        <h4>{item.name}</h4>
        <p className="cart-variant">{item.variant}</p>
      </div>
      <div className="cart-actions">
        <div className="qty-ctrl">
          <button onClick={() => onQty(item.id, -1)}>−</button>
          <span>{item.qty}</span>
          <button onClick={() => onQty(item.id, 1)}>+</button>
        </div>
        <span className="cart-price">${(item.price * item.qty).toLocaleString()}</span>
        <button className="trash-btn" onClick={() => onRemove(item.id)}><Icon name="trash" size={18} /></button>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("home");
  const [cartItems, setCartItems] = useState([
    { id: 1, name: "iPhone 15 Pro — Natural Titanium", variant: "256GB Storage", price: 999, qty: 1, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMJqsa5oZMIrm4hQqKbBViEZIwtJLGFDi9aFYwweMTTyC2kgv3Dgf-WqUwA2-cgVwE-4IV3CVGvV9skfBpT6QDJvMMbFWdZy8P_bxV7VP0_ip_n8T41bGekLCmPB8JpgjEah9HOCY9AEIRt1g1CPAzSxxww0k0NCxa8BYbyh8smSYwV2i6_FtO01Pas0R5NGGf_o-FADG76mg5y8lUc-R38rLKVK1roQV1g9SwD2tISP7jP_PIq2jN6ZO8b79-SbAJFko2rbCQtpuT" },
    { id: 2, name: "Apple Watch Ultra 2", variant: "Ocean Band, Blue", price: 799, qty: 1, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1-HpVcFQ67YqMncP2LgHrtSW9HT6I5_LiFi_b2lggMZnI8rAl8LYgPg8MP4A1cHQ5llSzMCc1nF95trUBXbWB1on2V4H1OYHmuj6qOBgeT8Qzf26cSAG0eewER7MIl7UpGz3JaP_TJ22u0wUmM7zRFEYTKl6zI3ZrkmZH9TGAjUPNIq4WNmONknCF_bLqchIk13SoxCPQMIej8FuZXPyndgmpgzcmCt96BCCO3GwgTl233eEOdKO7hypJ-RwLOBFpTB0FqBjglBf2" },
  ]);
  const [orderTrack, setOrderTrack] = useState("");
  const [trackResult, setTrackResult] = useState(null);
  const [cancelReason, setCancelReason] = useState("Found a better price");
  const [cancelComment, setCancelComment] = useState("");
  const [cancelStatus, setCancelStatus] = useState(null);
  const [contact, setContact] = useState({ first: "", last: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [chatHistory, setChatHistory] = useState([{ from: "bot", text: "Hello! I'm Aptronix AI. How can I help you today?" }]);
  const sectionRefs = useRef({});

  // ── Scroll spy ──
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.4 }
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) { sectionRefs.current[id] = el; obs.observe(el); }
    });
    return () => obs.disconnect();
  }, []);

  // ── Cart helpers ──
  const handleQty = (id, delta) => {
    setCartItems((prev) =>
      prev.map((i) => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    );
  };
  const handleRemove = (id) => setCartItems((prev) => prev.filter((i) => i.id !== id));
  const addToCart = async (product) => {
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, variant: "Standard", qty: 1 }];
    });
    // Supabase: persist cart
    // await supabase.from('cart_items').insert({ product_id: product.id, qty: 1, user_id: session?.user?.id })
  };
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  // ── Track order ──
  const handleTrack = async () => {
    if (!orderTrack.trim()) return;
    // Real: const { data } = await supabase.from('orders').select('*').eq('order_id', orderTrack).single()
    setTrackResult({
      status: "in_transit",
      steps: [
        { label: "Order Confirmed", time: "Oct 24, 2023 · 10:30 AM", done: true },
        { label: "Shipped from Hub", time: "Oct 25, 2023 · 2:15 PM", done: true },
        { label: "In Transit", time: "Arrived at local facility", active: true },
        { label: "Delivered", time: "Estimated: Oct 27", done: false },
      ],
    });
  };

  // ── Cancel order ──
  const handleCancel = async (e) => {
    e.preventDefault();
    // Real: await supabase.from('cancellations').insert({ order_id: 'APT-98234-EXP', reason: cancelReason, comment: cancelComment })
    setCancelStatus("success");
    setTimeout(() => setCancelStatus(null), 4000);
  };

  // ── Contact ──
  const handleContact = async (e) => {
    e.preventDefault();
    // Real: await supabase.from('contact_messages').insert({ ...contact })
    setContactStatus("sent");
    setContact({ first: "", last: "", email: "", message: "" });
    setTimeout(() => setContactStatus(null), 4000);
  };

  // ── Chat ──
  const handleChat = async (e) => {
    e.preventDefault();
    if (!chatMsg.trim()) return;
    const userMsg = chatMsg;
    setChatHistory((h) => [...h, { from: "user", text: userMsg }]);
    setChatMsg("");
    setTimeout(() => {
      setChatHistory((h) => [...h, { from: "bot", text: `Thanks for your message! Our team will assist you with "${userMsg}" shortly.` }]);
    }, 800);
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={`app-root ${dark ? "dark" : "light"}`}>
      {/* ── Sidebar ── */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-name">Aptronix Express</span>
          <span className="brand-sub">Premium Apple Reseller</span>
        </div>
        <nav className="sidebar-nav">
          {NAV.map(({ id, label, icon }) => (
            <button
              key={id}
              className={`nav-item ${active === id ? "nav-active" : ""}`}
              onClick={() => scrollTo(id)}
            >
              <Icon name={icon} size={20} />
              <span>{label}</span>
              {id === "cart" && cartItems.length > 0 && (
                <span className="cart-badge">{cartItems.reduce((s, i) => s + i.qty, 0)}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="sidebar-footer">
          <button className="theme-toggle" onClick={() => setDark(!dark)}>
            <Icon name={dark ? "sun" : "moon"} size={18} />
            <span>{dark ? "Light Mode" : "Dark Mode"}</span>
            <div className={`toggle-pill ${dark ? "pill-on" : ""}`}>
              <div className="toggle-thumb" />
            </div>
          </button>
        </div>
      </aside>

      {/* ── Main ── */}
      <main className="main-content">

        {/* Hero */}
        <section id="home" className="hero-section">
          <div className="hero-overlay" />
          <div
            className="hero-bg"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBWqK0eqash6FN4iUbVlTUcqqo-EIhktc8Kam6_xnersi9mKWEAAihqMSoy5PHonYgmjNZBmIEJN00RykPZ_q5XXZQH7LQcB6u4sEZCAS0l_BAjdzB4PNyuSnSB3h4J23p9jFMxJhsfe4vnCLJEyRP5tJx_ypoNWRwrPy_Ecg-dpCDnFtEqCHb9kl-dAYH5sMwn6Zzp7XZHerWJPCxJ1L03k-zPHGoGGkRNc0y-TuJb92se8gA3WcmzCO3cGFWla6pfasA6sFc10NqF')`,
            }}
          />
          <div className="hero-content">
            <p className="hero-eyebrow">Next-Gen Apple</p>
            <h1 className="hero-title">
              Right At Your Doorstep <br />
              <span className="hero-accent">Aptronix Express</span>
            </h1>
            <p className="hero-sub">
              The new standard of premium electronics. Minimal design, maximum power.
              Powered by the next generation of Apple silicon.
            </p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => scrollTo("products")}>Explore Models</button>
              <button className="btn-glass">Watch Film</button>
            </div>
          </div>
        </section>

        {/* Products */}
        <section id="products" className="section section-products">
          <div className="section-header">
            <h2 className="section-title">Latest Innovations</h2>
            <p className="section-sub">Discover our most powerful devices yet.</p>
          </div>
          <div className="products-grid">
            {PRODUCTS.map((p) => (
              <div key={p.id} className="product-card">
                <div className="product-img-wrap">
                  <img src={p.img} alt={p.name} className="product-img" />
                </div>
                <span className="product-badge">{p.badge}</span>
                <h3 className="product-name">{p.name}</h3>
                <p className="product-tagline">{p.tagline}</p>
                <div className="product-footer">
                  <span className="product-price">${p.price.toLocaleString()}</span>
                  <button className="add-to-cart-btn" onClick={() => addToCart(p)}>
                    <Icon name="cart" size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Cart */}
        <section id="cart" className="section section-alt">
          <div className="section-inner-narrow">
            <h2 className="section-title centered">Your Selection</h2>
            <div className="cart-card">
              <div className="cart-list">
                {cartItems.length === 0 ? (
                  <p className="empty-cart">Your cart is empty.</p>
                ) : (
                  cartItems.map((item) => (
                    <CartItem key={item.id} item={item} onQty={handleQty} onRemove={handleRemove} />
                  ))
                )}
              </div>
              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${subtotal.toLocaleString()}</span>
                </div>
                <div className="summary-row">
                  <span>Estimated Shipping</span>
                  <span className="free">FREE</span>
                </div>
                <div className="summary-total">
                  <span>Total</span>
                  <span className="total-amount">${subtotal.toLocaleString()}</span>
                </div>
                <button className="btn-primary btn-full">
                  <Icon name="lock" size={18} />
                  Secure Checkout
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Track */}
        <section id="track" className="section">
          <div className="track-layout">
            <div className="track-panel">
              <h2 className="section-title">Track Order</h2>
              <p className="section-sub">Enter your order ID to see real-time delivery status.</p>
              <div className="track-input-wrap">
                <input
                  className="track-input"
                  type="text"
                  placeholder="APT-98234-EXP"
                  value={orderTrack}
                  onChange={(e) => setOrderTrack(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleTrack()}
                />
                <button className="track-btn" onClick={handleTrack}>Track</button>
              </div>
              {trackResult && (
                <div className="track-steps">
                  {trackResult.steps.map((step, i) => (
                    <div key={i} className={`track-step ${step.done ? "step-done" : step.active ? "step-active" : "step-pending"}`}>
                      <div className="step-indicator">
                        <div className="step-dot">
                          {step.done && <Icon name="check" size={12} />}
                          {step.active && <div className="step-pulse" />}
                        </div>
                        {i < trackResult.steps.length - 1 && <div className="step-line" />}
                      </div>
                      <div className="step-text">
                        <h5>{step.label}</h5>
                        <p>{step.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="track-map">
              <div
                className="track-map-bg"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBZ-Kz50kWE9lQ8zTKU2yeUc4QgAC2SBhwSxFFVmDopemID00CvaM351ZVDSCwQnL3eM-IpXX4qBJn5W9AgFh59njmzAZYlnv3vhlMyx5qM-JcSapSihEJHMyLDiSOjdxAymg3Sshh-ydr0ycJm65Lh8_hbxijek8Vavlz_XB4eAdpzHjlP611dMZaf4C7pZ-Hbdt1HYCyCGA1hgfXYjEph7urwgsL-ewn1Yx6ZqGlZR-13gi2ZAblH8aRbP4n0XpeCIWmKkb4IOayqT')`,
                }}
              />
              <div className="map-overlay-card">
                <div className="map-icon-wrap">
                  <Icon name="truck" size={22} />
                </div>
                <div>
                  <p className="map-label">Driver is 2 miles away</p>
                  <p className="map-eta">ETA: 15 Minutes</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cancel */}
        <section id="cancel" className="section section-alt">
          <div className="section-inner-narrow">
            <div className="section-header centered">
              <h2 className="section-title">Modify or Cancel</h2>
              <p className="section-sub">Changed your mind? We're here to help you adjust your order.</p>
            </div>
            <form className="glass-card" onSubmit={handleCancel}>
              <div className="form-field">
                <label>Order ID</label>
                <input type="text" value="APT-98234-EXP" readOnly className="input-readonly" />
              </div>
              <div className="form-field">
                <label>Reason for Cancellation</label>
                <select value={cancelReason} onChange={(e) => setCancelReason(e.target.value)} className="form-select">
                  <option>Found a better price</option>
                  <option>Delayed delivery</option>
                  <option>Ordered by mistake</option>
                  <option>Shipping address error</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-field">
                <label>Additional Comments</label>
                <textarea
                  rows={4}
                  placeholder="Tell us more..."
                  className="form-textarea"
                  value={cancelComment}
                  onChange={(e) => setCancelComment(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label>Attachments (Optional)</label>
                <div className="upload-zone">
                  <Icon name="upload" size={32} />
                  <p>Drag & drop files or click to upload</p>
                </div>
              </div>
              {cancelStatus === "success" && (
                <p className="status-success">✓ Cancellation request submitted successfully.</p>
              )}
              <button type="submit" className="btn-cancel">Request Cancellation</button>
            </form>
          </div>
        </section>

        {/* Stores */}
        <section id="stores" className="stores-section">
          <div
            className="stores-bg"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCdsavxPItRfxssFHbL2icOIeA1dTDaJ6Iz6dcpZi43ZMwZph3VjyLst_38JJXhGBIzEO_O72FJeW5PcTfkOe3EQM8YcwM9LdnTNbOB-VM_jyucwtGqIvt6oHstsJUVmlREYFgkNixnvhMXoWD71iKD-ZOhUCviIjqgytcQ_mKxcxzRYbdW8qtZrzuaUGdnJTKrOpaz2Y6sTDZ6qPigxEBjwUrl1NOoPdqDw5XiO_r9MGx09hROCzN385GgUWQ4vlT4xbG3AB6-7UWt')`,
            }}
          />
          <div className="stores-overlay" />
          <div className="stores-card">
            <h3 className="stores-title">Find Aptronix Near You</h3>
            <div className="stores-list">
              {[
                { name: "Aptronix Flagship — Downtown", addr: "123 Apple St, SF, 94102", hours: "Open until 9:00 PM" },
                { name: "Aptronix Express — Airport", addr: "Terminal 3, SFO", hours: "Open 24/7" },
                { name: "Aptronix — Silicon Valley", addr: "456 Infinite Loop, Cupertino", hours: "Open until 8:00 PM" },
              ].map((s, i) => (
                <div key={i} className="store-row">
                  <Icon name="store" size={20} />
                  <div>
                    <h5>{s.name}</h5>
                    <p className="store-addr">{s.addr}</p>
                    <p className="store-hours">{s.hours}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn-primary btn-full">Get Directions</button>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact-section">
          <div className="contact-layout">
            <div className="contact-info">
              <h2 className="contact-headline">
                WE'RE ALWAYS <br />
                <span className="hero-accent">CONNECTED.</span>
              </h2>
              <p className="section-sub">
                Our concierge team is available 24/7 to assist with your technical needs and hardware support.
              </p>
              <div className="contact-channels">
                <div className="contact-channel">
                  <div className="channel-icon"><Icon name="phone" size={20} /></div>
                  <div>
                    <p className="channel-label">Customer Support</p>
                    <p className="channel-value">+1 (800) APTRONIX</p>
                  </div>
                </div>
                <div className="contact-channel">
                  <div className="channel-icon"><Icon name="at" size={20} /></div>
                  <div>
                    <p className="channel-label">Email Address</p>
                    <p className="channel-value">concierge@aptronix.exp</p>
                  </div>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContact}>
              <div className="form-row">
                <div className="form-field">
                  <label>First Name</label>
                  <input type="text" className="form-input" value={contact.first} onChange={(e) => setContact({ ...contact, first: e.target.value })} />
                </div>
                <div className="form-field">
                  <label>Last Name</label>
                  <input type="text" className="form-input" value={contact.last} onChange={(e) => setContact({ ...contact, last: e.target.value })} />
                </div>
              </div>
              <div className="form-field">
                <label>Email</label>
                <input type="email" className="form-input" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
              </div>
              <div className="form-field">
                <label>Message</label>
                <textarea rows={5} className="form-textarea" placeholder="How can we help you today?" value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} />
              </div>
              {contactStatus === "sent" && <p className="status-success">✓ Message sent! We'll be in touch soon.</p>}
              <button type="submit" className="btn-primary btn-full">
                <Icon name="send" size={18} />
                Send Message
              </button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <p>© 2024 Aptronix Express. All rights reserved. Apple, the Apple logo, iPhone, and MacBook are trademarks of Apple Inc.</p>
        </footer>
      </main>

      {/* ── Floating Chat ── */}
      <div className="chat-fab-wrap">
        {chatOpen && (
          <div className="chat-window">
            <div className="chat-header">
              <Icon name="bot" size={18} />
              <span>Aptronix AI</span>
              <button className="chat-close" onClick={() => setChatOpen(false)}>×</button>
            </div>
            <div className="chat-messages">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`chat-bubble ${msg.from === "user" ? "bubble-user" : "bubble-bot"}`}>
                  {msg.text}
                </div>
              ))}
            </div>
            <form className="chat-input-row" onSubmit={handleChat}>
              <input
                type="text"
                placeholder="Ask anything..."
                value={chatMsg}
                onChange={(e) => setChatMsg(e.target.value)}
                className="chat-input"
              />
              <button type="submit" className="chat-send"><Icon name="send" size={16} /></button>
            </form>
          </div>
        )}
        <button className="chat-fab" onClick={() => setChatOpen(!chatOpen)}>
          <Icon name={chatOpen ? "chat" : "bot"} size={26} />
        </button>
      </div>
    </div>
  );
}