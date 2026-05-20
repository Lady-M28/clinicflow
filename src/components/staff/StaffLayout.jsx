import { useState } from 'react';
import Sidebar from '../Sidebar';
import TopBar from '../TopBar';
import StaffDashboard from './StaffDashboard';
import PatientsView from '../admin/PatientsView';
import AppointmentsView from '../admin/AppointmentsView';
import QueueView from '../admin/QueueView';

export default function StaffLayout({ user, data, setData, onLogout }) {
  const [view, setView] = useState('dashboard');

  const renderView = () => {
    switch (view) {
      case 'dashboard':    return <StaffDashboard data={data} />;
      case 'patients':     return <PatientsView data={data} setData={setData} />;
      case 'appointments': return <AppointmentsView data={data} setData={setData} />;
      case 'queue':        return <QueueView data={data} setData={setData} />;
      default:             return null;
    }
  };

  return (
    <div style={styles.layout}>
      <Sidebar role="staff" activeView={view} setView={setView} user={user} onLogout={onLogout} />
      <div style={styles.main}>
        <TopBar view={view} role="staff" />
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
