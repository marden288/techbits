import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import { fmt, stars, getStatusStyle } from '../utils/helpers';

const STATUS_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export default function OrdersPage() {
  const { state } = useApp();
  const go = useNavigate();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const userOrders = state.orders.slice(0, 10);

  return (
    <div className="fade-in page-container section">
      <h1 className="section-title" style={{ marginBottom: 24 }}>My Orders</h1>
      {userOrders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📦</div>
          <div style={{ fontWeight: 600, marginBottom: 8 }}>No orders yet</div>
          <button className="btn btn-primary" onClick={() => go('products')}>Start Shopping</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {userOrders.map(order => {
            const sc = getStatusStyle(order.status);
            return (
              <div key={order.id} className="card" style={{ padding: 20, cursor: 'pointer' }} onClick={() => setSelectedOrder(order)}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 700, color: 'var(--blue-bright)', marginBottom: 4 }}>{order.id}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{order.date} · {order.items.length} item(s) · {order.payment}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-display)', color: 'var(--text-primary)', fontWeight: 700 }}>{fmt(order.total)}</div>
                    <span style={{ padding: '4px 12px', borderRadius: 99, fontSize: 12, fontWeight: 600, background: sc.bg, color: sc.color }}>{order.status}</span>
                  </div>
                </div>
                <div style={{ marginTop: 12, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {order.items.map(item => (
                    <div key={item.id} style={{ background: 'var(--bg-elevated)', borderRadius: 8, padding: '6px 10px', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span>{item.emoji}</span><span>{item.name}</span><span style={{ color: 'var(--text-muted)' }}>×{item.qty}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedOrder && (
        <div className="modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div style={{ padding: 24, borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--blue-bright)', fontWeight: 700, fontSize: 16 }}>{selectedOrder.id}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>Placed on {selectedOrder.date}</div>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setSelectedOrder(null)}>✕</button>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: 1, textTransform: 'uppercase', marginBottom: 12 }}>Order Status</div>
                <div className="stepper">
                  {STATUS_STEPS.map((s, i) => {
                    const sc = getStatusStyle(selectedOrder.status);
                    const done = sc.step > i + 1;
                    const active = sc.step === i + 1;
                    return (
                      <div key={s} className={`step ${done ? 'done' : active ? 'active' : 'pending'}`}
                        style={{ flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                          {i > 0 && <div className="step-line" />}
                          <div className="step-circle">{done ? '✓' : i + 1}</div>
                          {i < 3 && <div className="step-line" />}
                        </div>
                        <div style={{ fontSize: 10, fontFamily: 'var(--font-mono)', color: done ? 'var(--success)' : active ? 'var(--blue-primary)' : 'var(--text-muted)', textAlign: 'center', letterSpacing: 0.5 }}>
                          {s.toUpperCase()}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div style={{ background: 'var(--bg-elevated)', borderRadius: 10, padding: 16, marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: 1, marginBottom: 8 }}>SHIPPING ADDRESS</div>
                <div style={{ fontSize: 13 }}>{selectedOrder.customer}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{selectedOrder.address}</div>
              </div>
              {selectedOrder.items.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 24 }}>{item.emoji}</span>
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 500, fontSize: 13 }}>{item.name}</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Qty: {item.qty}</div></div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: 13 }}>{fmt(item.price * item.qty)}</div>
                </div>
              ))}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, padding: '8px 0' }}>
                <span>Total</span>
                <span style={{ color: 'var(--blue-bright)', fontFamily: 'var(--font-display)' }}>{fmt(selectedOrder.total)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}