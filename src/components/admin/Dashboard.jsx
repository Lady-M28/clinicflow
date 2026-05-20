import StatCard from '../shared/StatCard';
import StatusBadge from '../shared/StatusBadge';

const patientsIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>;
const apptIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>;
const queueIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 12h6M9 8h6M9 16h4"/><rect x="3" y="3" width="18" height="18" rx="2"/></svg>;
const userIcon = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M4 20v-2a8 8 0 0 1 16 0v2"/></svg>;

export default function Dashboard({ data }) {
  const { patients, appointments, queue, users } = data;
  const todayAppts = appointments.filter(a => a.date === '2026-05-20');
  const activeQueue = queue.filter(q => q.status !== 'completed');

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.statsGrid}>
        <StatCard label="Total Patients" value={patients.length} sub={`${patients.filter(p=>p.status==='active').length} active`} accent="#2dd4bf" icon={patientsIcon} />
        <StatCard label="Today's Appointments" value={todayAppts.length} sub={`${todayAppts.filter(a=>a.status==='confirmed').length} confirmed`} accent="#60a5fa" icon={apptIcon} />
        <StatCard label="In Queue" value={activeQueue.length} sub={`${queue.filter(q=>q.priority==='urgent').length} urgent`} accent="#f59e0b" icon={queueIcon} />
        <StatCard label="Active Staff" value={users.filter(u=>u.status==='active').length} sub={`${users.filter(u=>u.role==='doctor'&&u.status==='active').length} doctors`} accent="#a78bfa" icon={userIcon} />
      </div>

      <div style={styles.twoCol}>
        <div style={styles.panel}>
          <div style={styles.panelHead}>
            <h2 style={styles.panelTitle}>Today's Appointments</h2>
            <span style={styles.panelCount}>{todayAppts.length}</span>
          </div>
          <div style={styles.apptList}>
            {todayAppts.map(a => (
              <div key={a.id} style={styles.apptRow}>
                <div style={styles.apptTime}>{a.time}</div>
                <div style={styles.apptInfo}>
                  <div style={styles.apptPatient}>{a.patient}</div>
                  <div style={styles.apptMeta}>{a.doctor} · {a.type}</div>
                </div>
                <StatusBadge status={a.status} />
              </div>
            ))}
          </div>
        </div>

        <div style={styles.panel}>
          <div style={styles.panelHead}>
            <h2 style={styles.panelTitle}>Live Queue</h2>
            <span style={styles.panelCount}>{activeQueue.length}</span>
          </div>
          <div style={styles.apptList}>
            {queue.map(q => (
              <div key={q.id} style={styles.apptRow}>
                <div style={styles.queueNum}>
                  <span style={{ color: q.priority === 'urgent' ? 'var(--red)' : 'var(--text-2)', fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                    {q.priority === 'urgent' ? '!' : '#'}
                  </span>
                </div>
                <div style={styles.apptInfo}>
                  <div style={styles.apptPatient}>{q.patient}</div>
                  <div style={styles.apptMeta}>{q.doctor} · {q.waitTime}m wait</div>
                </div>
                <StatusBadge status={q.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: 24 },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 },
  twoCol: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  panel: { background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' },
  panelHead: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '16px 20px', borderBottom: '1px solid var(--border)',
  },
  panelTitle: { fontSize: 14, fontWeight: 600 },
  panelCount: {
    background: 'var(--teal-bg)', color: 'var(--teal)', border: '1px solid var(--teal-border)',
    borderRadius: 12, padding: '2px 10px', fontSize: 12, fontWeight: 600,
  },
  apptList: { padding: '8px 0' },
  apptRow: {
    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 20px',
    borderBottom: '1px solid var(--border)',
  },
  apptTime: { fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--teal)', width: 40, flexShrink: 0 },
  queueNum: { width: 20, flexShrink: 0, display: 'flex', alignItems: 'center' },
  apptInfo: { flex: 1, minWidth: 0 },
  apptPatient: { fontSize: 13.5, fontWeight: 500, marginBottom: 1 },
  apptMeta: { fontSize: 11.5, color: 'var(--text-3)' },
};
