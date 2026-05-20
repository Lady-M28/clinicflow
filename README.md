# ClinicFlow

A multi-role clinic management system built with React + Vite.

## Getting Started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Test Accounts

| Role    | Email                    | Password   |
|---------|--------------------------|------------|
| Admin   | admin@clinicflow.sn      | admin123   |
| Staff   | r.gaye@clinicflow.sn     | staff123   |
| Doctor  | a.ndiaye@clinicflow.sn   | doctor123  |
| Doctor  | i.fall@clinicflow.sn     | doctor123  |

(Or click the Quick Access buttons on the login screen.)

## Features

### Admin
- **Dashboard** — live stats: patients, appointments, queue, users
- **Patients** — search, add, view detail modal
- **Appointments** — schedule, filter by date, update status inline
- **Queue** — card view with priority, wait times, status control
- **Users** — manage staff & doctors, role filtering, activate/deactivate
- **Audit Logs** — read-only tamper-proof activity trail

### Staff
- Streamlined dashboard showing waiting patients
- Access to Patients, Appointments, Queue management

### Doctor
- **My Schedule** — today's timeline + upcoming appointments
- **My Queue** — personal patient queue with wait times

## Stack
- React 18 + Vite
- lucide-react for icons
- No external UI library — pure CSS-in-JS with custom design system
- Google Fonts: Playfair Display + DM Sans + DM Mono
