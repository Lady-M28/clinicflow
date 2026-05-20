import StatusBadge from '../shared/StatusBadge';

export default function MyQueue({ data, doctorName }) {
  const myQueue = data.queue.filter(q => q.doctor === doctorName);
  const active = myQueue.filter(q => q.status !== 'completed');

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.header}>
        <div style={styles.headerStat}>
          <span style={styles.statNum}>{active.length}</span>
          <span style={styles.statLabel}>In My Queue</span>
        </div>
        <div style={styles.headerDivider} />
        <div style={styles.headerStat}>
          <span style={{ ...styles.statNum, color: 'var(--amber)' }}>
            {active.length > 0 ? Math.round(active.reduce((a, q) => a + q.waitTime, 0) / active.length) : 0}m
          </span>
          <span style={styles.statLabel}>Avg Wait</span>
        </div>
        <div style={styles.headerDivider} />
        <div style={styles.headerStat}>
          <span style={{ ...styles.statNum, color: 'var(--red)' }}>
            {myQueue.filter(q => q.priority === 'urgent').length}
          </span>
          <span style={styles.statLabel}>Urgent</span>
        </div>
      </div>

      <div style={styles.panel}>
        <div style={styles.panelHead}>
          <h2 style={styles.panelTitle}>My Patients</h2>
        </div>
        {myQueue.length === 0 ? (
          <div style={styles.empty}>No patients in your queue.</div>
        ) : myQueue.map(q => (
          <div key={q.id} style={styles.row}>
            {q.priority === 'urgent' && <div style={styles.urgentPip} />}
            <div style={styles.avatar}>{q.patient[0]}</div>
            <div style={styles.info}>
              <div style={styles.name}>{q.patient}</div>
              <div style={styles.meta}>Checked in {q.checkIn}{q.room ? ` · ${q.room}` : ''}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 14, color: q.waitTime > 20 ? 'var(--amber)' : 'var(--text-2)' }}>
                {q.waitTime}m
              </div>
              <div style={styles.waitLabel}>wait</div>
            </div>
            <StatusBadge status={q.status} />
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: 20 },
  header: { display: 'flex', alignItems: 'center', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '20px 32px' },
  headerStat: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 },
  statNum: { fontSize: 28, fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--teal)' },
  statLabel: { fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' },
  headerDivider: { width: 1, height: 40, background: 'var(--border)' },
  panel: { background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' },
  panelHead: { padding: '16px 20px', borderBottom: '1px solid var(--border)' },
  panelTitle: { fontSize: 14, fontWeight: 600 },
  row: { display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', borderBottom: '1px solid var(--border)', position: 'relative' },
  urgentPip: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: 'var(--red)', borderRadius: '3px 0 0 3px' },
  avatar: { width: 36, height: 36, borderRadius: '50%', background: 'var(--teal-bg)', border: '1px solid var(--teal-border)', color: 'var(--teal)', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 },
  info: { flex: 1 },
  name: { fontWeight: 500, fontSize: 14 },
  meta: { fontSize: 12, color: 'var(--text-3)' },
  waitLabel: { fontSize: 10, color: 'var(--text-3)' },
  empty: { padding: '32px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 },
};
