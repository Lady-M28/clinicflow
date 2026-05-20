export default function StatCard({ label, value, sub, accent, icon }) {
  return (
    <div style={{ ...styles.card, borderColor: accent ? `${accent}33` : 'var(--border)' }}>
      <div style={styles.top}>
        <span style={styles.label}>{label}</span>
        {icon && (
          <div style={{ ...styles.iconBox, background: accent ? `${accent}14` : 'var(--teal-bg)', color: accent || 'var(--teal)' }}>
            {icon}
          </div>
        )}
      </div>
      <div style={{ ...styles.value, color: accent || 'var(--text)' }}>{value}</div>
      {sub && <div style={styles.sub}>{sub}</div>}
      {accent && <div style={{ ...styles.glow, background: accent }} />}
    </div>
  );
}

const styles = {
  card: {
    background: 'var(--bg-2)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', padding: '20px 22px',
    position: 'relative', overflow: 'hidden',
  },
  top: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  label: { fontSize: 12, color: 'var(--text-2)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.07em' },
  iconBox: { width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  value: { fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em', fontFamily: 'var(--font-display)' },
  sub: { fontSize: 12, color: 'var(--text-3)', marginTop: 4 },
  glow: {
    position: 'absolute', right: -20, bottom: -20,
    width: 80, height: 80, borderRadius: '50%',
    opacity: 0.06, filter: 'blur(20px)',
    pointerEvents: 'none',
  },
};
