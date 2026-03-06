import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import { fmt } from '../utils/helpers';

export default function CartPage() {
  const { state, dispatch } = useApp();
  const go = useNavigate();

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  if (state.cart.length === 0) return (
    <div className="fade-in page-container section" style={{ textAlign: 'center', padding: '80px 20px' }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>🛒</div>
      <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: 8 }}>Your cart is empty</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>Add some awesome electronics to get started!</p>
      <button className="btn btn-primary btn-lg" onClick={() => go('products')}>Browse Products</button>
    </div>
  );

  return (
    <div className="fade-in page-container section">
      <h1 className="section-title" style={{ marginBottom: 24 }}>Shopping Cart ({state.cart.length} items)</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }} id="cart-grid">
        <style>{`@media(max-width:768px){#cart-grid{grid-template-columns:1fr!important}}`}</style>
        <div>
          {state.cart.map(item => (
            <div key={item.id} className="card" style={{ padding: 16, marginBottom: 12, display: 'flex', gap: 16, alignItems: 'center' }}>
              <div style={{ width: 64, height: 64, background: 'var(--bg-elevated)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, flexShrink: 0, cursor: 'pointer' }}
                onClick={() => go('product', item)}>{item.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14, cursor: 'pointer', marginBottom: 4 }} onClick={() => go('product', item)}>{item.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{item.category}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <div className="qty-control">
                    <button className="qty-btn" onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty - 1 })}>−</button>
                    <span className="qty-display">{item.qty}</span>
                    <button className="qty-btn" onClick={() => dispatch({ type: 'UPDATE_QTY', id: item.id, qty: item.qty + 1 })}>+</button>
                  </div>
                  <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => dispatch({ type: 'REMOVE_FROM_CART', id: item.id })}>
                    🗑️ Remove
                  </button>
                </div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, color: 'var(--blue-bright)', fontWeight: 700 }}>{fmt(item.price * item.qty)}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{fmt(item.price)} each</div>
              </div>
            </div>
          ))}
          <button className="btn btn-ghost btn-sm" style={{ color: 'var(--danger)' }} onClick={() => dispatch({ type: 'CLEAR_CART' })}>
            🗑️ Clear Cart
          </button>
        </div>
        <div>
          <div className="card" style={{ padding: 20, position: 'sticky', top: 80 }}>
            <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, fontFamily: 'var(--font-display)', letterSpacing: 1 }}>ORDER SUMMARY</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
              {state.cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)' }}>
                  <span>{item.name} × {item.qty}</span>
                  <span>{fmt(item.price * item.qty)}</span>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>
              <span>Subtotal</span><span>{fmt(subtotal)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? 'var(--success)' : 'inherit' }}>
                {shipping === 0 ? 'FREE' : fmt(shipping)}
              </span>
            </div>
            {shipping > 0 && (
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 8 }}>
                Add {fmt(999 - subtotal)} more for free shipping
              </div>
            )}
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 16, marginBottom: 20 }}>
              <span>Total</span>
              <span style={{ color: 'var(--blue-bright)', fontFamily: 'var(--font-display)' }}>{fmt(total)}</span>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 14 }} onClick={() => go('checkout')}>
              Proceed to Checkout →
            </button>
            <button className="btn btn-ghost btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} onClick={() => go('products')}>
              ← Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}