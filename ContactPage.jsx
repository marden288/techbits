import { useState } from 'react';
import { useToast } from '../hooks/useToast';

const CONTACT_INFO = [
  { emoji: '📍', label: 'Address', value: '123 Techno St, Baliuag, Bulacan 3006' },
  { emoji: '📞', label: 'Phone', value: '+63 917 123 4567' },
  { emoji: '📧', label: 'Email', value: 'support@techbits.ph' },
  { emoji: '🕐', label: 'Business Hours', value: 'Mon-Sat: 8AM - 6PM' },
];

export default function ContactPage() {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (!form.name || !form.email || !form.message) {
      toast.warning('Fill required fields', 'Please complete the form.');
      return;
    }
    toast.success('Message sent!', "We'll get back to you within 24 hours.", 4000);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="fade-in page-container section">
      <h1 className="section-title" style={{ marginBottom: 8 }}>Contact Us</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 40 }}>Have a question? We'd love to hear from you.</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }} id="contact-grid">
        <style>{`@media(max-width:768px){#contact-grid{grid-template-columns:1fr!important}}`}</style>
        <div>
          {CONTACT_INFO.map(c => (
            <div key={c.label} style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
              <div style={{ width: 44, height: 44, background: 'var(--bg-elevated)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                {c.emoji}
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: 1, marginBottom: 2 }}>
                  {c.label.toUpperCase()}
                </div>
                <div style={{ fontWeight: 500 }}>{c.value}</div>
              </div>
            </div>
          ))}
          <div style={{ background: 'var(--bg-elevated)', borderRadius: 12, height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border)' }}>
            <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🗺️</div>
              <div style={{ fontSize: 13 }}>Baliuag, Bulacan</div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Name *</label>
            <input className="input" value={form.name} onChange={e => upd('name', e.target.value)} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Email *</label>
            <input className="input" type="email" value={form.email} onChange={e => upd('email', e.target.value)} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Subject</label>
            <input className="input" value={form.subject} onChange={e => upd('subject', e.target.value)} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Message *</label>
            <textarea className="input" rows={4} value={form.message} onChange={e => upd('message', e.target.value)} style={{ resize: 'vertical' }} />
          </div>
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={submit}>
            Send Message 📨
          </button>
        </div>
      </div>
    </div>
  );
}