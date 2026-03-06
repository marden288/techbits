import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { state } = useApp();
  const go = useNavigate();
  const wishItems = state.products.filter(p => state.wishlist.includes(p.id));

  return (
    <div className="fade-in page-container section">
      <h1 className="section-title" style={{ marginBottom: 24 }}>Wishlist ❤️</h1>
      {wishItems.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🤍</div>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>Your wishlist is empty</div>
          <button className="btn btn-primary" onClick={() => go('products')}>Browse Products</button>
        </div>
      ) : (
        <div className="product-grid">
          {wishItems.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}