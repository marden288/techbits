import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import { useToast } from '../hooks/useToast';
import { fmt, stars, getStatusStyle } from '../utils/helpers';
import { CATEGORIES } from '../data/products';

const MONTHLY_SALES = [
  { month: 'Jul', sales: 45000 }, { month: 'Aug', sales: 62000 },
  { month: 'Sep', sales: 38000 }, { month: 'Oct', sales: 75000 },
  { month: 'Nov', sales: 89000 }, { month: 'Dec', sales: 110000 },
];

const NAV_ITEMS = [
  { id: 'overview', icon: '📊', label: 'Overview' },
  { id: 'products', icon: '📦', label: 'Products' },
  { id: 'orders', icon: '🛒', label: 'Orders' },
  { id: 'customers', icon: '👥', label: 'Customers' },
  { id: 'add-product', icon: '➕', label: 'Add Product' },
];

export default function AdminDashboard() {
  const { state, dispatch } = useApp();
  const go = useNavigate();
  const toast = useToast();
  const [adminPage, setAdminPage] = useState('overview');
  const [editProduct, setEditProduct] = useState(null);
  const [productForm, setProductForm] = useState({ name: '', category: 'Arduino Boards', price: '', stock: '', emoji: '🔵', desc: '', sku: '' });

  if (!state.isAdmin) {
    return (
      <div className="fade-in page-container section" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <h2 style={{ marginBottom: 8 }}>Admin Access Required</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Log in with an admin account to access the dashboard.</p>
        <button className="btn btn-primary" onClick={() => go('login')}>Login as Admin</button>
      </div>
    );
  }

  const totalRevenue = state.orders.reduce((s, o) => s + o.total, 0);
  const maxSale = Math.max(...MONTHLY_SALES.map(m => m.sales));
  const upd = (k, v) => setProductForm(f => ({ ...f, [k]: v }));

  const saveProduct = () => {
    if (!productForm.name || !productForm.price || !productForm.stock) {
      toast.warning('Fill required fields', 'Name, price, and stock are required.');
      return;
    }
    if (editProduct) {
      dispatch({ type: 'UPDATE_PRODUCT', product: { ...editProduct, ...productForm, price: +productForm.price, stock: +productForm.stock, rating: editProduct.rating || 4.5, reviews: editProduct.reviews || 0, specs: editProduct.specs || [] } });
      toast.success('Product updated', 'Changes saved successfully.');
    } else {
      dispatch({ type: 'ADD_PRODUCT', product: { ...productForm, price: +productForm.price, stock: +productForm.stock, rating: 4.5, reviews: 0, specs: [] } });
      toast.success('Product added', 'New product created.');
    }
    setEditProduct(null);
    setProductForm({ name: '', category: 'Arduino Boards', price: '', stock: '', emoji: '🔵', desc: '', sku: '' });
    setAdminPage('products');
  };

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
      <div className="admin-sidebar hide-mobile">
        <div style={{ padding: '16px 16px 8px', fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)', letterSpacing: 2, textTransform: 'uppercase' }}>Admin Panel</div>
        {NAV_ITEMS.map(item => (
          <div key={item.id} className={`admin-nav-item${adminPage === item.id ? ' active' : ''}`} onClick={() => setAdminPage(item.id)}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>{item.label}
          </div>
        ))}
      </div>

      <div style={{ flex: 1, padding: '24px', overflow: 'auto' }}>
        <div className="hide-desktop" style={{ display: 'flex', gap: 4, overflowX: 'auto', marginBottom: 20, paddingBottom: 4 }}>
          {NAV_ITEMS.map(item => (
            <button key={item.id} className={`btn btn-sm ${adminPage === item.id ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setAdminPage(item.id)} style={{ whiteSpace: 'nowrap' }}>
              {item.icon} {item.label}
            </button>
          ))}
        </div>

        {adminPage === 'overview' && (
          <div className="fade-in">
            <h2 className="section-title" style={{ marginBottom: 24 }}>Dashboard Overview</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
              {[
                { label: 'Total Revenue', value: fmt(totalRevenue), icon: '💰', color: 'var(--success)' },
                { label: 'Total Orders', value: state.orders.length, icon: '📦', color: 'var(--blue-primary)' },
                { label: 'Products', value: state.products.length, icon: '🔧', color: 'var(--accent-cyan)' },
                { label: 'Pending Orders', value: state.orders.filter(o => o.status === 'Pending').length, icon: '⏳', color: 'var(--warning)' },
              ].map(stat => (
                <div key={stat.label} className="card" style={{ padding: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: 1, textTransform: 'uppercase' }}>{stat.label}</div>
                    <span style={{ fontSize: 20 }}>{stat.icon}</span>
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: 24, marginBottom: 24 }}>
              <div style={{ fontWeight: 700, marginBottom: 20, fontFamily: 'var(--font-display)', letterSpacing: 1, fontSize: 14, color: 'var(--text-secondary)' }}>MONTHLY SALES (₱)</div>
              <div className="bar-chart">
                {MONTHLY_SALES.map(m => (
                  <div key={m.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{(m.sales / 1000).toFixed(0)}k</div>
                    <div className="bar" style={{ width: '100%', height: `${(m.sales / maxSale) * 100}px`, background: m.month === 'Dec' ? 'linear-gradient(180deg,var(--accent-cyan),var(--blue-primary))' : 'linear-gradient(180deg,var(--blue-bright),var(--blue-primary))' }} />
                    <div className="bar-label">{m.month}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card" style={{ padding: 24 }}>
              <div style={{ fontWeight: 700, marginBottom: 16, fontFamily: 'var(--font-display)', letterSpacing: 1, fontSize: 14, color: 'var(--text-secondary)' }}>ORDER STATUS BREAKDOWN</div>
              {['Pending', 'Processing', 'Shipped', 'Delivered'].map(status => {
                const count = state.orders.filter(o => o.status === status).length;
                const pct = (count / state.orders.length) * 100 || 0;
                const sc = getStatusStyle(status);
                return (
                  <div key={status} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
                      <span style={{ color: sc.color, fontWeight: 600 }}>{status}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{count} orders ({pct.toFixed(0)}%)</span>
                    </div>
                    <div className="progress">
                      <div className="progress-fill" style={{ width: `${pct}%`, background: sc.color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {adminPage === 'products' && (
          <div className="fade-in">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
              <h2 className="section-title">Products</h2>
              <button className="btn btn-primary btn-sm" onClick={() => { setEditProduct(null); setProductForm({ name: '', category: 'Arduino Boards', price: '', stock: '', emoji: '🔵', desc: '', sku: '' }); setAdminPage('add-product'); }}>+ Add Product</button>
            </div>
            <div className="card table-wrap">
              <table>
                <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Actions</th></tr></thead>
                <tbody>
                  {state.products.map(p => (
                    <tr key={p.id}>
                      <td>
                        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                          <span style={{ fontSize: 20 }}>{p.emoji}</span>
                          <div>
                            <div style={{ fontWeight: 500, fontSize: 13 }}>{p.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{p.sku}</div>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge badge-blue" style={{ fontSize: 10 }}>{p.category}</span></td>
                      <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--blue-bright)' }}>{fmt(p.price)}</td>
                      <td><span className={`badge ${p.stock > 10 ? 'badge-green' : p.stock > 0 ? 'badge-yellow' : 'badge-red'}`}>{p.stock}</span></td>
                      <td><span className="stars" style={{ fontSize: 11 }}>{stars(p.rating)}</span></td>
                      <td>
                        <div style={{ display: 'flex', gap: 6 }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => { setEditProduct(p); setProductForm({ name: p.name, category: p.category, price: p.price, stock: p.stock, emoji: p.emoji, desc: p.desc, sku: p.sku }); setAdminPage('add-product'); }}>✏️</button>
                          <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => { dispatch({ type: 'DELETE_PRODUCT', id: p.id }); toast.info('Deleted', 'Product removed.'); }}>🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {adminPage === 'orders' && (
          <div className="fade-in">
            <h2 className="section-title" style={{ marginBottom: 24 }}>Orders Management</h2>
            <div className="card table-wrap">
              <table>
                <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Payment</th><th>Status</th><th>Update</th></tr></thead>
                <tbody>
                  {state.orders.map(order => {
                    const sc = getStatusStyle(order.status);
                    return (
                      <tr key={order.id}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--blue-bright)' }}>{order.id}</td>
                        <td><div style={{ fontSize: 13, fontWeight: 500 }}>{order.customer}</div><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{order.date}</div></td>
                        <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{order.items.length} item(s)</td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{fmt(order.total)}</td>
                        <td style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{order.payment}</td>
                        <td><span style={{ padding: '3px 10px', borderRadius: 99, fontSize: 11, fontWeight: 600, background: sc.bg, color: sc.color }}>{order.status}</span></td>
                        <td>
                          <select className="input" value={order.status}
                            onChange={e => dispatch({ type: 'UPDATE_ORDER_STATUS', id: order.id, status: e.target.value })}
                            style={{ padding: '4px 8px', fontSize: 11, width: 120 }}>
                            {['Pending', 'Processing', 'Shipped', 'Delivered'].map(s => <option key={s}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {adminPage === 'customers' && (
          <div className="fade-in">
            <h2 className="section-title" style={{ marginBottom: 24 }}>Customer Overview</h2>
            <div className="card table-wrap">
              <table>
                <thead><tr><th>Customer</th><th>Email</th><th>Orders</th><th>Total Spent</th><th>Last Order</th></tr></thead>
                <tbody>
                  {Object.values(state.orders.reduce((acc, o) => {
                    if (!acc[o.email]) acc[o.email] = { name: o.customer, email: o.email, orders: 0, spent: 0, last: '' };
                    acc[o.email].orders++;
                    acc[o.email].spent += o.total;
                    acc[o.email].last = o.date;
                    return acc;
                  }, {})).map(c => (
                    <tr key={c.email}>
                      <td style={{ fontWeight: 500 }}>{c.name}</td>
                      <td style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{c.email}</td>
                      <td><span className="badge badge-blue">{c.orders}</span></td>
                      <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--success)', fontWeight: 600 }}>{fmt(c.spent)}</td>
                      <td style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{c.last}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {adminPage === 'add-product' && (
          <div className="fade-in">
            <h2 className="section-title" style={{ marginBottom: 24 }}>{editProduct ? 'Edit Product' : 'Add New Product'}</h2>
            <div className="card" style={{ padding: 24, maxWidth: 640 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Product Name *</label>
                  <input className="input" value={productForm.name} onChange={e => upd('name', e.target.value)} placeholder="e.g. Arduino Uno R3" />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Category *</label>
                  <select className="input" value={productForm.category} onChange={e => upd('category', e.target.value)}>
                    {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>SKU</label>
                  <input className="input" value={productForm.sku} onChange={e => upd('sku', e.target.value)} placeholder="ARD-UNO-R3" />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Price (₱) *</label>
                  <input className="input" type="number" value={productForm.price} onChange={e => upd('price', e.target.value)} placeholder="450" />
                </div>
                <div>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Stock Quantity *</label>
                  <input className="input" type="number" value={productForm.stock} onChange={e => upd('stock', e.target.value)} placeholder="100" />
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 6 }}>Emoji Icon</label>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {['🔵','🟢','⚡','📡','📻','👁️','💨','🌡️','🔌','📱','🔷','📶','🖥️','⬛','📲','📦','🎁','🔗'].map(e => (
                      <span key={e} style={{ cursor: 'pointer', fontSize: 20, padding: 4, borderRadius: 6, background: productForm.emoji === e ? 'var(--blue-subtle)' : 'transparent', border: `1px solid ${productForm.emoji === e ? 'var(--blue-primary)' : 'transparent'}` }}
                        onClick={() => upd('emoji', e)}>{e}</span>
                    ))}
                  </div>
                </div>
                <div style={{ gridColumn: '1/-1' }}>
                  <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Description</label>
                  <textarea className="input" rows={3} value={productForm.desc} onChange={e => upd('desc', e.target.value)} placeholder="Product description..." style={{ resize: 'vertical' }} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-ghost" onClick={() => setAdminPage('products')}>Cancel</button>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={saveProduct}>
                  {editProduct ? '💾 Save Changes' : '➕ Add Product'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}