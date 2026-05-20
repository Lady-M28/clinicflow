import { useState } from 'react';
import Sidebar from '../Sidebar';
import TopBar from '../TopBar';
import Dashboard from './Dashboard';
import PatientsView from './PatientsView';
import AppointmentsView from './AppointmentsView';
import QueueView from './QueueView';
import UsersView from './UsersView';
import AuditLogs from './AuditLogs';

export default function AdminLayout({ user, data, setData, onLogout }) {
  const [view, setView] = useState('dashboard');

  const renderView = () => {
    switch (view) {
      case 'dashboard':    return <Dashboard data={data} />;
      case 'patients':     return <PatientsView data={data} setData={setData} />;
      case 'appointments': return <AppointmentsView data={data} setData={setData} />;
      case 'queue':        return <QueueView data={data} setData={setData} />;
      case 'users':        return <UsersView data={data} setData={setData} />;
      case 'audit':        return <AuditLogs data={data} />;
      default:             return null;
    }
  };

  return (
    <div style={styles.layout}>
      <Sidebar role="admin" activeView={view} setView={setView} user={user} onLogout={onLogout} />
      <div style={styles.main}>
        <TopBar view={view} role="admin" />
        <div style={styles.content}>{renderView()}</div>
      </div>
    </div>
  );
}

const styles = {
  layout: { display: 'flex', height: '100vh', overflow: 'hidden' },
  main: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  content: { flex: 1, overflowY: 'auto', padding: '24px 28px' },
};
