import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useNavigate } from '../hooks/useNavigate';
import { useToast } from '../hooks/useToast';

const NAV_LINKS = [
  { label: 'Home', page: 'home' },
  { label: 'Products', page: 'products' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export default function Navbar() {
  const { state, dispatch } = useApp();
  const go = useNavigate();
  const toast = useToast();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    setDropOpen(false);
    toast.info('Logged out', 'See you next time!');
    go('home');
  };

  return (
    <>
      <nav>
        <div className="page-container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }} onClick={() => go('home')}>
            <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg,#0090ff,#00c3ff)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>⚡</div>
            <span className="logo-text">TECHBITS</span>
          </div>
          <div className="hide-mobile" style={{ display: 'flex', gap: 4, marginLeft: 24, flex: 1 }}>
            {NAV_LINKS.map(l => (
              <div key={l.page} className={`nav-link${state.page === l.page ? ' active' : ''}`} onClick={() => go(l.page)}>
                {l.label}
              </div>
            ))}
            {state.isAdmin && (
              <div className={`nav-link${state.page === 'admin' ? ' active' : ''}`} onClick={() => go('admin')}>
                ⚙️ Admin
              </div>
            )}
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
            <button className="btn btn-ghost btn-sm" onClick={() => dispatch({ type: 'TOGGLE_DARK' })} style={{ padding: '7px 10px' }}>
              {state.darkMode ? '☀️' : '🌙'}
            </button>
            <button className="btn btn-ghost btn-sm" style={{ position: 'relative', padding: '7px 12px' }} onClick={() => go('cart')}>
              🛒 <span className="hide-mobile">Cart</span>
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
            {state.user ? (
              <div className="dropdown">
                <button className="btn btn-outline btn-sm" onClick={() => setDropOpen(!dropOpen)}>
                  👤 {state.user.name.split(' ')[0]} ▾
                </button>
                {dropOpen && (
                  <div className="dropdown-menu">
                    <div className="dropdown-item" onClick={() => { go('orders'); setDropOpen(false); }}>📦 My Orders</div>
                    <div className="dropdown-item" onClick={() => { go('wishlist'); setDropOpen(false); }}>❤️ Wishlist</div>
                    {state.isAdmin && (
                      <div className="dropdown-item" onClick={() => { go('admin'); setDropOpen(false); }}>⚙️ Admin Panel</div>
                    )}
                    <div className="divider" style={{ margin: '4px 0' }} />
                    <div className="dropdown-item" style={{ color: 'var(--danger)' }} onClick={handleLogout}>
                      🚪 Logout
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button className="btn btn-primary btn-sm" onClick={() => go('login')}>Login</button>
            )}
            <button className="btn btn-ghost btn-sm hide-desktop" onClick={() => setMenuOpen(!menuOpen)} style={{ padding: '7px 10px' }}>☰</button>
          </div>
        </div>
      </nav>
      {menuOpen && <div className="sidebar-overlay" onClick={() => setMenuOpen(false)} />}
      <div className={`sidebar hide-desktop${menuOpen ? ' open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
          <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#0090ff,#00c3ff)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚡</div>
          <span className="logo-text" style={{ fontSize: 16 }}>TECHBITS</span>
        </div>
        {NAV_LINKS.map(l => (
          <div key={l.page} className={`nav-link${state.page === l.page ? ' active' : ''}`}
            style={{ marginBottom: 4 }} onClick={() => { go(l.page); setMenuOpen(false); }}>
            {l.label}
          </div>
        ))}
        {state.isAdmin && (
          <div className={`nav-link${state.page === 'admin' ? ' active' : ''}`}
            onClick={() => { go('admin'); setMenuOpen(false); }}>
            ⚙️ Admin
          </div>
        )}
      </div>
    </>
  );
}