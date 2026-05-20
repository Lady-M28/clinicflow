export const initialData = {
  patients: [
    { id: 'P001', name: 'Amara Diallo', dob: '1985-03-12', gender: 'Female', phone: '+221 77 123 4567', email: 'amara.d@email.com', blood: 'O+', lastVisit: '2026-05-10', status: 'active', doctor: 'Dr. Ndiaye' },
    { id: 'P002', name: 'Moussa Sow', dob: '1972-07-28', gender: 'Male', phone: '+221 76 234 5678', email: 'moussa.s@email.com', blood: 'A+', lastVisit: '2026-05-14', status: 'active', doctor: 'Dr. Fall' },
    { id: 'P003', name: 'Fatou Mbaye', dob: '1990-11-05', gender: 'Female', phone: '+221 70 345 6789', email: 'fatou.m@email.com', blood: 'B-', lastVisit: '2026-04-22', status: 'inactive', doctor: 'Dr. Ndiaye' },
    { id: 'P004', name: 'Ibrahim Camara', dob: '1965-01-18', gender: 'Male', phone: '+221 77 456 7890', email: 'ibrahim.c@email.com', blood: 'AB+', lastVisit: '2026-05-18', status: 'active', doctor: 'Dr. Diop' },
    { id: 'P005', name: 'Aissatou Barry', dob: '2001-09-30', gender: 'Female', phone: '+221 76 567 8901', email: 'aissatou.b@email.com', blood: 'O-', lastVisit: '2026-05-19', status: 'active', doctor: 'Dr. Fall' },
    { id: 'P006', name: 'Cheikh Sarr', dob: '1958-12-03', gender: 'Male', phone: '+221 70 678 9012', email: 'cheikh.s@email.com', blood: 'A-', lastVisit: '2026-03-30', status: 'inactive', doctor: 'Dr. Diop' },
    { id: 'P007', name: 'Mariama Balde', dob: '1993-06-15', gender: 'Female', phone: '+221 77 789 0123', email: 'mariama.b@email.com', blood: 'B+', lastVisit: '2026-05-20', status: 'active', doctor: 'Dr. Ndiaye' },
    { id: 'P008', name: 'Ousmane Deme', dob: '1980-02-22', gender: 'Male', phone: '+221 76 890 1234', email: 'ousmane.d@email.com', blood: 'O+', lastVisit: '2026-05-15', status: 'active', doctor: 'Dr. Fall' },
  ],

  appointments: [
    { id: 'A001', patient: 'Amara Diallo', patientId: 'P001', doctor: 'Dr. Ndiaye', date: '2026-05-20', time: '09:00', type: 'Consultation', status: 'confirmed', notes: 'Follow-up checkup' },
    { id: 'A002', patient: 'Moussa Sow', patientId: 'P002', doctor: 'Dr. Fall', date: '2026-05-20', time: '09:30', type: 'Lab Results', status: 'checked-in', notes: 'Blood test review' },
    { id: 'A003', patient: 'Ibrahim Camara', patientId: 'P004', doctor: 'Dr. Diop', date: '2026-05-20', time: '10:00', type: 'Consultation', status: 'in-progress', notes: 'Cardiac monitoring' },
    { id: 'A004', patient: 'Aissatou Barry', patientId: 'P005', doctor: 'Dr. Fall', date: '2026-05-20', time: '10:30', type: 'Vaccination', status: 'confirmed', notes: 'Annual flu shot' },
    { id: 'A005', patient: 'Mariama Balde', patientId: 'P007', doctor: 'Dr. Ndiaye', date: '2026-05-20', time: '11:00', type: 'Consultation', status: 'confirmed', notes: 'New patient intake' },
    { id: 'A006', patient: 'Ousmane Deme', patientId: 'P008', doctor: 'Dr. Fall', date: '2026-05-21', time: '09:00', type: 'Follow-up', status: 'confirmed', notes: 'Post-surgery check' },
    { id: 'A007', patient: 'Fatou Mbaye', patientId: 'P003', doctor: 'Dr. Ndiaye', date: '2026-05-21', time: '14:00', type: 'Consultation', status: 'pending', notes: '' },
    { id: 'A008', patient: 'Cheikh Sarr', patientId: 'P006', doctor: 'Dr. Diop', date: '2026-05-22', time: '11:30', type: 'Lab Results', status: 'pending', notes: 'Awaiting imaging results' },
  ],

  queue: [
    { id: 'Q001', patient: 'Moussa Sow', patientId: 'P002', doctor: 'Dr. Fall', checkIn: '08:55', priority: 'normal', status: 'with-doctor', waitTime: 35, room: 'Room 2' },
    { id: 'Q002', patient: 'Ibrahim Camara', patientId: 'P004', doctor: 'Dr. Diop', checkIn: '09:40', priority: 'urgent', status: 'in-consultation', waitTime: 12, room: 'Room 3' },
    { id: 'Q003', patient: 'Amara Diallo', patientId: 'P001', doctor: 'Dr. Ndiaye', checkIn: '08:50', priority: 'normal', status: 'waiting', waitTime: 28, room: null },
    { id: 'Q004', patient: 'Aissatou Barry', patientId: 'P005', doctor: 'Dr. Fall', checkIn: '10:05', priority: 'normal', status: 'waiting', waitTime: 8, room: null },
    { id: 'Q005', patient: 'Mariama Balde', patientId: 'P007', doctor: 'Dr. Ndiaye', checkIn: '10:45', priority: 'normal', status: 'waiting', waitTime: 3, room: null },
  ],

  users: [
    { id: 'U001', name: 'Dr. Aminata Ndiaye', email: 'a.ndiaye@clinicflow.sn', role: 'doctor', specialty: 'General Medicine', status: 'active', lastLogin: '2026-05-20 08:30' },
    { id: 'U002', name: 'Dr. Ibrahima Fall', email: 'i.fall@clinicflow.sn', role: 'doctor', specialty: 'Internal Medicine', status: 'active', lastLogin: '2026-05-20 08:15' },
    { id: 'U003', name: 'Dr. Seydou Diop', email: 's.diop@clinicflow.sn', role: 'doctor', specialty: 'Cardiology', status: 'active', lastLogin: '2026-05-19 17:45' },
    { id: 'U004', name: 'Rokhaya Gaye', email: 'r.gaye@clinicflow.sn', role: 'staff', specialty: 'Reception', status: 'active', lastLogin: '2026-05-20 07:55' },
    { id: 'U005', name: 'Serigne Thiam', email: 's.thiam@clinicflow.sn', role: 'staff', specialty: 'Nursing', status: 'active', lastLogin: '2026-05-20 08:00' },
    { id: 'U006', name: 'Admin User', email: 'admin@clinicflow.sn', role: 'admin', specialty: '—', status: 'active', lastLogin: '2026-05-20 09:00' },
    { id: 'U007', name: 'Dr. Coumba Sy', email: 'c.sy@clinicflow.sn', role: 'doctor', specialty: 'Pediatrics', status: 'inactive', lastLogin: '2026-04-30 12:10' },
  ],

  auditLogs: [
    { id: 'L001', user: 'Rokhaya Gaye', action: 'Patient Check-In', target: 'Moussa Sow (P002)', timestamp: '2026-05-20 08:55', ip: '192.168.1.12' },
    { id: 'L002', user: 'Dr. Ndiaye', action: 'Appointment Updated', target: 'A005 - Mariama Balde', timestamp: '2026-05-20 09:05', ip: '192.168.1.8' },
    { id: 'L003', user: 'Admin User', action: 'User Created', target: 'Serigne Thiam (U005)', timestamp: '2026-05-19 14:30', ip: '192.168.1.2' },
    { id: 'L004', user: 'Dr. Fall', action: 'Patient Record Viewed', target: 'Aissatou Barry (P005)', timestamp: '2026-05-20 09:10', ip: '192.168.1.9' },
    { id: 'L005', user: 'Serigne Thiam', action: 'Queue Updated', target: 'Q002 - Ibrahim Camara', timestamp: '2026-05-20 09:42', ip: '192.168.1.15' },
    { id: 'L006', user: 'Admin User', action: 'System Settings Changed', target: 'Notification preferences', timestamp: '2026-05-19 11:00', ip: '192.168.1.2' },
    { id: 'L007', user: 'Dr. Diop', action: 'Appointment Created', target: 'A008 - Cheikh Sarr', timestamp: '2026-05-18 16:20', ip: '192.168.1.11' },
  ]
};

export const loginAccounts = [
  { email: 'admin@clinicflow.sn', password: 'admin123', role: 'admin', name: 'Admin User' },
  { email: 'r.gaye@clinicflow.sn', password: 'staff123', role: 'staff', name: 'Rokhaya Gaye' },
  { email: 'a.ndiaye@clinicflow.sn', password: 'doctor123', role: 'doctor', name: 'Dr. Aminata Ndiaye', doctorName: 'Dr. Ndiaye' },
  { email: 'i.fall@clinicflow.sn', password: 'doctor123', role: 'doctor', name: 'Dr. Ibrahima Fall', doctorName: 'Dr. Fall' },
];
