import StatusBadge from '../shared/StatusBadge';

export default function MySchedule({ data, doctorName }) {
  const myAppts = data.appointments.filter(a => a.doctor === doctorName);
  const today = myAppts.filter(a => a.date === '2026-05-20').sort((a, b) => a.time.localeCompare(b.time));
  const upcoming = myAppts.filter(a => a.date > '2026-05-20').sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.section}>
        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>Today — May 20</h2>
          <span style={styles.badge}>{today.length} appointments</span>
        </div>
        {today.length === 0 ? (
          <div style={styles.empty}>No appointments scheduled today.</div>
        ) : (
          <div style={styles.timeline}>
            {today.map((a, i) => (
              <div key={a.id} style={{ ...styles.apptCard, ...(a.status === 'in-progress' ? styles.active : {}) }}>
                <div style={styles.timeCol}>
                  <span style={styles.timeText}>{a.time}</span>
                  {i < today.length - 1 && <div style={styles.timeLine} />}
                </div>
                <div style={styles.apptBody}>
                  <div style={styles.apptTop}>
                    <span style={styles.apptPatient}>{a.patient}</span>
                    <StatusBadge status={a.status} />
                  </div>
                  <div style={styles.apptMeta}>{a.type}{a.notes ? ` · ${a.notes}` : ''}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={styles.section}>
        <div style={styles.sectionHead}>
          <h2 style={styles.sectionTitle}>Upcoming</h2>
          <span style={styles.badge}>{upcoming.length}</span>
        </div>
        <div style={styles.upcomingList}>
          {upcoming.map(a => (
            <div key={a.id} style={styles.upcomingRow}>
              <div style={styles.upcomingDate}>
                <span style={styles.upcomingDay}>{new Date(a.date).toLocaleDateString('en-GB', { weekday: 'short' })}</span>
                <span style={styles.upcomingDateNum}>{new Date(a.date).getDate()}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={styles.apptPatient}>{a.patient}</div>
                <div style={styles.apptMeta}>{a.time} · {a.type}</div>
              </div>
              <StatusBadge status={a.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: 28 },
  section: { background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' },
  sectionHead: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid var(--border)' },
  sectionTitle: { fontSize: 15, fontWeight: 600 },
  badge: { background: 'var(--teal-bg)', color: 'var(--teal)', border: '1px solid var(--teal-border)', borderRadius: 12, padding: '2px 10px', fontSize: 12, fontWeight: 600 },
  timeline: { padding: '16px 20px', display: 'flex', flexDirection: 'column' },
  apptCard: { display: 'flex', gap: 16, padding: '10px 0' },
  active: { background: 'var(--teal-bg)', margin: '0 -20px', padding: '10px 20px', borderRadius: 8 },
  timeCol: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: 48, flexShrink: 0 },
  timeText: { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--teal)', fontWeight: 500 },
  timeLine: { flex: 1, width: 1, background: 'var(--border)', minHeight: 20 },
  apptBody: { flex: 1, paddingBottom: 8 },
  apptTop: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 3 },
  apptPatient: { fontWeight: 500, fontSize: 14 },
  apptMeta: { fontSize: 12, color: 'var(--text-3)' },
  empty: { padding: '32px', textAlign: 'center', color: 'var(--text-3)', fontSize: 13 },
  upcomingList: { padding: '8px 0' },
  upcomingRow: { display: 'flex', alignItems: 'center', gap: 16, padding: '12px 20px', borderBottom: '1px solid var(--border)' },
  upcomingDate: { width: 44, height: 44, background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  upcomingDay: { fontSize: 9, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.06em' },
  upcomingDateNum: { fontSize: 18, fontWeight: 600, lineHeight: 1 },
};
