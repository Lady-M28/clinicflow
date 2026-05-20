const viewTitles = {
  dashboard: 'Dashboard',
  patients: 'Patients',
  appointments: 'Appointments',
  queue: 'Live Queue',
  users: 'User Management',
  audit: 'Audit Logs',
  schedule: 'My Schedule',
};

export default function TopBar({ view, role }) {
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <header style={styles.bar}>
      <div style={styles.left}>
        <h1 style={styles.title}>{viewTitles[view] || view}</h1>
        <span style={styles.breadcrumb}>{roleLabel(role)} · {dateStr}</span>
      </div>
      <div style={styles.right}>
        <div style={styles.timeBadge}>
          <span style={styles.dot} />
          <span style={styles.timeText}>{timeStr}</span>
        </div>
      </div>
    </header>
  );
}

function roleLabel(role) {
  return role === 'admin' ? 'Administrator' : role === 'doctor' ? 'Doctor Portal' : 'Staff Portal';
}

const styles = {
  bar: {
    height: 56, background: 'var(--bg-2)', borderBottom: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 28px', position: 'sticky', top: 0, zIndex: 10,
  },
  left: { display: 'flex', flexDirection: 'column', gap: 2 },
  title: { fontSize: 15, fontWeight: 600, color: 'var(--text)' },
  breadcrumb: { fontSize: 11, color: 'var(--text-3)', letterSpacing: '0.03em' },
  right: { display: 'flex', alignItems: 'center', gap: 12 },
  timeBadge: {
    display: 'flex', alignItems: 'center', gap: 7,
    background: 'var(--bg-3)', border: '1px solid var(--border)',
    padding: '5px 12px', borderRadius: 20,
  },
  dot: { width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 6px var(--green)' },
  timeText: { fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-2)' },
};
