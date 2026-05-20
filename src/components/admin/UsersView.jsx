import { useState } from 'react';
import Table from '../shared/Table';
import StatusBadge from '../shared/StatusBadge';
import Modal from '../shared/Modal';

export default function UsersView({ data, setData }) {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', role: 'staff', specialty: '', status: 'active' });

  const filtered = data.users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const toggleStatus = (id) => {
    setData(d => ({ ...d, users: d.users.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'inactive' : 'active' } : u) }));
  };

  const handleAdd = () => {
    const newU = {
      ...form,
      id: `U${String(data.users.length + 1).padStart(3, '0')}`,
      lastLogin: '—',
    };
    setData(d => ({ ...d, users: [...d.users, newU] }));
    setShowAdd(false);
  };

  const columns = [
    { key: 'id', label: 'ID', width: 70, render: v => <span style={mono}>{v}</span> },
    { key: 'name', label: 'Name', render: v => <span style={{ fontWeight: 500 }}>{v}</span> },
    { key: 'email', label: 'Email', render: v => <span style={{ ...mono, color: 'var(--text-2)' }}>{v}</span> },
    { key: 'role', label: 'Role', render: v => <StatusBadge status={v} /> },
    { key: 'specialty', label: 'Specialty' },
    { key: 'lastLogin', label: 'Last Login', render: v => <span style={{ ...mono, fontSize: 11.5 }}>{v}</span> },
    { key: 'status', label: 'Status', render: (v, row) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <StatusBadge status={v} />
        <button style={toggleBtn} onClick={() => toggleStatus(row.id)}>
          {v === 'active' ? 'Deactivate' : 'Activate'}
        </button>
      </div>
    )},
  ];

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.toolbar}>
        <div style={styles.searchWrap}>
          <svg style={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input style={styles.search} placeholder="Search users…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div style={styles.roleFilter}>
          {['all','admin','doctor','staff'].map(r => (
            <button key={r} style={{ ...styles.roleBtn, ...(roleFilter === r ? styles.roleBtnActive : {}) }} onClick={() => setRoleFilter(r)}>
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
        <button style={styles.addBtn} onClick={() => setShowAdd(true)}>+ Add User</button>
      </div>
      <span style={styles.count}>{filtered.length} user{filtered.length !== 1 ? 's' : ''}</span>
      <Table columns={columns} rows={filtered} />

      {showAdd && (
        <Modal title="Add New User" onClose={() => setShowAdd(false)}>
          <div style={formGrid}>
            {[['Full Name','name','text'],['Email','email','email'],['Specialty/Department','specialty','text']].map(([label,key,type]) => (
              <div key={key} style={{ ...formField, gridColumn: key === 'specialty' ? 'span 2' : undefined }}>
                <label style={formLabel}>{label}</label>
                <input type={type} style={inputStyle} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} />
              </div>
            ))}
            <div style={formField}>
              <label style={formLabel}>Role</label>
              <select style={inputStyle} value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                <option value="admin">Admin</option>
                <option value="doctor">Doctor</option>
                <option value="staff">Staff</option>
              </select>
            </div>
            <div style={formField}>
              <label style={formLabel}>Status</label>
              <select style={inputStyle} value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
            <button style={cancelBtn} onClick={() => setShowAdd(false)}>Cancel</button>
            <button style={saveBtn} onClick={handleAdd}>Add User</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

const styles = {
  page: { display: 'flex', flexDirection: 'column', gap: 16 },
  toolbar: { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' },
  searchWrap: { flex: 1, position: 'relative', minWidth: 200 },
  searchIcon: { position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)' },
  search: { width: '100%', background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 14px 9px 36px', color: 'var(--text)', fontSize: 13.5 },
  roleFilter: { display: 'flex', background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden' },
  roleBtn: { padding: '7px 14px', background: 'none', color: 'var(--text-2)', fontSize: 13, border: 'none', cursor: 'pointer' },
  roleBtnActive: { background: 'var(--teal-bg)', color: 'var(--teal)' },
  addBtn: { background: 'var(--teal)', color: '#0d1117', fontWeight: 600, fontSize: 13, padding: '9px 18px', borderRadius: 'var(--radius)' },
  count: { fontSize: 12, color: 'var(--text-3)' },
};
const mono = { fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-2)' };
const toggleBtn = { background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '3px 8px', borderRadius: 4, fontSize: 11, cursor: 'pointer' };
const formGrid = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 };
const formField = { display: 'flex', flexDirection: 'column', gap: 5 };
const formLabel = { fontSize: 11, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '0.06em' };
const inputStyle = { background: 'var(--bg-3)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '9px 12px', color: 'var(--text)', fontSize: 13.5 };
const cancelBtn = { flex: 1, background: 'var(--bg-3)', border: '1px solid var(--border)', color: 'var(--text-2)', padding: '10px', borderRadius: 'var(--radius)', fontWeight: 500 };
const saveBtn = { flex: 2, background: 'var(--teal)', color: '#0d1117', padding: '10px', borderRadius: 'var(--radius)', fontWeight: 600 };
