import { useState } from 'react';
import Table from '../shared/Table';
import StatusBadge from '../shared/StatusBadge';
import Modal from '../shared/Modal';

const STATUS_OPTIONS = ['confirmed', 'pending', 'checked-in', 'in-progress', 'completed', 'cancelled'];

export default function AppointmentsView({ data, setData }) {
  const [search, setSearch] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ patient: '', patientId: '', doctor: 'Dr. Ndiaye', date: '', time: '', type: 'Consultation', notes: '' });

  const filtered = data.appointments.filter(a => {
    const matchSearch = a.patient.toLowerCase().includes(search.toLowerCase()) || a.doctor.toLowerCase().includes(search.toLowerCase());
    const matchDate = !filterDate || a.date === filterDate;
    return matchSearch && matchDate;
  });

  const updateStatus = (id, status) => {
    setData(d => ({ ...d, appointments: d.appointments.map(a => a.id === id ? { ...a, status } : a) }));
  };

  const handleAdd = () => {
    const newA = {
      ...form,
      id: `A${String(data.appointments.length + 1).padStart(3, '0')}`,
      status: 'pending',
    };
    setData(d => ({ ...d, appointments: [...d.appointments, newA] }));
    setShowAdd(false);
  };

  const columns = [
    { key: 'id', label: 'ID', width: 70, render: v => <span style={mono}>{v}</span> },
    { key: 'patient', label: 'Patient', render: v => <span style={{ fontWeight: 500 }}>{v}</span> },
    { key: 'doctor', label: 'Doctor' },
    { key: 'date', label: 'Date', render: v => <span style={mono}>{v}</span> },
    { key: 'time', label: 'Time', render: v => <span style={mono}>{v}</span> },
    { key: 'type', label: 'Type', render: v => <span style={typeBadge}>{v}</span> },
    { key: 'status', label: 'Status', render: (v, row) => (
      <select
        value={v}
        style={{ ...selectStyle, color: 'var(--text-2)' }}
        onChange={e => updateStatus(row.id, e.target.value)}
      >
        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
    )},
    { key: 'notes', label: 'Notes', render: v => <span style={{ color: 'var(--text-3)', fontSize: 12 }}>{v || '—'}</span> },
  ];

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.toolbar}>
        <div style={styles.searchWrap}>
          <svg style={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input style={styles.search} placeholder="Search appointments…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <input type="date" style={{ ...styles.search, width: 160 }} value={filterDate} onChange={e => setFilterDate(e.target.value)} />
        <button style={styles.clearBtn} onClick={() => setFilterDate('')}>All Dates</button>
        <button style={styles.addBtn} onClick={() => setShowAdd(true)}>+ Schedule</button>
      </div>
      <span style={styles.count}>{filtered.length} appointment{filtered.length !== 1 ? 's' : ''}</span>
      <Table columns={columns} rows={filtered} />

      {showAdd && (
        <Modal title="Schedule Appointment" onClose={() => setShowAdd(false)}>
          <div style={formGrid}>
            <div style={formField}>
              <label style={formLabel}>Patient Name</label>
              <input style={inputStyle} value={form.patient} onChange={e => setForm(f => ({ ...f, patient: e.target.value }))} />
            </div>
            <div style={formField}>
              <label style={formLabel}>Doctor</label>
              <select style={inputStyle} value={form.doctor} onChange={e => setForm(f => ({ ...f, doctor: e.target.value }))}>
                {['Dr. Ndiaye','Dr. Fall','Dr. Diop'].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div style={formField}>
              <label style={formLabel}>Date</label>
              <input type="date" style={inputStyle} value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
            </div>
            <div style={formField}>
              <label style={formLabel}>Time</label>
              <input type="time" style={inputStyle} value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))} />
            </div>
            <div style={formField}>
              <label style={formLabel}>Type</label>
              <select style={inputStyle} value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                {['Consultation','Lab Results','Vaccination','Follow-up','Emergency'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ ...formField, gridColumn: 'span 2' }}>
              <label style={formLabel}>Notes</label>
              <input style={inputStyle} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button style={cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
            <button style={saveBtn} onClick={handleAdd}>Schedule</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: 16 },
  toolbar: { display: 'flex', gap: 12, alignItems: 'center' },
  searchWrap: { flex: 1, position: 'relative' },
  searchIcon: { position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' },
  search: { width: '100%', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 14px 9px 36px', color: 'var(--text)', fontSize: 13.5 },
  clearBtn: { background: 'var(--bg-3)', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '9px 14px', borderRadius: 'var(--radius)', fontSize: 13 },
  addBtn: { background: 'var(--teal)', color: '#0d1117', fontWeight: 600, fontSize: 13, padding: '9px 18px', borderRadius: 'var(--radius)' },
  count: { fontSize: 12, color: 'var(--text-3)' },
};
const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-2)' };
const typeBadge = { background: 'var(--surface)', border: '1px solid var(--border)', padding: '2px 8px', borderRadius: 4, fontSize: 12, color: 'var(--text-2)' };
const selectStyle = { background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 8px', fontSize: 12, cursor: 'pointer', color: 'var(--text-2)' };
const formGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 };
const formField = { display: 'flex', flexDirection: 'column', gap: 5 };
const formLabel = { fontSize: 11, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.06em' };
const inputStyle = { background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 12px', color: 'var(--text)', fontSize: 13.5 };
const cancelBtn = { flex: 1, background: 'var(--bg-3)', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '10px', borderRadius: 'var(--radius)', fontWeight: 500 };
const saveBtn = { flex: 2, background: 'var(--teal)', color: '#0d1117', padding: '10px', borderRadius: 'var(--radius)', fontWeight: 600 };
