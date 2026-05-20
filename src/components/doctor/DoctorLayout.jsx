import { useState } from 'react';
import Sidebar from '../Sidebar';
import TopBar from '../TopBar';
import MySchedule from './MySchedule';
import MyQueue from './MyQueue';

export default function DoctorLayout({ user, data, setData, onLogout }) {
  const [view, setView] = useState('schedule');
  const doctorName = user.doctorName || user.name;

  const renderView = () => {
    switch (view) {
      case 'schedule': return <MySchedule data={data} doctorName={doctorName} />;
      case 'queue':    return <MyQueue data={data} doctorName={doctorName} />;
      default:         return null;
    }
  };

  return (
    <div style={styles.layout}>
      <Sidebar role="doctor" activeView={view} setView={setView} user={user} onLogout={onLogout} />
      <div style={styles.main}>
        <TopBar view={view} role="doctor" />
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
