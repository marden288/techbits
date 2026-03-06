import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import { useToast } from '../hooks/useToast';
import { fmt, stars, getStockBadge } from '../utils/helpers';

export default function ProductCard({ product }) {
  const { state, dispatch } = useApp();
  const go = useNavigate();
  const toast = useToast();
  const inWishlist = state.wishlist.includes(product.id);
  const stockBadge = getStockBadge(product.stock);

  const addToCart = (e) => {
    e.stopPropagation();
    dispatch({ type: 'ADD_TO_CART', product });
    toast.success('Added to cart!', `${product.name} added to your cart.`);
  };

  const toggleWish = (e) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_WISHLIST', id: product.id });
  };

  return (
    <div className="card fade-in" style={{ overflow: 'hidden', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
      onClick={() => go('product', product)}>
      <div className="prod-img-wrap" style={{ margin: 16, marginBottom: 0, height: 160, borderRadius: 10 }}>
        <div className="prod-emoji">{product.emoji}</div>
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
          <span className="badge badge-blue" style={{ fontSize: 10 }}>{product.category}</span>
          <button onClick={toggleWish} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: inWishlist ? 'var(--danger)' : 'var(--text-muted)', transition: 'all 0.2s' }}>
            {inWishlist ? '❤️' : '🤍'}
          </button>
        </div>
        <div style={{ fontWeight: 600, fontSize: 15, lineHeight: 1.3 }}>{product.name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          <span className="stars" style={{ fontSize: 12 }}>{stars(product.rating)}</span> ({product.reviews})
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 8 }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--blue-bright)', fontWeight: 700 }}>
            {fmt(product.price)}
          </div>
          <span className={`badge ${stockBadge.class}`}>{stockBadge.label}</span>
        </div>
        <button className="btn btn-primary btn-sm" style={{ width: '100%', marginTop: 8, justifyContent: 'center' }}
          onClick={addToCart} disabled={product.stock === 0}>
          🛒 Add to Cart
        </button>
      </div>
    </div>
  );
}