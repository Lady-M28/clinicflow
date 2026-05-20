import { useState } from 'react';
import Table from '../shared/Table';

export default function AuditLogs({ data }) {
  const [search, setSearch] = useState('');

  const filtered = data.auditLogs.filter(l =>
    l.user.toLowerCase().includes(search.toLowerCase()) ||
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.target.toLowerCase().includes(search.toLowerCase())
  );

  const actionColor = (action) => {
    if (action.includes('Created') || action.includes('Check-In')) return 'var(--green)';
    if (action.includes('Updated') || action.includes('Changed')) return 'var(--amber)';
    if (action.includes('Viewed')) return 'var(--blue)';
    return 'var(--text-2)';
  };

  const columns = [
    { key: 'id', label: 'ID', width: 70, render: v => <span style={mono}>{v}</span> },
    { key: 'timestamp', label: 'Timestamp', render: v => <span style={{ ...mono, color: 'var(--teal)', fontSize: 12 }}>{v}</span> },
    { key: 'user', label: 'User', render: v => <span style={{ fontWeight: 500 }}>{v}</span> },
    { key: 'action', label: 'Action', render: v => (
      <span style={{ ...actionBadge, color: actionColor(v), borderColor: `${actionColor(v)}33` }}>{v}</span>
    )},
    { key: 'target', label: 'Target', render: v => <span style={{ color: 'var(--text-2)', fontSize: 12.5 }}>{v}</span> },
    { key: 'ip', label: 'IP Address', render: v => <span style={mono}>{v}</span> },
  ];

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.notice}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        Audit logs are read-only. All user actions are recorded and tamper-proof.
      </div>
      <div style={styles.toolbar}>
        <div style={styles.searchWrap}>
          <svg style={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input style={styles.search} placeholder="Search logs…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <span style={styles.count}>{filtered.length} entries</span>
      </div>
      <Table columns={columns} rows={filtered} />
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: 16 },
  notice: {
    display: 'flex', alignItems: 'center', gap: 8, padding: '11px 14px',
    background: 'var(--blue-bg)', border: '1px solid rgba(96,165,250,0.2)',
    borderRadius: 'var(--radius)', color: 'var(--blue)', fontSize: 13,
  },
  toolbar: { display: 'flex', gap: 12, alignItems: 'center' },
  searchWrap: { flex: 1, position: 'relative' },
  searchIcon: { position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' },
  search: { width: '100%', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 14px 9px 36px', color: 'var(--text)', fontSize: 13.5 },
  count: { fontSize: 12, color: 'var(--text-3)', whiteSpace: 'nowrap' },
};
const mono = { fontFamily: 'var(--font-mono)', fontSize: 12 };
const actionBadge = { fontSize: 12, border: '1px solid', padding: '2px 8px', borderRadius: 4, fontWeight: 500 };
