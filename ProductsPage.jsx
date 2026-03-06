import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import ProductCard from '../components/ProductCard';
import { CATEGORIES } from '../data/products';
import { fmt, stars } from '../utils/helpers';

export default function ProductsPage() {
  const { state, dispatch } = useApp();
  const go = useNavigate();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(state.pageData?.category || 'All');
  const [sort, setSort] = useState('default');
  const [maxPrice, setMaxPrice] = useState(2000);
  const [viewMode, setViewMode] = useState('grid');

  let filtered = state.products.filter(p => {
    const matchCat = category === 'All' || p.category === category;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase());
    const matchPrice = p.price <= maxPrice;
    return matchCat && matchSearch && matchPrice;
  });

  if (sort === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sort === 'rating') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  if (sort === 'popular') filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  return (
    <div className="fade-in page-container section">
      <h1 className="section-title" style={{ marginBottom: 8 }}>All Products</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14 }}>{filtered.length} products found</p>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 20 }}>
        <div style={{ position: 'relative', flex: '1 1 220px' }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', pointerEvents: 'none' }}>🔍</span>
          <input className="input" placeholder="Search products..." value={search}
            onChange={e => setSearch(e.target.value)} style={{ paddingLeft: 38 }} />
        </div>
        <select className="input" value={sort} onChange={e => setSort(e.target.value)} style={{ flex: '0 0 180px' }}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
          <option value="popular">Most Popular</option>
        </select>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          <button className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setViewMode('grid')}>⊞</button>
          <button className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setViewMode('list')}>☰</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {CATEGORIES.map(c => (
          <div key={c} className={`cat-pill${category === c ? ' active' : ''}`} onClick={() => setCategory(c)}>{c}</div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, background: 'var(--bg-card)', borderRadius: 10, padding: '10px 16px', border: '1px solid var(--border)' }}>
        <span style={{ fontSize: 13, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>Max Price:</span>
        <input type="range" min={50} max={2000} step={50} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)}
          style={{ flex: 1, accentColor: 'var(--blue-primary)' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--blue-bright)', minWidth: 60, textAlign: 'right' }}>{fmt(maxPrice)}</span>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>No products found</div>
          <div style={{ fontSize: 14 }}>Try adjusting your search or filters</div>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="product-grid">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map(p => <ProductListItem key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}

function ProductListItem({ product }) {
  const { dispatch } = useApp();
  const go = useNavigate();
  return (
    <div className="card" style={{ padding: 16, display: 'flex', gap: 16, alignItems: 'center', cursor: 'pointer' }}
      onClick={() => go('product', product)}>
      <div style={{ width: 64, height: 64, background: 'var(--bg-elevated)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0 }}>
        {product.emoji}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{product.name}</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginBottom: 4 }}>{product.desc.slice(0, 100)}...</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-blue">{product.category}</span>
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{stars(product.rating)} ({product.reviews})</span>
        </div>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--blue-bright)', marginBottom: 8 }}>{fmt(product.price)}</div>
        <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); dispatch({ type: 'ADD_TO_CART', product }); }}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}