import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import ProductCard from '../components/ProductCard';
import { fmt } from '../utils/helpers';

const CATEGORY_LIST = [
  { name: 'Arduino Boards', emoji: '🔵', count: 4 },
  { name: 'Sensors', emoji: '👁️', count: 4 },
  { name: 'Modules', emoji: '📡', count: 4 },
  { name: 'LCD Displays', emoji: '🖥️', count: 3 },
  { name: 'Kits & Bundles', emoji: '📦', count: 2 },
  { name: 'Accessories', emoji: '🔗', count: 1 },
];

export default function HomePage() {
  const { state, dispatch } = useApp();
  const go = useNavigate();
  const featured = state.products.slice(0, 4);
  const topSellers = [...state.products].sort((a, b) => b.reviews - a.reviews).slice(0, 3);

  return (
    <div className="fade-in">
      <div className="hero-gradient grid-bg" style={{ padding: '80px 0 60px', position: 'relative', overflow: 'hidden' }}>
        {[...Array(6)].map((_, i) => (
          <div key={i} className="particle" style={{
            width: 4 + i * 2 + 'px', height: 4 + i * 2 + 'px',
            left: 10 + i * 15 + '%', top: 20 + i * 10 + '%',
            animationDelay: i * 0.5 + 's', opacity: 0.15 + i * 0.05
          }} />
        ))}
        <div className="page-container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: 640 }}>
            <div className="badge badge-blue" style={{ marginBottom: 16 }}>🚀 New Arrivals Available</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,5vw,52px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 16, letterSpacing: '-0.5px' }}>
              Power Your Next<br />
              <span style={{ background: 'linear-gradient(135deg,#0090ff,#00e5ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Electronics Project
              </span>
            </h1>
            <p style={{ fontSize: 17, color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
              Premium Arduino boards, sensors, modules & components. Everything you need to build, prototype, and innovate.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button className="btn btn-primary btn-lg" onClick={() => go('products')}>🛍️ Shop Now</button>
              <button className="btn btn-outline btn-lg" onClick={() => go('about')}>Learn More →</button>
            </div>
            <div style={{ display: 'flex', gap: 32, marginTop: 40, flexWrap: 'wrap' }}>
              {[['500+', 'Products'], ['10K+', 'Orders Shipped'], ['4.8★', 'Avg Rating']].map(([n, l]) => (
                <div key={l}>
                  <div className="stat-number" style={{ fontSize: 22 }}>{n}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="page-container" style={{ padding: '24px 20px' }}>
        <div className="promo-banner" style={{ borderRadius: 16, padding: '32px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: 3, color: 'var(--blue-bright)', textTransform: 'uppercase', marginBottom: 8 }}>Limited Time Offer</div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Arduino Starter Kit Bundle</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>Complete beginner package • 30+ components • 15 project guide</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 16 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--accent-cyan)' }}>₱1,850</span>
              <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: 16 }}>₱2,500</span>
              <span className="badge badge-orange">SAVE 26%</span>
            </div>
          </div>
          <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 72 }}>📦</div>
            <button className="btn btn-primary" onClick={() => go('product', state.products.find(p => p.id === 16))}>
              Get Bundle →
            </button>
          </div>
        </div>
      </div>

      <div className="section page-container">
        <h2 className="section-title" style={{ marginBottom: 24 }}>Shop by Category</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
          {CATEGORY_LIST.map(cat => (
            <div key={cat.name} className="card" style={{ padding: 20, textAlign: 'center', cursor: 'pointer' }}
              onClick={() => dispatch({ type: 'SET_PAGE', page: 'products', data: { category: cat.name } })}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>{cat.emoji}</div>
              <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4 }}>{cat.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{cat.count} items</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section page-container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <h2 className="section-title">Featured Products</h2>
          <button className="btn btn-ghost btn-sm" onClick={() => go('products')}>View All →</button>
        </div>
        <div className="product-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      <div className="section page-container">
        <h2 className="section-title" style={{ marginBottom: 24 }}>Best Sellers 🏆</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {topSellers.map((p, i) => (
            <div key={p.id} className="card" style={{ padding: 20, display: 'flex', gap: 16, alignItems: 'center', cursor: 'pointer' }}
              onClick={() => go('product', p)}>
              <div style={{ width: 48, height: 48, background: 'var(--bg-elevated)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                {p.emoji}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{p.reviews} reviews</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--blue-bright)' }}>{fmt(p.price)}</div>
              </div>
              <div className="badge badge-blue" style={{ flexShrink: 0 }}>#{i + 1}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section page-container">
        <h2 className="section-title" style={{ marginBottom: 24, textAlign: 'center' }}>Why Choose TechBits?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16 }}>
          {[
            { emoji: '🚚', title: 'Fast Shipping', desc: 'Orders processed within 24 hours. Nationwide delivery via trusted couriers.' },
            { emoji: '✅', title: 'Genuine Products', desc: '100% authentic components from verified manufacturers and distributors.' },
            { emoji: '🛠️', title: 'Technical Support', desc: 'Expert team ready to help with your projects and component selection.' },
            { emoji: '🔄', title: 'Easy Returns', desc: '7-day return policy for defective or damaged items. No questions asked.' },
          ].map(f => (
            <div key={f.title} className="card" style={{ padding: 24 }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.emoji}</div>
              <div style={{ fontWeight: 600, marginBottom: 8 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}