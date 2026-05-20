import { useState } from 'react';

const icons = {
  dashboard: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  ),
  patients: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.87"/>
    </svg>
  ),
  appointments: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>
    </svg>
  ),
  queue: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M9 12h6M9 8h6M9 16h4"/><rect x="3" y="3" width="18" height="18" rx="2"/>
    </svg>
  ),
  users: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="4"/><path d="M4 20v-2a8 8 0 0 1 16 0v2"/>
    </svg>
  ),
  audit: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/>
    </svg>
  ),
  schedule: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/>
    </svg>
  ),
};

export default function Sidebar({ role, activeView, setView, user, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = {
    admin: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
      { id: 'patients', label: 'Patients', icon: 'patients' },
      { id: 'appointments', label: 'Appointments', icon: 'appointments' },
      { id: 'queue', label: 'Queue', icon: 'queue' },
      { id: 'users', label: 'Users', icon: 'users' },
      { id: 'audit', label: 'Audit Logs', icon: 'audit' },
    ],
    staff: [
      { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
      { id: 'patients', label: 'Patients', icon: 'patients' },
      { id: 'appointments', label: 'Appointments', icon: 'appointments' },
      { id: 'queue', label: 'Queue', icon: 'queue' },
    ],
    doctor: [
      { id: 'schedule', label: 'My Schedule', icon: 'schedule' },
      { id: 'queue', label: 'My Queue', icon: 'queue' },
    ],
  };

  const items = navItems[role] || [];

  return (
    <aside style={{ ...styles.sidebar, width: collapsed ? 64 : 220 }}>
      <div style={styles.top}>
        <div style={styles.logoRow}>
          <div style={styles.logoMark}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" stroke="var(--teal)" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M12 12v8M12 12L2 7M12 12l10-5" stroke="var(--teal)" strokeWidth="1.5"/>
            </svg>
          </div>
          {!collapsed && <span style={styles.logoText}>ClinicFlow</span>}
        </div>
        <button style={styles.collapseBtn} onClick={() => setCollapsed(c => !c)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {collapsed
              ? <path d="M9 18l6-6-6-6"/>
              : <path d="M15 18l-6-6 6-6"/>
            }
          </svg>
        </button>
      </div>

      <nav style={styles.nav}>
        {items.map(item => {
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              style={{ ...styles.navItem, ...(active ? styles.navActive : {}) }}
              onClick={() => setView(item.id)}
              title={collapsed ? item.label : ''}
            >
              <span style={{ ...styles.navIcon, color: active ? 'var(--teal)' : 'var(--text-2)' }}>
                {icons[item.icon]}
              </span>
              {!collapsed && (
                <span style={{ color: active ? 'var(--text)' : 'var(--text-2)', fontWeight: active ? 500 : 400 }}>
                  {item.label}
                </span>
              )}
              {active && !collapsed && <span style={styles.activePip} />}
            </button>
          );
        })}
      </nav>

      <div style={styles.userSection}>
        <div style={styles.avatar}>{user.name[0]}</div>
        {!collapsed && (
          <div style={styles.userInfo}>
            <div style={styles.userName}>{user.name}</div>
            <div style={styles.userRole}>{user.role}</div>
          </div>
        )}
        {!collapsed && (
          <button style={styles.logoutBtn} onClick={onLogout} title="Sign out">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        )}
      </div>
    </aside>
  );
}

const styles = {
  sidebar: {
    background: 'var(--bg-2)', borderRight: '1px solid var(--border)',
    display: 'flex', flexDirection: 'column', height: '100vh',
    position: 'sticky', top: 0, flexShrink: 0, transition: 'width 0.2s ease',
    overflow: 'hidden',
  },
  top: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '20px 16px 16px', borderBottom: '1px solid var(--border)',
  },
  logoRow: { display: 'flex', alignItems: 'center', gap: 10, overflow: 'hidden' },
  logoMark: {
    width: 30, height: 30, background: 'var(--teal-bg)', border: '1px solid var(--teal-border)',
    borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  logoText: { fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600, whiteSpace: 'nowrap' },
  collapseBtn: {
    background: 'none', color: 'var(--text-3)', padding: 4, borderRadius: 4,
    display: 'flex', alignItems: 'center',
  },
  nav: { flex: 1, padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: 2 },
  navItem: {
    display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px',
    borderRadius: 'var(--radius)', background: 'none', color: 'var(--text-2)',
    fontSize: 13.5, cursor: 'pointer', position: 'relative', transition: 'background 0.15s',
    whiteSpace: 'nowrap', overflow: 'hidden',
  },
  navActive: { background: 'var(--teal-bg)' },
  navIcon: { flexShrink: 0, display: 'flex' },
  activePip: {
    position: 'absolute', right: 10, width: 5, height: 5,
    borderRadius: '50%', background: 'var(--teal)',
  },
  userSection: {
    padding: '12px 12px 16px', borderTop: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', gap: 10,
  },
  avatar: {
    width: 32, height: 32, borderRadius: '50%', background: 'var(--teal-bg)',
    border: '1px solid var(--teal-border)', color: 'var(--teal)', fontWeight: 600,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0,
  },
  userInfo: { flex: 1, overflow: 'hidden' },
  userName: { fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  userRole: { fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em' },
  logoutBtn: {
    background: 'none', color: 'var(--text-3)', padding: 6, borderRadius: 6,
    display: 'flex', alignItems: 'center', transition: 'color 0.15s',
  },
};
