import { useState } from 'react';
import { initialData } from './data/initialData';
import Login from './components/Login';
import AdminLayout from './components/admin/AdminLayout';
import StaffLayout from './components/staff/StaffLayout';
import DoctorLayout from './components/doctor/DoctorLayout';

export default function App() {
  const [user, setUser] = useState(null);
  const [data, setData] = useState(initialData);

  if (!user) return <Login onLogin={setUser} />;

  const props = { user, data, setData, onLogout: () => setUser(null) };

  switch (user.role) {
    case 'admin':  return <AdminLayout  {...props} />;
    case 'staff':  return <StaffLayout  {...props} />;
    case 'doctor': return <DoctorLayout {...props} />;
    default:       return <Login onLogin={setUser} />;
  }
}
