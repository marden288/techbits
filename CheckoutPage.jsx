import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import { useToast } from '../hooks/useToast';
import { fmt } from '../utils/helpers';

export default function CheckoutPage() {
  const { state, dispatch } = useApp();
  const go = useNavigate();
  const toast = useToast();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    firstName: state.user?.name?.split(' ')[0] || '',
    lastName: state.user?.name?.split(' ')[1] || '',
    email: state.user?.email || '',
    phone: '', address: '', city: '', province: '', zip: '',
    payment: 'cod', gcashNum: '', bankName: ''
  });
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const placeOrder = () => {
    const id = 'ORD-' + Date.now().toString().slice(-6);
    setOrderId(id);
    dispatch({
      type: 'ADD_ORDER', order: {
        id, customer: `${form.firstName} ${form.lastName}`,
        email: form.email, phone: form.phone,
        items: state.cart.map(i => ({ ...i })),
        total, status: 'Pending',
        date: new Date().toLocaleDateString(),
        address: `${form.address}, ${form.city}, ${form.province}`,
        payment: form.payment === 'cod' ? 'Cash on Delivery' : form.payment === 'gcash' ? 'GCash' : 'Bank Transfer'
      }
    });
    dispatch({ type: 'CLEAR_CART' });
    toast.success('Order Placed! 🎉', `Order ${id} confirmed. Thank you!`, 5000);
    setPlaced(true);
  };

  if (placed) return (
    <div className="fade-in page-container section" style={{ textAlign: 'center', maxWidth: 480, margin: '0 auto' }}>
      <div style={{ fontSize: 72, marginBottom: 16, animation: 'float 3s ease-in-out infinite' }}>🎉</div>
      <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: 8, color: 'var(--success)' }}>Order Confirmed!</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 8 }}>Your order has been placed successfully.</p>
      <div style={{ background: 'var(--bg-elevated)', borderRadius: 12, padding: 20, marginBottom: 24 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, color: 'var(--blue-bright)', fontWeight: 700, marginBottom: 4 }}>{orderId}</div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Order ID — save this for tracking</div>
        <div className="divider" />
        <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Total: <strong style={{ color: 'var(--text-primary)' }}>{fmt(total)}</strong></div>
        <div style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Payment: <strong style={{ color: 'var(--text-primary)' }}>{form.payment === 'cod' ? 'Cash on Delivery' : form.payment === 'gcash' ? 'GCash' : 'Bank Transfer'}</strong></div>
      </div>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="btn btn-primary" onClick={() => go('orders')}>Track Order</button>
        <button className="btn btn-outline" onClick={() => go('products')}>Continue Shopping</button>
      </div>
    </div>
  );

  return (
    <div className="fade-in page-container section">
      <h1 className="section-title" style={{ marginBottom: 24 }}>Checkout</h1>
      <div className="checkout-steps">
        {['Cart', 'Information', 'Payment', 'Review'].map((s, i) => (
          <div key={s} className={`cs${step === i + 1 ? ' active' : step > i + 1 ? ' done' : ''}`}
            onClick={() => step > i + 1 && setStep(i + 1)}>
            {i + 1}. {s}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }} id="checkout-grid">
        <style>{`@media(max-width:768px){#checkout-grid{grid-template-columns:1fr!important}}`}</style>
        <div>
          {step === 1 && (
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ marginBottom: 20, fontFamily: 'var(--font-display)', letterSpacing: 1, fontSize: 14, color: 'var(--text-secondary)' }}>CONTACT INFORMATION</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                <div><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>First Name *</label><input className="input" value={form.firstName} onChange={e => upd('firstName', e.target.value)} /></div>
                <div><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Last Name *</label><input className="input" value={form.lastName} onChange={e => upd('lastName', e.target.value)} /></div>
              </div>
              <div style={{ marginBottom: 12 }}><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Email Address *</label><input className="input" type="email" value={form.email} onChange={e => upd('email', e.target.value)} /></div>
              <div style={{ marginBottom: 20 }}><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Phone Number *</label><input className="input" type="tel" placeholder="09XX XXX XXXX" value={form.phone} onChange={e => upd('phone', e.target.value)} /></div>
              <h3 style={{ marginBottom: 16, fontFamily: 'var(--font-display)', letterSpacing: 1, fontSize: 14, color: 'var(--text-secondary)' }}>SHIPPING ADDRESS</h3>
              <div style={{ marginBottom: 12 }}><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Street Address *</label><input className="input" placeholder="House/Unit No., Street Name" value={form.address} onChange={e => upd('address', e.target.value)} /></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 20 }}>
                <div><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>City *</label><input className="input" value={form.city} onChange={e => upd('city', e.target.value)} /></div>
                <div><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Province *</label><input className="input" value={form.province} onChange={e => upd('province', e.target.value)} /></div>
                <div><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>ZIP Code</label><input className="input" value={form.zip} onChange={e => upd('zip', e.target.value)} /></div>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => { if (!form.firstName || !form.email || !form.address) { toast.warning('Fill required fields', 'Please complete all required fields.'); return; } setStep(2); }}>
                Continue to Payment →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ marginBottom: 20, fontFamily: 'var(--font-display)', letterSpacing: 1, fontSize: 14, color: 'var(--text-secondary)' }}>PAYMENT METHOD</h3>
              {[
                { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when your order arrives' },
                { id: 'gcash', label: 'GCash', icon: '📱', desc: 'Send payment via GCash mobile wallet' },
                { id: 'bank', label: 'Bank Transfer', icon: '🏦', desc: 'Direct bank transfer / online banking' },
              ].map(pm => (
                <div key={pm.id} className="card" style={{ padding: 16, marginBottom: 12, cursor: 'pointer', border: `1px solid ${form.payment === pm.id ? 'var(--blue-primary)' : 'var(--border)'}`, background: form.payment === pm.id ? 'var(--blue-subtle)' : 'var(--bg-elevated)' }}
                  onClick={() => upd('payment', pm.id)}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 24 }}>{pm.icon}</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{pm.label}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{pm.desc}</div>
                    </div>
                    {form.payment === pm.id && <span style={{ marginLeft: 'auto', color: 'var(--blue-primary)', fontSize: 20 }}>✓</span>}
                  </div>
                </div>
              ))}
              {form.payment === 'gcash' && (
                <div style={{ marginTop: 12 }}><label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>GCash Number</label><input className="input" placeholder="09XX XXX XXXX" value={form.gcashNum} onChange={e => upd('gcashNum', e.target.value)} /></div>
              )}
              {form.payment === 'bank' && (
                <div style={{ marginTop: 12, background: 'var(--bg-elevated)', borderRadius: 10, padding: 16, fontSize: 13, color: 'var(--text-secondary)' }}>
                  <div style={{ marginBottom: 8, fontWeight: 600, color: 'var(--text-primary)' }}>Bank Transfer Details:</div>
                  <div>Bank: BDO Unibank</div>
                  <div>Account Name: TechBits Philippines</div>
                  <div style={{ fontFamily: 'var(--font-mono)' }}>Account Number: 0012-3456-7890</div>
                </div>
              )}
              <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
                <button className="btn btn-ghost" onClick={() => setStep(1)}>← Back</button>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => setStep(3)}>Review Order →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ marginBottom: 20, fontFamily: 'var(--font-display)', letterSpacing: 1, fontSize: 14, color: 'var(--text-secondary)' }}>REVIEW YOUR ORDER</h3>
              <div style={{ background: 'var(--bg-elevated)', borderRadius: 10, padding: 16, marginBottom: 16 }}>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8, fontFamily: 'var(--font-mono)', letterSpacing: 1, textTransform: 'uppercase' }}>Shipping To</div>
                <div style={{ fontWeight: 600 }}>{form.firstName} {form.lastName}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{form.address}, {form.city}, {form.province}</div>
                <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{form.email} · {form.phone}</div>
              </div>
              {state.cart.map(item => (
                <div key={item.id} style={{ display: 'flex', gap: 12, alignItems: 'center', paddingBottom: 12, borderBottom: '1px solid var(--border)', marginBottom: 12 }}>
                  <span style={{ fontSize: 20 }}>{item.emoji}</span>
                  <div style={{ flex: 1 }}><div style={{ fontWeight: 500, fontSize: 13 }}>{item.name}</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Qty: {item.qty}</div></div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{fmt(item.price * item.qty)}</div>
                </div>
              ))}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)' }}><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-secondary)' }}><span>Shipping</span><span style={{ color: shipping === 0 ? 'var(--success)' : 'inherit' }}>{shipping === 0 ? 'FREE' : fmt(shipping)}</span></div>
                <div className="divider" />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 16 }}><span>Total</span><span style={{ color: 'var(--blue-bright)', fontFamily: 'var(--font-display)' }}>{fmt(total)}</span></div>
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button className="btn btn-ghost" onClick={() => setStep(2)}>← Back</button>
                <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={placeOrder}>🎉 Place Order</button>
              </div>
            </div>
          )}
        </div>

        <div className="card" style={{ padding: 20, alignSelf: 'start', position: 'sticky', top: 80 }}>
          <div style={{ fontWeight: 700, fontSize: 13, fontFamily: 'var(--font-display)', letterSpacing: 1, marginBottom: 16, color: 'var(--text-secondary)' }}>YOUR CART</div>
          {state.cart.map(item => (
            <div key={item.id} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 20 }}>{item.emoji}</span>
              <div style={{ flex: 1, fontSize: 12 }}><div style={{ fontWeight: 500 }}>{item.name}</div><div style={{ color: 'var(--text-muted)' }}>×{item.qty}</div></div>
              <div style={{ fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-mono)' }}>{fmt(item.price * item.qty)}</div>
            </div>
          ))}
          <div className="divider" />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>Total</span><span style={{ color: 'var(--blue-bright)', fontFamily: 'var(--font-display)' }}>{fmt(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}