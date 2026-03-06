import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import { useToast } from '../hooks/useToast';

export default function LoginPage() {
  const { dispatch } = useApp();
  const go = useNavigate();
  const toast = useToast();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = () => {
    if (mode === 'login') {
      if (!form.email || !form.password) { toast.warning('Missing fields', 'Enter your email and password.'); return; }
      const isAdmin = form.email.includes('admin');
      dispatch({ type: 'LOGIN', user: { name: isAdmin ? 'Admin User' : 'Customer User', email: form.email }, isAdmin });
      toast.success('Welcome back!', `Logged in as ${form.email}`);
      go(isAdmin ? 'admin' : 'home');
    } else {
      if (!form.name || !form.email || !form.password) { toast.warning('Missing fields', 'Please fill all required fields.'); return; }
      if (form.password !== form.confirm) { toast.error('Passwords do not match', 'Please re-enter your password.'); return; }
      dispatch({ type: 'LOGIN', user: { name: form.name, email: form.email }, isAdmin: false });
      toast.success('Account created!', 'Welcome to TechBits!');
      go('home');
    }
  };

  return (
    <div className="fade-in grid-bg" style={{ minHeight: 'calc(100vh - 64px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div style={{ width: '100%', maxWidth: 420 }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, background: 'linear-gradient(135deg,#0090ff,#00c3ff)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, margin: '0 auto 12px' }}>⚡</div>
          <div className="logo-text" style={{ fontSize: 22, marginBottom: 4 }}>TECHBITS</div>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>Electronics & Components Store</div>
        </div>
        <div className="card neon-card" style={{ padding: 32 }}>
          <div className="tabs" style={{ marginBottom: 24 }}>
            <div className={`tab${mode === 'login' ? ' active' : ''}`} style={{ flex: 1, textAlign: 'center' }} onClick={() => setMode('login')}>Sign In</div>
            <div className={`tab${mode === 'register' ? ' active' : ''}`} style={{ flex: 1, textAlign: 'center' }} onClick={() => setMode('register')}>Register</div>
          </div>
          {mode === 'register' && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Full Name *</label>
              <input className="input" placeholder="Juan dela Cruz" value={form.name} onChange={e => upd('name', e.target.value)} />
            </div>
          )}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Email Address *</label>
            <input className="input" type="email" placeholder="you@email.com" value={form.email} onChange={e => upd('email', e.target.value)} />
          </div>
          <div style={{ marginBottom: 16, position: 'relative' }}>
            <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Password *</label>
            <input className="input" type={showPass ? 'text' : 'password'} placeholder="••••••••" value={form.password} onChange={e => upd('password', e.target.value)} style={{ paddingRight: 44 }} />
            <button onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: 24, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 14 }}>
              {showPass ? '🙈' : '👁️'}
            </button>
          </div>
          {mode === 'register' && (
            <div style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Confirm Password *</label>
              <input className="input" type="password" placeholder="••••••••" value={form.confirm} onChange={e => upd('confirm', e.target.value)} />
            </div>
          )}
          <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 14, fontSize: 15, marginBottom: 16 }} onClick={submit}>
            {mode === 'login' ? '🔐 Sign In' : '🚀 Create Account'}
          </button>
          {mode === 'login' && (
            <div style={{ background: 'var(--bg-elevated)', borderRadius: 8, padding: 12, fontSize: 12, color: 'var(--text-muted)' }}>
              <div style={{ marginBottom: 4 }}>💡 <strong style={{ color: 'var(--text-secondary)' }}>Demo accounts:</strong></div>
              <div>Customer: any@email.com / any password</div>
              <div>Admin: admin@techbits.com / any password</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}