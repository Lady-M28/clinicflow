import { useState } from 'react';
import StatusBadge from '../shared/StatusBadge';

const QUEUE_STATUSES = ['waiting', 'with-doctor', 'in-consultation', 'completed'];

export default function QueueView({ data, setData }) {
  const updateQueueStatus = (id, status) => {
    setData(d => ({ ...d, queue: d.queue.map(q => q.id === id ? { ...q, status } : q) }));
  };

  const active = data.queue.filter(q => q.status !== 'completed');
  const done = data.queue.filter(q => q.status === 'completed');

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.header}>
        <div style={styles.stat}>
          <span style={styles.statNum}>{active.length}</span>
          <span style={styles.statLabel}>In Queue</span>
        </div>
        <div style={styles.divider} />
        <div style={styles.stat}>
          <span style={{ ...styles.statNum, color: 'var(--red)' }}>
            {data.queue.filter(q => q.priority === 'urgent').length}
          </span>
          <span style={styles.statLabel}>Urgent</span>
        </div>
        <div style={styles.divider} />
        <div style={styles.stat}>
          <span style={{ ...styles.statNum, color: 'var(--green)' }}>{done.length}</span>
          <span style={styles.statLabel}>Completed Today</span>
        </div>
        <div style={styles.divider} />
        <div style={styles.stat}>
          <span style={{ ...styles.statNum, color: 'var(--amber)' }}>
            {active.length > 0 ? Math.round(active.reduce((a, q) => a + q.waitTime, 0) / active.length) : 0}m
          </span>
          <span style={styles.statLabel}>Avg Wait</span>
        </div>
      </div>

      <div style={styles.queueGrid}>
        {data.queue.map(q => (
          <div key={q.id} style={{
            ...styles.qCard,
            borderColor: q.priority === 'urgent' ? 'rgba(248,113,113,0.3)' : 'var(--border)',
            background: q.status === 'completed' ? 'var(--bg-2)' : 'var(--bg-2)',
            opacity: q.status === 'completed' ? 0.6 : 1,
          }}>
            {q.priority === 'urgent' && (
              <div style={styles.urgentTag}>URGENT</div>
            )}
            <div style={styles.qTop}>
              <div style={styles.qAvatar}>{q.patient[0]}</div>
              <div>
                <div style={styles.qName}>{q.patient}</div>
                <div style={styles.qMeta}>{q.doctor}</div>
              </div>
            </div>
            <div style={styles.qDetails}>
              <div style={styles.qDetail}>
                <span style={styles.qDetailLabel}>Check-in</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{q.checkIn}</span>
              </div>
              <div style={styles.qDetail}>
                <span style={styles.qDetailLabel}>Wait</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: q.waitTime > 20 ? 'var(--amber)' : 'var(--text)' }}>
                  {q.waitTime}m
                </span>
              </div>
              {q.room && (
                <div style={styles.qDetail}>
                  <span style={styles.qDetailLabel}>Room</span>
                  <span style={{ fontSize: 12 }}>{q.room}</span>
                </div>
              )}
            </div>
            <div style={styles.qBottom}>
              <StatusBadge status={q.status} />
              {q.status !== 'completed' && (
                <select
                  style={selectStyle}
                  value={q.status}
                  onChange={e => updateQueueStatus(q.id, e.target.value)}
                >
                  {QUEUE_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: 24 },
  header: {
    display: 'flex', alignItems: 'center', gap: 0,
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', padding: '20px 28px',
  },
  stat: { flex: 1, display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'center' },
  statNum: { fontSize: 28, fontWeight: 600, fontFamily: 'var(--font-display)', color: 'var(--teal)' },
  statLabel: { fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' },
  divider: { width: 1, height: 40, background: 'var(--border)', flexShrink: 0 },
  queueGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 },
  qCard: {
    background: 'var(--bg-2)', border: '1px solid', borderRadius: 'var(--radius-lg)',
    padding: '16px', display: 'flex', flexDirection: 'column', gap: 14,
    position: 'relative', overflow: 'hidden', transition: 'opacity 0.2s',
  },
  urgentTag: {
    position: 'absolute', top: 0, right: 0,
    background: 'var(--red)', color: '#fff', fontSize: 9,
    fontWeight: 700, letterSpacing: '0.1em', padding: '3px 8px',
    borderBottomLeftRadius: 6,
  },
  qTop: { display: 'flex', alignItems: 'center', gap: 10 },
  qAvatar: {
    width: 36, height: 36, borderRadius: '50%', background: 'var(--teal-bg)',
    border: '1px solid var(--teal-border)', color: 'var(--teal)', fontWeight: 600,
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0,
  },
  qName: { fontWeight: 500, fontSize: 14 },
  qMeta: { fontSize: 11.5, color: 'var(--text-3)' },
  qDetails: { display: 'flex', gap: 16 },
  qDetail: { display: 'flex', flexDirection: 'column', gap: 2 },
  qDetailLabel: { fontSize: 10, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em' },
  qBottom: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
};
const selectStyle = { background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 6, padding: '5px 8px', fontSize: 12, cursor: 'pointer', color: 'var(--text-2)' };
