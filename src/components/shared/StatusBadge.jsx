const configs = {
  // appointment statuses
  confirmed:    { label: 'Confirmed',    color: 'var(--blue)',   bg: 'var(--blue-bg)' },
  pending:      { label: 'Pending',      color: 'var(--amber)',  bg: 'var(--amber-bg)' },
  'checked-in': { label: 'Checked In',  color: 'var(--teal)',   bg: 'var(--teal-bg)' },
  'in-progress':{ label: 'In Progress', color: 'var(--purple)', bg: 'var(--purple-bg)' },
  completed:    { label: 'Completed',   color: 'var(--green)',  bg: 'var(--green-bg)' },
  cancelled:    { label: 'Cancelled',   color: 'var(--red)',    bg: 'var(--red-bg)' },
  // patient / user statuses
  active:       { label: 'Active',      color: 'var(--green)',  bg: 'var(--green-bg)' },
  inactive:     { label: 'Inactive',    color: 'var(--text-3)', bg: 'var(--surface)' },
  // queue statuses
  waiting:         { label: 'Waiting',         color: 'var(--amber)',  bg: 'var(--amber-bg)' },
  'with-doctor':   { label: 'With Doctor',     color: 'var(--teal)',   bg: 'var(--teal-bg)' },
  'in-consultation':{ label: 'In Consultation',color: 'var(--purple)', bg: 'var(--purple-bg)' },
  // priority
  normal:  { label: 'Normal', color: 'var(--text-2)', bg: 'var(--surface)' },
  urgent:  { label: 'Urgent', color: 'var(--red)',    bg: 'var(--red-bg)' },
  // roles
  admin:   { label: 'Admin',   color: 'var(--purple)', bg: 'var(--purple-bg)' },
  doctor:  { label: 'Doctor',  color: 'var(--teal)',   bg: 'var(--teal-bg)' },
  staff:   { label: 'Staff',   color: 'var(--amber)',  bg: 'var(--amber-bg)' },
};

export default function StatusBadge({ status }) {
  const cfg = configs[status] || { label: status, color: 'var(--text-2)', bg: 'var(--surface)' };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 9px', borderRadius: 12, fontSize: 11.5,
      fontWeight: 500, color: cfg.color, background: cfg.bg,
      letterSpacing: '0.02em', whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.color, flexShrink: 0 }} />
      {cfg.label}
    </span>
  );
}
