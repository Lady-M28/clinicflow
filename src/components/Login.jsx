import { useState } from 'react';
import { loginAccounts } from '../data/initialData';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTimeout(() => {
      const account = loginAccounts.find(a => a.email === email && a.password === password);
      if (account) {
        onLogin(account);
      } else {
        setError('Invalid email or password.');
      }
      setLoading(false);
    }, 600);
  };

  const quickLogin = (account) => {
    setEmail(account.email);
    setPassword(account.password);
  };

  return (
    <div style={styles.page}>
      <div style={styles.backdrop} />
      <div style={styles.card} className="fade-in">
        <div style={styles.logoRow}>
          <div style={styles.logoIcon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="var(--teal)" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M12 12v8M12 12L2 7M12 12l10-5" stroke="var(--teal)" strokeWidth="1.5"/>
            </svg>
          </div>
          <span style={styles.logoText}>ClinicFlow</span>
        </div>

        <h1 style={styles.heading}>Welcome back</h1>
        <p style={styles.sub}>Sign in to your workspace</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@clinicflow.sn"
              style={styles.input}
              required
            />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={styles.input}
              required
            />
          </div>
          {error && <div style={styles.error}>{error}</div>}
          <button type="submit" style={styles.btn} disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div style={styles.divider}><span style={styles.dividerText}>Quick access</span></div>
        <div style={styles.quickList}>
          {loginAccounts.map(a => (
            <button key={a.email} style={styles.quickBtn} onClick={() => quickLogin(a)}>
              <span style={{ ...styles.roleDot, background: roleColor(a.role) }} />
              <span style={styles.quickName}>{a.name}</span>
              <span style={styles.quickRole}>{a.role}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function roleColor(r) {
  return r === 'admin' ? 'var(--purple)' : r === 'doctor' ? 'var(--teal)' : 'var(--amber)';
}

const styles = {
  page: {
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'var(--bg)', position: 'relative', overflow: 'hidden',
  },
  backdrop: {
    position: 'absolute', inset: 0,
    background: 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(45,212,191,0.12) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  card: {
    width: 400, background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 16, padding: '40px 36px', position: 'relative', zIndex: 1,
    boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(45,212,191,0.06)',
  },
  logoRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 },
  logoIcon: {
    width: 36, height: 36, background: 'var(--teal-bg)', border: '1px solid var(--teal-border)',
    borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  logoText: { fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, color: 'var(--text)' },
  heading: { fontSize: 22, fontWeight: 600, color: 'var(--text)', marginBottom: 4 },
  sub: { fontSize: 13, color: 'var(--text-2)', marginBottom: 28 },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 12, fontWeight: 500, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.06em' },
  input: {
    background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
    padding: '10px 14px', color: 'var(--text)', fontSize: 14,
    transition: 'border-color 0.15s',
  },
  error: {
    background: 'var(--red-bg)', border: '1px solid rgba(248,113,113,0.2)',
    borderRadius: 'var(--radius)', padding: '10px 14px', color: 'var(--red)', fontSize: 13,
  },
  btn: {
    background: 'var(--teal)', color: '#0d1117', fontWeight: 600, fontSize: 14,
    padding: '11px', borderRadius: 'var(--radius)', marginTop: 4,
    transition: 'opacity 0.15s, transform 0.1s',
  },
  divider: {
    position: 'relative', textAlign: 'center', margin: '24px 0 16px',
    borderTop: '1px solid var(--border)',
  },
  dividerText: {
    position: 'absolute', top: -9, left: '50%', transform: 'translateX(-50%)',
    background: 'var(--bg-2)', padding: '0 10px', fontSize: 11,
    color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.08em',
  },
  quickList: { display: 'flex', flexDirection: 'column', gap: 6 },
  quickBtn: {
    display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px',
    background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)',
    color: 'var(--text)', fontSize: 13, cursor: 'pointer', transition: 'border-color 0.15s',
    textAlign: 'left',
  },
  roleDot: { width: 7, height: 7, borderRadius: '50%', flexShrink: 0 },
  quickName: { flex: 1, fontWeight: 500 },
  quickRole: {
    fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase',
    letterSpacing: '0.06em', background: 'var(--surface)', padding: '2px 7px', borderRadius: 4,
  },
};
