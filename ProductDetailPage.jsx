import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import { useToast } from '../hooks/useToast';
import ProductCard from '../components/ProductCard';
import { fmt, stars, getStockBadge } from '../utils/helpers';

export default function ProductDetailPage() {
  const { state, dispatch } = useApp();
  const go = useNavigate();
  const toast = useToast();
  const product = state.pageData;
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [hoverStar, setHoverStar] = useState(0);

  if (!product) { go('products'); return null; }

  const reviews = state.reviews[product.id] || [];
  const related = state.products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const stockBadge = getStockBadge(product.stock);

  const addToCart = () => {
    dispatch({ type: 'ADD_TO_CART', product, qty });
    toast.success('Added to cart!', `${qty}x ${product.name}`);
  };

  const submitReview = () => {
    if (!state.user) { toast.warning('Login required', 'Please log in to leave a review.'); return; }
    if (!reviewText.trim()) { toast.warning('Write something', 'Please add a comment to your review.'); return; }
    dispatch({
      type: 'ADD_REVIEW', productId: product.id, review: {
        user: state.user.name, rating: reviewRating, comment: reviewText,
        date: new Date().toLocaleDateString()
      }
    });
    setReviewText(''); setReviewRating(5);
    toast.success('Review submitted!', 'Thanks for your feedback.');
  };

  return (
    <div className="fade-in page-container section">
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 24, fontSize: 13, color: 'var(--text-muted)' }}>
        <span style={{ cursor: 'pointer', color: 'var(--blue-primary)' }} onClick={() => go('home')}>Home</span> /
        <span style={{ cursor: 'pointer', color: 'var(--blue-primary)' }} onClick={() => go('products')}>Products</span> /
        <span>{product.name}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginBottom: 48 }} id="prod-detail-grid">
        <style>{`@media(max-width:768px){#prod-detail-grid{grid-template-columns:1fr!important}}`}</style>
        <div>
          <div className="prod-img-wrap" style={{ height: 360, borderRadius: 16, fontSize: 120 }}>
            <div style={{ fontSize: 100 }}>{product.emoji}</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginTop: 12 }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="prod-img-wrap" style={{ height: 72, fontSize: 28, opacity: i === 0 ? 1 : 0.5, border: i === 0 ? '2px solid var(--blue-primary)' : '1px solid var(--border)', cursor: 'pointer' }}>
                {product.emoji}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
            <span className="badge badge-blue">{product.category}</span>
            <span className="badge badge-green" style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}>SKU: {product.sku}</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, marginBottom: 12 }}>{product.name}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <span className="stars">{stars(product.rating)}</span>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{product.rating} ({product.reviews} reviews)</span>
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: 'var(--blue-bright)', fontWeight: 800, marginBottom: 20 }}>{fmt(product.price)}</div>
          <div style={{ background: 'var(--bg-elevated)', borderRadius: 12, padding: 16, marginBottom: 20 }}>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{product.desc}</div>
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>Key Specs</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {product.specs.map(s => (
                <span key={s} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 10px', fontSize: 12, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
            <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Availability:</span>
            <span className={`badge ${stockBadge.class}`}>
              {product.stock > 0 ? `✓ In Stock (${product.stock} units)` : '✗ Out of Stock'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="qty-display">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
            </div>
            <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={addToCart} disabled={product.stock === 0}>
              🛒 Add to Cart
            </button>
            <button className="btn btn-ghost" onClick={() => dispatch({ type: 'TOGGLE_WISHLIST', id: product.id })}>
              {state.wishlist.includes(product.id) ? '❤️' : '🤍'}
            </button>
          </div>
          <div style={{ display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap' }}>
            {['🚚 Free shipping ₱999+', '🔒 Secure payment', '📦 Same-day processing'].map(t => (
              <span key={t} style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="tabs">
        {['description', 'specifications', 'reviews'].map(t => (
          <div key={t} className={`tab${activeTab === t ? ' active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)} {t === 'reviews' && `(${reviews.length})`}
          </div>
        ))}
      </div>

      {activeTab === 'description' && (
        <div style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: 15 }}>{product.desc}</div>
      )}
      {activeTab === 'specifications' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
          {product.specs.map((s, i) => (
            <div key={i} style={{ background: 'var(--bg-elevated)', borderRadius: 8, padding: '12px 16px', border: '1px solid var(--border)', fontSize: 14, fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{s}</div>
          ))}
        </div>
      )}
      {activeTab === 'reviews' && (
        <div>
          {reviews.length > 0 ? reviews.map((r, i) => (
            <div key={i} style={{ background: 'var(--bg-elevated)', borderRadius: 10, padding: 16, marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>👤 {r.user}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{r.date}</div>
              </div>
              <div className="stars" style={{ marginBottom: 8 }}>{stars(r.rating)}</div>
              <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{r.comment}</div>
            </div>
          )) : <div style={{ color: 'var(--text-muted)', padding: '24px 0' }}>No reviews yet. Be the first to review!</div>}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: 20, marginTop: 24 }}>
            <div style={{ fontWeight: 600, marginBottom: 16 }}>Write a Review</div>
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 }}>Your Rating</div>
              <div style={{ display: 'flex', gap: 4 }}>
                {[1, 2, 3, 4, 5].map(s => (
                  <span key={s} className={`star-input${(hoverStar || reviewRating) >= s ? ' lit' : ''}`}
                    onMouseEnter={() => setHoverStar(s)} onMouseLeave={() => setHoverStar(0)}
                    onClick={() => setReviewRating(s)}>★</span>
                ))}
              </div>
            </div>
            <textarea className="input" value={reviewText} onChange={e => setReviewText(e.target.value)}
              placeholder="Share your experience with this product..." rows={3}
              style={{ resize: 'vertical', marginBottom: 12 }} />
            <button className="btn btn-primary btn-sm" onClick={submitReview}>Submit Review</button>
          </div>
        </div>
      )}

      {related.length > 0 && (
        <div style={{ marginTop: 48 }}>
          <h2 className="section-title" style={{ marginBottom: 20 }}>Related Products</h2>
          <div className="product-grid">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}