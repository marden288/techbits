export default function AboutPage() {
  return (
    <div className="fade-in page-container section">
      <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>⚡</div>
        <h1 className="section-title" style={{ marginBottom: 16 }}>About TechBits</h1>
        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 24, fontSize: 16 }}>
          TechBits is your one-stop shop for electronic components, Arduino boards, sensors, and modules in the Philippines.
          We're passionate about making electronics accessible to makers, students, engineers, and hobbyists.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20, marginTop: 48 }}>
        {[
          { emoji: '🎯', title: 'Our Mission', desc: 'To make quality electronic components accessible and affordable to every Filipino maker, student, and engineer.' },
          { emoji: '🏆', title: 'Our Values', desc: 'We believe in quality, authenticity, and community. Every component we sell is tested and verified genuine.' },
          { emoji: '📍', title: 'Location', desc: 'Based in Baliuag, Bulacan. We serve customers nationwide through our reliable shipping partners.' },
          { emoji: '📞', title: 'Contact Us', desc: 'Available Monday to Saturday, 8AM to 6PM. Reach us via email, phone, or our social media channels.' },
        ].map(item => (
          <div key={item.title} className="card" style={{ padding: 24 }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{item.emoji}</div>
            <div style={{ fontWeight: 700, marginBottom: 8, fontFamily: 'var(--font-display)', fontSize: 14, letterSpacing: 1 }}>
              {item.title.toUpperCase()}
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item.desc}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 48 }}>
        <h2 className="section-title" style={{ marginBottom: 24, textAlign: 'center' }}>Our Team</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
          {[
            { name: 'Carlo Reyes', role: 'Founder & CEO', emoji: '👨‍💼' },
            { name: 'Ana Torres', role: 'Head of Operations', emoji: '👩‍💼' },
            { name: 'Mark Santos', role: 'Technical Lead', emoji: '👨‍🔬' },
            { name: 'Jess Lim', role: 'Customer Support', emoji: '👩‍💻' },
          ].map(member => (
            <div key={member.name} className="card" style={{ padding: 20, textAlign: 'center' }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>{member.emoji}</div>
              <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{member.name}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{member.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}