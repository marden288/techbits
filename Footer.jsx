import { useNavigate } from '../hooks/useNavigate';

const FOOTER_COLS = [
  { title: 'Quick Links', links: ['Home', 'Products', 'About', 'Contact'] },
  { title: 'Categories', links: ['Arduino Boards', 'Sensors', 'Modules', 'LCD Displays'] },
  { title: 'Support', links: ['Track Order', 'Returns', 'FAQ', 'Technical Support'] },
];

export default function Footer() {
  const go = useNavigate();

  return (
    <footer style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border)', padding: '48px 0 24px', marginTop: 48 }}>
      <div className="page-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 32, marginBottom: 32 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#0090ff,#00c3ff)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚡</div>
              <span className="logo-text" style={{ fontSize: 16 }}>TECHBITS</span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>
              Your trusted electronics components supplier in the Philippines.
            </p>
          </div>
          {FOOTER_COLS.map(col => (
            <div key={col.title}>
              <div style={{ fontWeight: 700, fontSize: 12, fontFamily: 'var(--font-mono)', letterSpacing: 2, color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: 12 }}>
                {col.title}
              </div>
              {col.links.map(l => (
                <div key={l} style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 6, cursor: 'pointer', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--blue-primary)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
                  {l}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="divider" />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, fontSize: 12, color: 'var(--text-muted)' }}>
          <span>© 2024 TechBits Philippines. All rights reserved.</span>
          <span>Made with ⚡ for Makers & Engineers</span>
        </div>
      </div>
    </footer>
  );
}