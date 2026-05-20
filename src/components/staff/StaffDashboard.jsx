import StatCard from '../shared/StatCard';
import StatusBadge from '../shared/StatusBadge';

export default function StaffDashboard({ data }) {
  const { patients, appointments, queue } = data;
  const todayAppts = appointments.filter(a => a.date === '2026-05-20');
  const waiting = queue.filter(q => q.status === 'waiting');

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.grid}>
        <StatCard label="Today's Appointments" value={todayAppts.length} sub="May 20, 2026" accent="#60a5fa" />
        <StatCard label="Waiting Patients" value={waiting.length} sub="Need attention" accent="#f59e0b" />
        <StatCard label="Total Patients" value={patients.length} accent="#2dd4bf" />
      </div>

      <div style={styles.panel}>
        <div style={styles.panelHead}>
          <h2 style={styles.panelTitle}>Patients Waiting</h2>
        </div>
        {waiting.length === 0 ? (
          <div style={styles.empty}>No patients currently waiting.</div>
        ) : waiting.map(q => (
          <div key={q.id} style={styles.row}>
            <div style={styles.avatar}>{q.patient[0]}</div>
            <div style={styles.info}>
              <div style={styles.name}>{q.patient}</div>
              <div style={styles.meta}>{q.doctor} · Checked in {q.checkIn}</div>
            </div>
            <div style={styles.wait}>{q.waitTime}m</div>
            <StatusBadge status={q.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: 20 },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 },
  panel: { background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' },
  panelHead: { padding: '16px 20px', borderBottom: '1px solid var(--border)' },
  panelTitle: { fontSize: 14, fontWeight: 600 },
  row: { display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', borderBottom: '1px solid var(--border)' },
  avatar: { width: 32, height: 32, borderRadius: '50%', background: 'var(--teal-bg)', border: '1px solid var(--teal-border)', color: 'var(--teal)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0 },
  info: { flex: 1 },
  name: { fontWeight: 500, fontSize: 14 },
  meta: { fontSize: 12, color: 'var(--text-3)' },
  wait: { fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--amber)' },
  empty: { padding: '32px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 },
};
