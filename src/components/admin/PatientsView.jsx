import { useState } from 'react';
import Table from '../shared/Table';
import StatusBadge from '../shared/StatusBadge';
import Modal from '../shared/Modal';

export default function PatientsView({ data, setData }) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', dob: '', gender: 'Female', phone: '', email: '', blood: 'O+', doctor: 'Dr. Ndiaye' });

  const filtered = data.patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.doctor.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: 'id', label: 'ID', width: 70, render: v => <span style={mono}>{v}</span> },
    { key: 'name', label: 'Name', render: (v, r) => (
      <button style={nameBtn} onClick={() => setSelected(r)}>{v}</button>
    )},
    { key: 'gender', label: 'Gender' },
    { key: 'dob', label: 'Date of Birth', render: v => <span style={mono}>{v}</span> },
    { key: 'doctor', label: 'Doctor' },
    { key: 'lastVisit', label: 'Last Visit', render: v => <span style={mono}>{v}</span> },
    { key: 'blood', label: 'Blood', render: v => <span style={bloodBadge}>{v}</span> },
    { key: 'status', label: 'Status', render: v => <StatusBadge status={v} /> },
  ];

  const handleAdd = () => {
    const newP = {
      ...form,
      id: `P${String(data.patients.length + 1).padStart(3, '0')}`,
      lastVisit: '—',
      status: 'active',
    };
    setData(d => ({ ...d, patients: [...d.patients, newP] }));
    setShowAdd(false);
    setForm({ name: '', dob: '', gender: 'Female', phone: '', email: '', blood: 'O+', doctor: 'Dr. Ndiaye' });
  };

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.toolbar}>
        <div style={styles.searchWrap}>
          <svg style={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input style={styles.search} placeholder="Search patients…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <button style={styles.addBtn} onClick={() => setShowAdd(true)}>+ Add Patient</button>
      </div>
      <div style={styles.countRow}>
        <span style={styles.count}>{filtered.length} patient{filtered.length !== 1 ? 's' : ''}</span>
      </div>
      <Table columns={columns} rows={filtered} />

      {selected && (
        <Modal title={`Patient: ${selected.name}`} onClose={() => setSelected(null)}>
          <div style={detailGrid}>
            {[['ID', selected.id], ['Gender', selected.gender], ['Date of Birth', selected.dob],
              ['Phone', selected.phone], ['Email', selected.email], ['Blood Type', selected.blood],
              ['Doctor', selected.doctor], ['Last Visit', selected.lastVisit], ['Status', selected.status]
            ].map(([k, v]) => (
              <div key={k}>
                <div style={detailLabel}>{k}</div>
                <div style={detailVal}>{k === 'Status' ? <StatusBadge status={v} /> : v}</div>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {showAdd && (
        <Modal title="Add New Patient" onClose={() => setShowAdd(false)}>
          <div style={formGrid}>
            {[['Full Name', 'name', 'text'], ['Date of Birth', 'dob', 'date'], ['Phone', 'phone', 'text'], ['Email', 'email', 'email']].map(([label, key, type]) => (
              <div key={key} style={formField}>
                <label style={formLabel}>{label}</label>
                <input style={inputStyle} type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
            <div style={formField}>
              <label style={formLabel}>Gender</label>
              <select style={inputStyle} value={form.gender} onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}>
                <option>Female</option><option>Male</option><option>Other</option>
              </select>
            </div>
            <div style={formField}>
              <label style={formLabel}>Blood Type</label>
              <select style={inputStyle} value={form.blood} onChange={e => setForm(f => ({ ...f, blood: e.target.value }))}>
                {['O+','O-','A+','A-','B+','B-','AB+','AB-'].map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div style={formField}>
              <label style={formLabel}>Assigned Doctor</label>
              <select style={inputStyle} value={form.doctor} onChange={e => setForm(f => ({ ...f, doctor: e.target.value }))}>
                {['Dr. Ndiaye','Dr. Fall','Dr. Diop'].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button style={cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
            <button style={saveBtn} onClick={handleAdd}>Add Patient</button>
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
  addBtn: { background: 'var(--teal)', color: '#0d1117', fontWeight: 600, fontSize: 13, padding: '9px 18px', borderRadius: 'var(--radius)' },
  countRow: { display: 'flex', alignItems: 'center' },
  count: { fontSize: 12, color: 'var(--text-3)' },
};
const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-2)' };
const nameBtn = { background: 'none', color: 'var(--teal)', fontWeight: 500, fontSize: 13.5, cursor: 'pointer', textDecoration: 'underline', textDecorationStyle: 'dotted', textUnderlineOffset: 3 };
const bloodBadge = { fontFamily: 'var(--font-mono)', fontSize: 12, background: 'var(--red-bg)', color: 'var(--red)', padding: '2px 7px', borderRadius: 4 };
const detailGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 24px' };
const detailLabel = { fontSize: 11, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 3 };
const detailVal = { fontSize: 14, color: 'var(--text)' };
const formGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 };
const formField = { display: 'flex', flexDirection: 'column', gap: 5 };
const formLabel = { fontSize: 11, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.06em' };
const inputStyle = { background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 12px', color: 'var(--text)', fontSize: 13.5 };
const cancelBtn = { flex: 1, background: 'var(--bg-3)', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '10px', borderRadius: 'var(--radius)', fontWeight: 500 };
const saveBtn = { flex: 2, background: 'var(--teal)', color: '#0d1117', padding: '10px', borderRadius: 'var(--radius)', fontWeight: 600 };
