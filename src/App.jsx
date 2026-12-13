
import { useEffect, useMemo, useState } from 'react'
import {
  Hospital, Users, UserRound, Stethoscope, Ticket, Clock,
  CalendarDays, CheckCircle2, Search, Plus, ArrowRight,
  Activity, Phone, FileText, HeartPulse, LogOut, Bell,
  Menu, X, Trash2, RefreshCw, Play, UserPlus, ClipboardList,
  Printer, Download, Copy, ChevronRight, LayoutDashboard,
  AlertCircle, Check, CreditCard, MapPin, Calendar, Hash,
  ShieldCheck, Timer, Sparkles
} from 'lucide-react'

// ==========================================
// MEDIQUEUE - SMART HOSPITAL SYSTEM
// Single File React Application
// ==========================================

const STORAGE_PATIENTS = 'mediqueue_patients'
const STORAGE_APPOINTMENTS = 'mediqueue_appointments'

const today = () => new Date().toISOString().slice(0, 10)

const initialPatients = [
  {
    id: 1, token: 'T-101', name: 'Rohan Kulkarni',
    age: 28, gender: 'Male', phone: '9876543210',
    doctor: 'Dr. Deshmukh', department: 'General Medicine',
    reason: 'Fever and headache', status: 'Waiting',
    notes: '', time: '09:00 AM', type: 'Walk-in',
    date: today()
  },
  {
    id: 2, token: 'T-102', name: 'Sneha Patil',
    age: 32, gender: 'Female', phone: '9876543211',
    doctor: 'Dr. Deshmukh', department: 'General Medicine',
    reason: 'Regular checkup', status: 'Waiting',
    notes: '', time: '09:15 AM', type: 'Appointment',
    date: today()
  },
  {
    id: 3, token: 'T-103', name: 'Amit Sharma',
    age: 45, gender: 'Male', phone: '9876543212',
    doctor: 'Dr. Deshmukh', department: 'Cardiology',
    reason: 'Chest discomfort', status: 'Waiting',
    notes: '', time: '09:30 AM', type: 'Walk-in',
    date: today()
  },
  {
    id: 4, token: 'T-104', name: 'Priya Joshi',
    age: 24, gender: 'Female', phone: '9876543213',
    doctor: 'Dr. Deshmukh', department: 'General Medicine',
    reason: 'Cold and cough', status: 'Waiting',
    notes: '', time: '09:45 AM', type: 'Appointment',
    date: today()
  },
  {
    id: 5, token: 'T-105', name: 'Vikram More',
    age: 51, gender: 'Male', phone: '9876543214',
    doctor: 'Dr. Deshmukh', department: 'Orthopedics',
    reason: 'Knee pain', status: 'Waiting',
    notes: '', time: '10:00 AM', type: 'Walk-in',
    date: today()
  }
]

const initialAppointments = [
  {
    id: 1, patient: 'Sneha Patil', doctor: 'Dr. Deshmukh',
    department: 'General Medicine', date: today(),
    time: '09:15', status: 'Confirmed', token: 'T-102'
  },
  {
    id: 2, patient: 'Priya Joshi', doctor: 'Dr. Deshmukh',
    department: 'General Medicine', date: today(),
    time: '09:45', status: 'Confirmed', token: 'T-104'
  }
]

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

const formatTime = (time) => {
  if (!time) return ''
  if (time.includes('AM') || time.includes('PM')) return time
  const [h, m] = time.split(':')
  const hour = Number(h)
  return `${hour % 12 || 12}:${m} ${hour >= 12 ? 'PM' : 'AM'}`
}

// ==========================================
// REUSABLE UI COMPONENTS
// ==========================================

function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(onClose, 3500)
    return () => clearTimeout(timer)
  }, [toast, onClose])

  if (!toast) return null

  return (
    <div className="fixed right-4 top-4 z-[100] w-[calc(100%-32px)] max-w-sm animate-in slide-in-from-top-3">
      <div className={`flex items-start gap-3 rounded-2xl border bg-white p-4 shadow-2xl ${
        toast.type === 'error' ? 'border-red-200' : 'border-teal-200'
      }`}>
        <div className={`rounded-full p-2 ${
          toast.type === 'error'
            ? 'bg-red-50 text-red-600'
            : 'bg-teal-50 text-teal-700'
        }`}>
          {toast.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-800">
            {toast.type === 'error' ? 'Something went wrong' : 'Success'}
          </p>
          <p className="mt-1 text-xs leading-5 text-slate-500">{toast.message}</p>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-700">
          <X size={18} />
        </button>
      </div>
    </div>
  )
}

function DigitalPassModal({ patient, onClose, notify }) {
  if (!patient) return null

  const copyToken = async () => {
    try {
      await navigator.clipboard.writeText(patient.token)
      notify('Token copied successfully!')
    } catch {
      notify('Unable to copy token. Please copy it manually.', 'error')
    }
  }

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="my-auto w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <div className="relative overflow-hidden bg-gradient-to-br from-teal-700 to-blue-700 p-7 text-white">
          <button onClick={onClose} className="absolute right-5 top-5 rounded-full bg-white/15 p-2 hover:bg-white/25">
            <X size={19} />
          </button>

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <Hospital size={26} />
            </div>
            <div>
              <h2 className="text-xl font-extrabold">MediQueue</h2>
              <p className="text-[10px] tracking-widest text-teal-100">DIGITAL PATIENT PASS</p>
            </div>
          </div>

          <div className="mt-9 text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-100">Your Token Number</p>
            <h1 className="mt-2 text-6xl font-black tracking-tight">{patient.token}</h1>
            <div className="mt-4 inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-semibold">
              {patient.status}
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-5 text-center">
            <h3 className="text-xl font-bold text-slate-800">{patient.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{patient.age} years • {patient.gender}</p>
          </div>

          <div className="space-y-4">
            {[
              [Stethoscope, 'Doctor', patient.doctor],
              [HeartPulse, 'Department', patient.department],
              [Calendar, 'Visit Date', patient.date || today()],
              [Clock, 'Registration Time', patient.time],
              [FileText, 'Reason', patient.reason]
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex items-center justify-between gap-3 border-b border-dashed border-slate-200 pb-3">
                <div className="flex items-center gap-2 text-slate-400">
                  <Icon size={16} />
                  <span className="text-xs">{label}</span>
                </div>
                <span className="text-right text-xs font-bold text-slate-700">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button onClick={copyToken} className="flex items-center justify-center gap-2 rounded-xl border border-teal-200 py-3 text-sm font-bold text-teal-700 hover:bg-teal-50">
              <Copy size={17} /> Copy Token
            </button>
            <button onClick={() => window.print()} className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-bold text-white hover:bg-teal-700">
              <Printer size={17} /> Print Pass
            </button>
          </div>
          <p className="mt-5 text-center text-[10px] text-slate-400">
            Please show this digital pass at the clinic reception.
          </p>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, subtitle, icon: Icon, color = 'teal' }) {
  const colors = {
    teal: 'bg-teal-50 text-teal-700',
    blue: 'bg-blue-50 text-blue-700',
    orange: 'bg-orange-50 text-orange-700',
    purple: 'bg-purple-50 text-purple-700',
    green: 'bg-green-50 text-green-700'
  }

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-slate-500">{title}</p>
          <h2 className="mt-3 break-words text-3xl font-extrabold text-slate-800">{value}</h2>
          <p className="mt-2 text-[11px] text-slate-400">{subtitle}</p>
        </div>
        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={22} />
        </div>
      </div>
    </div>
  )
}

function PageTitle({ title, description, action }) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = {
    Waiting: 'bg-amber-50 text-amber-700',
    'In Consultation': 'bg-blue-50 text-blue-700',
    Completed: 'bg-green-50 text-green-700',
    Confirmed: 'bg-teal-50 text-teal-700'
  }

  return (
    <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-bold ${styles[status] || 'bg-slate-100 text-slate-600'}`}>
      {status}
    </span>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold text-slate-600">{label}</span>
      {children}
    </label>
  )
}

function EmptyState({ message }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <div className="rounded-2xl bg-slate-50 p-4 text-slate-300">
        <ClipboardList size={30} />
      </div>
      <p className="mt-3 text-sm text-slate-500">{message}</p>
    </div>
  )
}

function PatientRow({ patient, onPass }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-100 p-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="rounded-xl bg-teal-50 px-3 py-2 text-xs font-extrabold text-teal-700">
          {patient.token}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-slate-800">{patient.name}</p>
          <p className="mt-1 text-xs text-slate-400">{patient.department} • {patient.time}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <StatusBadge status={patient.status} />
        {onPass && (
          <button onClick={() => onPass(patient)} title="View digital pass" className="rounded-lg bg-teal-50 p-2 text-teal-700 hover:bg-teal-100">
            <Ticket size={17} />
          </button>
        )}
      </div>
    </div>
  )
}

// ==========================================
// NAVBAR / SIDEBAR
// ==========================================

function Navbar({ role, setRole, active, setActive, mobileOpen, setMobileOpen }) {
  const menus = {
    Receptionist: [
      { name: 'Dashboard', icon: LayoutDashboard },
      { name: 'Patients & Queue', icon: Users },
      { name: 'Appointments', icon: CalendarDays }
    ],
    Doctor: [
      { name: 'Dashboard', icon: LayoutDashboard },
      { name: 'Current Patient', icon: Stethoscope },
      { name: 'Patients & Queue', icon: Users }
    ],
    Patient: [
      { name: 'My Token', icon: Ticket },
      { name: 'Book Appointment', icon: CalendarDays }
    ]
  }

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-100 bg-white transition-transform duration-300 lg:static lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
          <div className="rounded-xl bg-teal-600 p-2.5 text-white">
            <Hospital size={25} />
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-slate-800">MediQueue</h1>
            <p className="text-[9px] font-bold tracking-widest text-teal-600">SMART CLINIC SYSTEM</p>
          </div>
        </div>

        <div className="px-5 pt-6">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">Workspace</p>
          <div className="space-y-1">
            {menus[role].map((item) => {
              const Icon = item.icon
              const selected = active === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActive(item.name)
                    setMobileOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    selected
                      ? 'bg-teal-600 text-white shadow-lg shadow-teal-100'
                      : 'text-slate-500 hover:bg-slate-50 hover:text-teal-700'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                  {selected && <ChevronRight size={15} className="ml-auto" />}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-auto space-y-3 p-5">
          <div className="rounded-2xl bg-teal-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-teal-700">
              <Activity size={18} />
              <span className="text-xs font-bold">Clinic Status</span>
            </div>
            <p className="text-sm font-bold text-slate-800">Clinic is Open</p>
            <p className="mt-1 text-xs text-slate-500">Monday – Saturday</p>
          </div>

          <button
            onClick={() => {
              setMobileOpen(false)
              setRole(null)
            }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
          >
            <LogOut size={18} /> Switch Demo Role
          </button>
        </div>
      </aside>
    </>
  )
}

// ==========================================
// TOP HEADER
// ==========================================

function Header({ role, setRole, setMobileOpen }) {
  const roleColors = {
    Receptionist: 'bg-teal-50 text-teal-700',
    Doctor: 'bg-blue-50 text-blue-700',
    Patient: 'bg-purple-50 text-purple-700'
  }

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white/95 px-4 backdrop-blur md:px-8">
      <div className="flex items-center gap-3">
        <button onClick={() => setMobileOpen(true)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden">
          <Menu size={22} />
        </button>
        <div>
          <p className="text-[11px] text-slate-400">Welcome to MediQueue</p>
          <h2 className="text-base font-extrabold text-slate-800">{role} Workspace</h2>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-[10px] font-bold text-green-700 sm:flex">
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          DEMO MODE
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <div className="rounded-full bg-teal-50 p-2 text-teal-700">
            <UserRound size={19} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-800">
              {role === 'Doctor' ? 'Dr. Deshmukh' : role === 'Receptionist' ? 'Admin Staff' : 'Demo Patient'}
            </p>
            <p className="text-[10px] text-slate-400">{role}</p>
          </div>
        </div>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className={`max-w-36 rounded-xl border-0 px-2 py-2 text-xs font-bold outline-none ${roleColors[role]}`}
        >
          <option value="Receptionist">Receptionist</option>
          <option value="Doctor">Doctor</option>
          <option value="Patient">Patient</option>
        </select>
      </div>
    </header>
  )
}

// ==========================================
// LOGIN SCREEN
// ==========================================

function LoginScreen({ onSelect }) {
  const roles = [
    {
      name: 'Receptionist',
      description: 'Register patients, generate tokens and manage the live queue.',
      icon: Users,
      color: 'bg-teal-50 text-teal-700'
    },
    {
      name: 'Doctor',
      description: 'View current patients, manage consultations and medical notes.',
      icon: Stethoscope,
      color: 'bg-blue-50 text-blue-700'
    },
    {
      name: 'Patient',
      description: 'Track your token, check waiting time and book appointments.',
      icon: UserRound,
      color: 'bg-purple-50 text-purple-700'
    }
  ]

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#e6f7f5] via-white to-[#eaf1ff] p-5">
      <div className="w-full max-w-5xl">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-xl shadow-teal-200">
            <Hospital size={34} />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-800 md:text-5xl">
            Medi<span className="text-teal-600">Queue</span>
          </h1>
          <p className="mt-3 text-sm text-slate-500">
            Smart Clinic & Hospital Token Management System
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-teal-100 bg-white px-4 py-2 text-xs font-bold text-teal-700 shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            DEMO MODE ACTIVE
          </div>
        </div>

        <div className="mb-6 text-center">
          <h2 className="text-xl font-extrabold text-slate-800">Choose Your Workspace</h2>
          <p className="mt-1 text-sm text-slate-500">Select a role to enter the demo application.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {roles.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                onClick={() => onSelect(item.name)}
                className="group rounded-3xl border border-slate-100 bg-white p-7 text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:border-teal-200 hover:shadow-xl"
              >
                <div className={`mb-6 inline-flex rounded-2xl p-4 ${item.color}`}>
                  <Icon size={30} />
                </div>
                <h3 className="text-xl font-extrabold text-slate-800">{item.name}</h3>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-500">{item.description}</p>
                <div className="mt-7 flex items-center justify-between font-bold text-teal-700">
                  <span className="text-sm">Enter Dashboard</span>
                  <ArrowRight size={19} className="transition group-hover:translate-x-2" />
                </div>
              </button>
            )
          })}
        </div>

        <p className="mt-8 text-center text-xs text-slate-400">
          No password required • Demo data • Browser storage
        </p>
      </div>
    </div>
  )
}

// ==========================================
// MAIN APPLICATION
// ==========================================

export default function App() {
  const [patients, setPatients] = useState(() =>
    readStorage(STORAGE_PATIENTS, initialPatients)
  )
  const [appointments, setAppointments] = useState(() =>
    readStorage(STORAGE_APPOINTMENTS, initialAppointments)
  )

  const [role, setRole] = useState(null)
  const [active, setActive] = useState('Dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [digitalPass, setDigitalPass] = useState(null)

  const notify = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
  }

  // Persist data in localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_PATIENTS, JSON.stringify(patients))
  }, [patients])

  useEffect(() => {
    localStorage.setItem(STORAGE_APPOINTMENTS, JSON.stringify(appointments))
  }, [appointments])

  // Listen for updates from another browser tab
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key === STORAGE_PATIENTS && event.newValue) {
        try {
          setPatients(JSON.parse(event.newValue))
        } catch {}
      }
      if (event.key === STORAGE_APPOINTMENTS && event.newValue) {
        try {
          setAppointments(JSON.parse(event.newValue))
        } catch {}
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const waiting = useMemo(
    () => patients.filter(p => p.status === 'Waiting'),
    [patients]
  )
  const completed = useMemo(
    () => patients.filter(p => p.status === 'Completed'),
    [patients]
  )
  const current = patients.find(p => p.status === 'In Consultation')

  const generateToken = () => {
    const max = patients.reduce((value, p) => {
      return Math.max(value, Number(p.token.replace('T-', '')) || 100)
    }, 100)
    return `T-${max + 1}`
  }

  const addPatient = (data) => {
    const token = generateToken()
    const patient = {
      id: Date.now(),
      token,
      ...data,
      status: 'Waiting',
      notes: '',
      date: data.date || today(),
      time: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
      })
    }

    setPatients(prev => [...prev, patient])
    notify(`Patient registered successfully! Token: ${token}`)
    setDigitalPass(patient)
    return token
  }

  const callNext = () => {
    if (current) {
      notify('Complete the current consultation before calling the next patient.', 'error')
      return
    }

    const next = waiting[0]
    if (!next) {
      notify('No patients are waiting in the queue.', 'error')
      return
    }

    setPatients(prev => prev.map(p =>
      p.id === next.id ? { ...p, status: 'In Consultation' } : p
    ))
    notify(`${next.name} (${next.token}) has been called.`)
  }

  const completePatient = (id) => {
    setPatients(prev => prev.map(p =>
      p.id === id ? { ...p, status: 'Completed' } : p
    ))
    notify('Consultation completed successfully.')
  }

  const saveNotes = (id, notes) => {
    setPatients(prev => prev.map(p =>
      p.id === id ? { ...p, notes } : p
    ))
    notify('Medical notes saved successfully.')
  }

  const removePatient = (id) => {
    if (!window.confirm('Are you sure you want to remove this patient?')) return
    setPatients(prev => prev.filter(p => p.id !== id))
    notify('Patient removed.')
  }

  const bookAppointment = (data) => {
    const token = generateToken()
    const id = Date.now()

    const patient = {
      id,
      token,
      name: data.name,
      age: Number(data.age),
      gender: data.gender,
      phone: data.phone,
      doctor: data.doctor,
      department: data.department,
      reason: data.reason,
      status: 'Waiting',
      notes: '',
      time: formatTime(data.time),
      date: data.date,
      type: 'Appointment'
    }

    setPatients(prev => [...prev, patient])
    setAppointments(prev => [...prev, {
      id,
      patient: data.name,
      doctor: data.doctor,
      department: data.department,
      date: data.date,
      time: data.time,
      status: 'Confirmed',
      token
    }])

    notify(`Appointment confirmed! Your token is ${token}.`)
    setDigitalPass(patient)
    return token
  }

  const resetDemo = () => {
    if (!window.confirm('Reset all demo data to the original sample records?')) return
    setPatients(initialPatients)
    setAppointments(initialAppointments)
    setActive(role === 'Patient' ? 'My Token' : 'Dashboard')
    setDigitalPass(null)
    notify('Demo data has been reset.')
  }

  const switchRole = (newRole) => {
    setRole(newRole)
    setActive(newRole === 'Patient' ? 'My Token' : 'Dashboard')
    setMobileOpen(false)
  }

  if (!role) {
    return (
      <>
        <LoginScreen onSelect={switchRole} />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </>
    )
  }

  return (
    <div className="flex min-h-screen bg-[#f4f8fb]">
      <Navbar
        role={role}
        setRole={setRole}
        active={active}
        setActive={setActive}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="min-w-0 flex-1">
        <Header
          role={role}
          setRole={switchRole}
          setMobileOpen={setMobileOpen}
        />

        <main className="mx-auto max-w-[1500px] p-4 md:p-8">
          {role === 'Receptionist' && (
            <>
              {active === 'Dashboard' && (
                <ReceptionDashboard
                  patients={patients}
                  waiting={waiting}
                  completed={completed}
                  current={current}
                  onNavigate={setActive}
                  onReset={resetDemo}
                  onPass={setDigitalPass}
                />
              )}
              {active === 'Patients & Queue' && (
                <QueueManagement
                  patients={patients}
                  onAdd={addPatient}
                  onComplete={completePatient}
                  onRemove={removePatient}
                  onPass={setDigitalPass}
                />
              )}
              {active === 'Appointments' && (
                <AppointmentsPage
                  appointments={appointments}
                  onBook={bookAppointment}
                />
              )}
            </>
          )}

          {role === 'Doctor' && (
            <>
              {active === 'Dashboard' && (
                <DoctorDashboard
                  patients={patients}
                  current={current}
                  waiting={waiting}
                  completed={completed}
                  onCallNext={callNext}
                  onNavigate={setActive}
                />
              )}
              {active === 'Current Patient' && (
                <DoctorConsultation
                  current={current}
                  waiting={waiting}
                  onCallNext={callNext}
                  onSaveNotes={saveNotes}
                  onComplete={completePatient}
                />
              )}
              {active === 'Patients & Queue' && (
                <QueueManagement
                  patients={patients}
                  onAdd={addPatient}
                  onComplete={completePatient}
                  onRemove={removePatient}
                  onPass={setDigitalPass}
                />
              )}
            </>
          )}

          {role === 'Patient' && (
            <>
              {active === 'My Token' && (
                <PatientPortal
                  patients={patients}
                  onBook={bookAppointment}
                  onPass={setDigitalPass}
                />
              )}
              {active === 'Book Appointment' && (
                <AppointmentsPage
                  appointments={appointments}
                  onBook={bookAppointment}
                />
              )}
            </>
          )}

          <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 py-5 text-xs text-slate-400">
            <span>© 2026 MediQueue • Smart Clinic Management</span>
            <button onClick={resetDemo} className="flex items-center gap-2 font-bold text-teal-700 hover:underline">
              <RefreshCw size={14} /> Reset Demo Data
            </button>
          </footer>
        </main>
      </div>

      <Toast toast={toast} onClose={() => setToast(null)} />
      <DigitalPassModal
        patient={digitalPass}
        onClose={() => setDigitalPass(null)}
        notify={notify}
      />
    </div>
  )
}

// ==========================================
// RECEPTIONIST DASHBOARD
// ==========================================

function ReceptionDashboard({ patients, waiting, completed, current, onNavigate, onReset, onPass }) {
  return (
    <>
      <PageTitle
        title="Reception Dashboard"
        description="Monitor clinic activity and manage the patient queue."
        action={
          <button onClick={() => onNavigate('Patients & Queue')} className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-100 hover:bg-teal-700">
            <Plus size={18} /> Add Patient
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Patients" value={patients.length} subtitle="Registered patients" icon={Users} color="teal" />
        <StatCard title="Waiting Patients" value={waiting.length} subtitle="In live queue" icon={Clock} color="orange" />
        <StatCard title="In Consultation" value={current ? 1 : 0} subtitle="Currently with doctor" icon={Stethoscope} color="blue" />
        <StatCard title="Completed" value={completed.length} subtitle="Consultations finished" icon={CheckCircle2} color="purple" />
      </div>

      <div className="mt-7 grid gap-5 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 xl:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-slate-800">Live Patient Queue</h3>
              <p className="mt-1 text-xs text-slate-400">Patients currently waiting</p>
            </div>
            <button onClick={() => onNavigate('Patients & Queue')} className="text-xs font-bold text-teal-700 hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {waiting.slice(0, 5).map(p => <PatientRow key={p.id} patient={p} onPass={onPass} />)}
            {!waiting.length && <EmptyState message="No patients waiting right now." />}
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-teal-700 to-cyan-700 p-6 text-white">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-teal-100">Currently Consulting</span>
            <Activity size={21} />
          </div>
          {current ? (
            <>
              <p className="mt-8 text-4xl font-black">{current.token}</p>
              <h3 className="mt-3 text-xl font-bold">{current.name}</h3>
              <p className="mt-1 text-sm text-teal-100">{current.department}</p>
            </>
          ) : (
            <>
              <p className="mt-8 text-2xl font-bold">No Active Patient</p>
              <p className="mt-2 text-sm text-teal-100">Waiting for doctor to call next.</p>
            </>
          )}
          <div className="mt-8 border-t border-white/20 pt-5">
            <p className="text-sm text-teal-100">Doctor</p>
            <p className="mt-1 font-bold">Dr. Deshmukh</p>
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white p-5">
        <div>
          <h3 className="font-bold text-slate-800">Demo Data Management</h3>
          <p className="mt-1 text-xs text-slate-500">Restore original sample patients and appointments.</p>
        </div>
        <button onClick={onReset} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
          <RefreshCw size={16} /> Reset Demo
        </button>
      </div>
    </>
  )
}

// ==========================================
// PATIENT REGISTRATION FORM
// ==========================================

function PatientForm({ onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Field label="Patient Full Name">
        <input required name="name" placeholder="Enter full name" className="field" />
      </Field>
      <Field label="Age">
        <input required name="age" type="number" min="1" max="120" placeholder="Age" className="field" />
      </Field>
      <Field label="Gender">
        <select required name="gender" className="field">
          <option value="">Select gender</option>
          <option>Male</option><option>Female</option><option>Other</option>
        </select>
      </Field>
      <Field label="Phone Number">
        <input required name="phone" type="tel" pattern="[0-9]{10}" placeholder="10-digit mobile number" className="field" />
      </Field>
      <Field label="Doctor">
        <select name="doctor" className="field">
          <option>Dr. Deshmukh</option><option>Dr. Mehta</option><option>Dr. Joshi</option>
        </select>
      </Field>
      <Field label="Department">
        <select name="department" className="field">
          <option>General Medicine</option><option>Cardiology</option><option>Orthopedics</option><option>Pediatrics</option><option>Dermatology</option>
        </select>
      </Field>
      <div className="sm:col-span-2 lg:col-span-3">
        <Field label="Reason for Visit">
          <input required name="reason" placeholder="Describe patient's problem" className="field" />
        </Field>
      </div>
      <div className="sm:col-span-2 lg:col-span-3">
        <button type="submit" className="flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700">
          <UserPlus size={18} /> Register Patient & Generate Token
        </button>
      </div>
    </form>
  )
}

// ==========================================
// QUEUE MANAGEMENT
// ==========================================

function QueueManagement({ patients, onAdd, onComplete, onRemove, onPass }) {
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const filtered = patients.filter(p =>
    `${p.name} ${p.token} ${p.phone}`.toLowerCase().includes(search.toLowerCase())
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    onAdd({
      name: form.get('name'),
      age: Number(form.get('age')),
      gender: form.get('gender'),
      phone: form.get('phone'),
      doctor: form.get('doctor'),
      department: form.get('department'),
      reason: form.get('reason'),
      type: 'Walk-in'
    })
    e.currentTarget.reset()
    setShowForm(false)
  }

  return (
    <>
      <PageTitle
        title="Patients & Queue"
        description="Register new patients and manage live tokens."
        action={
          <button onClick={() => setShowForm(v => !v)} className="flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700">
            <Plus size={18} /> Add Walk-in
          </button>
        }
      />

      {showForm && (
        <div className="mb-7 rounded-2xl border border-teal-100 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-800">Register New Patient</h3>
              <p className="text-xs text-slate-400">A new token is generated automatically.</p>
            </div>
            <button onClick={() => setShowForm(false)}><X size={20} /></button>
          </div>
          <PatientForm onSubmit={handleSubmit} />
        </div>
      )}

      <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
          <Search size={18} className="text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search patient name, token or phone..." className="w-full min-w-0 bg-transparent text-sm outline-none" />
        </div>
        <span className="text-xs font-bold text-slate-500">{filtered.length} patients found</span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h3 className="font-bold text-slate-800">Patient Queue Details</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
              <tr>
                <th className="p-4">Token</th>
                <th className="p-4">Patient</th>
                <th className="p-4">Doctor / Department</th>
                <th className="p-4">Reason</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-t border-slate-100 text-sm">
                  <td className="p-4 font-extrabold text-teal-700">{p.token}</td>
                  <td className="p-4">
                    <p className="font-bold text-slate-800">{p.name}</p>
                    <p className="mt-1 text-xs text-slate-400">{p.age} years • {p.gender}</p>
                  </td>
                  <td className="p-4">
                    <p className="font-semibold">{p.doctor}</p>
                    <p className="mt-1 text-xs text-slate-400">{p.department}</p>
                  </td>
                  <td className="max-w-40 p-4 text-slate-500">{p.reason}</td>
                  <td className="p-4"><StatusBadge status={p.status} /></td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => onPass(p)} title="Digital pass" className="rounded-lg bg-teal-50 p-2 text-teal-700 hover:bg-teal-100"><Ticket size={17} /></button>
                      {p.status !== 'Completed' && (
                        <button onClick={() => onComplete(p.id)} title="Mark completed" className="rounded-lg bg-green-50 p-2 text-green-700 hover:bg-green-100"><CheckCircle2 size={17} /></button>
                      )}
                      <button onClick={() => onRemove(p.id)} title="Remove patient" className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"><Trash2 size={17} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!filtered.length && <EmptyState message="No matching patients found." />}
      </div>
    </>
  )
}

// ==========================================
// DOCTOR DASHBOARD
// ==========================================

function DoctorDashboard({ patients, current, waiting, completed, onCallNext, onNavigate }) {
  return (
    <>
      <PageTitle title="Doctor Dashboard" description="Welcome back, Dr. Deshmukh. Manage your patient consultations." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Patients" value={patients.length} subtitle="Registered patients" icon={Users} color="teal" />
        <StatCard title="Waiting Queue" value={waiting.length} subtitle="Waiting for consultation" icon={Clock} color="orange" />
        <StatCard title="Consulting Now" value={current ? 1 : 0} subtitle="Active consultation" icon={Stethoscope} color="blue" />
        <StatCard title="Completed" value={completed.length} subtitle="Consultations finished" icon={CheckCircle2} color="purple" />
      </div>

      <div className="mt-7 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-100 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700"><Stethoscope size={23} /></div>
            <div>
              <h3 className="font-bold text-slate-800">Current Patient</h3>
              <p className="text-xs text-slate-400">Active consultation</p>
            </div>
          </div>
          {current ? (
            <>
              <div className="mt-7 rounded-2xl bg-blue-50 p-5">
                <p className="text-xs font-bold text-blue-600">{current.token}</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-800">{current.name}</h2>
                <p className="mt-1 text-sm text-slate-500">{current.age} years • {current.gender}</p>
                <p className="mt-3 text-sm text-slate-600">{current.reason}</p>
              </div>
              <button onClick={() => onNavigate('Current Patient')} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-bold text-white hover:bg-blue-700">
                Open Consultation <ArrowRight size={18} />
              </button>
            </>
          ) : (
            <div className="mt-6"><EmptyState message="No active consultation. Call the next patient." /></div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-800">Next in Queue</h3>
              <p className="mt-1 text-xs text-slate-400">Upcoming patients</p>
            </div>
            <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-bold text-orange-700">{waiting.length} waiting</span>
          </div>
          <div className="mt-5 space-y-3">
            {waiting.slice(0, 4).map(p => <PatientRow key={p.id} patient={p} />)}
            {!waiting.length && <EmptyState message="The queue is empty." />}
          </div>
          <button disabled={!waiting.length || !!current} onClick={onCallNext} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 font-bold text-white hover:bg-teal-700">
            <Play size={18} /> Call Next Patient
          </button>
          {current && <p className="mt-2 text-center text-xs text-amber-600">Complete the active consultation first.</p>}
        </div>
      </div>
    </>
  )
}

// ==========================================
// DOCTOR CONSULTATION
// ==========================================

function DoctorConsultation({ current, waiting, onCallNext, onSaveNotes, onComplete }) {
  const [notes, setNotes] = useState(current?.notes || '')

  useEffect(() => {
    setNotes(current?.notes || '')
  }, [current?.id])

  if (!current) {
    return (
      <>
        <PageTitle title="Patient Consultation" description="Start your next consultation." />
        <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
          <Stethoscope className="mx-auto text-teal-600" size={45} />
          <h2 className="mt-4 text-xl font-bold text-slate-800">No Active Patient</h2>
          <p className="mt-2 text-sm text-slate-500">{waiting.length} patients are waiting.</p>
          <button disabled={!waiting.length} onClick={onCallNext} className="mt-6 rounded-xl bg-teal-600 px-6 py-3 font-bold text-white hover:bg-teal-700">Call Next Patient</button>
        </div>
      </>
    )
  }

  return (
    <>
      <PageTitle title="Patient Consultation" description="Review patient details and record medical notes." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-6">
          <div className="mb-5 rounded-2xl bg-teal-50 p-4 text-center">
            <p className="text-xs font-bold uppercase text-teal-700">Current Token</p>
            <p className="mt-2 text-4xl font-black text-teal-700">{current.token}</p>
          </div>
          <h2 className="text-xl font-bold text-slate-800">{current.name}</h2>
          <p className="mt-1 text-sm text-slate-500">{current.age} years • {current.gender}</p>
          <div className="mt-6 space-y-4 text-sm">
            {[
              [Phone, 'Phone', current.phone],
              [HeartPulse, 'Department', current.department],
              [FileText, 'Visit Reason', current.reason],
              [CalendarDays, 'Visit Type', current.type]
            ].map(([Icon, label, value]) => (
              <div key={label} className="flex items-start gap-3">
                <Icon size={17} className="mt-0.5 text-teal-600" />
                <div><p className="text-xs text-slate-400">{label}</p><p className="mt-1 font-semibold text-slate-700">{value}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 lg:col-span-2">
          <h3 className="text-lg font-bold text-slate-800">Medical Consultation Notes</h3>
          <p className="mt-1 text-xs text-slate-400">Record observations, diagnosis and prescription notes.</p>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={9}
            placeholder="Enter medical observations, diagnosis, treatment and prescription..."
            className="mt-5 w-full rounded-xl border border-slate-200 p-4 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
          />
          <div className="mt-5 flex flex-wrap gap-3">
            <button onClick={() => onSaveNotes(current.id, notes)} className="flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700">
              <FileText size={17} /> Save Medical Notes
            </button>
            <button onClick={() => { onSaveNotes(current.id, notes); onComplete(current.id) }} className="flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white hover:bg-green-700">
              <CheckCircle2 size={17} /> Complete Consultation
            </button>
          </div>
          <div className="mt-7 border-t border-slate-100 pt-5">
            <p className="mb-3 text-xs font-bold text-slate-500">NEXT PATIENTS: {waiting.length}</p>
            {waiting.slice(0, 3).map(p => <PatientRow key={p.id} patient={p} />)}
          </div>
        </div>
      </div>
    </>
  )
}

// ==========================================
// PATIENT PORTAL
// ==========================================

function PatientPortal({ patients, onBook, onPass }) {
  const [selectedId, setSelectedId] = useState(String(patients[0]?.id || ''))

  useEffect(() => {
    if (!patients.some(p => String(p.id) === selectedId)) {
      setSelectedId(String(patients[0]?.id || ''))
    }
  }, [patients, selectedId])

  const selected = patients.find(p => String(p.id) === selectedId)

  const ahead = selected
    ? patients.slice(0, patients.indexOf(selected)).filter(p => p.status === 'Waiting').length
    : 0

  const waitTime = selected?.status === 'Completed'
    ? 0
    : selected?.status === 'In Consultation'
      ? 0
      : ahead * 15

  const quickBook = () => {
    const token = onBook({
      name: 'Demo New Patient',
      age: 30,
      gender: 'Other',
      phone: '9999999999',
      doctor: 'Dr. Deshmukh',
      department: 'General Medicine',
      reason: 'General checkup',
      date: today(),
      time: '11:00'
    })
    setSelectedId(String(Date.now()))
  }

  return (
    <>
      <PageTitle
        title="Patient Portal"
        description="Track your live queue status and estimated waiting time."
        action={<span className="rounded-full bg-green-50 px-4 py-2 text-xs font-bold text-green-700">● LIVE TRACKING</span>}
      />

      <div className="mb-6 rounded-2xl border border-slate-100 bg-white p-5">
        <label className="mb-2 block text-sm font-bold text-slate-700">Select Demo Patient</label>
        <select value={selectedId} onChange={e => setSelectedId(e.target.value)} className="field sm:max-w-md">
          {patients.map(p => <option key={p.id} value={p.id}>{p.name} — {p.token}</option>)}
        </select>
        <p className="mt-2 text-xs text-slate-400">Choose a registered patient to track their token.</p>
      </div>

      {!selected ? (
        <EmptyState message="No patients found. Please register a patient or book an appointment." />
      ) : (
        <>
          <div className="rounded-3xl bg-gradient-to-br from-teal-700 to-blue-700 p-7 text-white shadow-xl md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-teal-100">Your Queue Token</p>
                <h2 className="mt-2 text-5xl font-black">{selected.token}</h2>
              </div>
              <div className="rounded-2xl bg-white/15 p-4"><Ticket size={38} /></div>
            </div>
            <div className="mt-9 grid gap-6 border-t border-white/20 pt-6 sm:grid-cols-3">
              <div><p className="text-xs text-teal-100">Patient Name</p><p className="mt-2 font-bold">{selected.name}</p></div>
              <div><p className="text-xs text-teal-100">Doctor</p><p className="mt-2 font-bold">{selected.doctor}</p></div>
              <div><p className="text-xs text-teal-100">Department</p><p className="mt-2 font-bold">{selected.department}</p></div>
            </div>
            <button onClick={() => onPass(selected)} className="mt-6 flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-teal-700 hover:bg-teal-50">
              <Ticket size={17} /> View Digital Pass
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <StatCard title="Patients Ahead" value={selected.status === 'Waiting' ? ahead : 0} subtitle="In waiting queue" icon={Users} color="teal" />
            <StatCard title="Estimated Wait" value={selected.status === 'Completed' ? 'Done' : selected.status === 'In Consultation' ? 'Now' : `${waitTime} min`} subtitle="Approximate time" icon={Clock} color="orange" />
            <StatCard title="Token Status" value={selected.status} subtitle="Current queue status" icon={Activity} color="blue" />
          </div>

          <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6">
            <h3 className="font-bold text-slate-800">Your Queue Progress</h3>
            {[
              ['Token Generated', true, 'Your token has been registered.'],
              ['Waiting for Doctor', selected.status !== 'Waiting', 'Your turn will be called shortly.'],
              [selected.status === 'Completed' ? 'Consultation Completed' : 'Doctor Consultation', selected.status === 'Completed' || selected.status === 'In Consultation', `Doctor: ${selected.doctor}`]
            ].map(([label, done, desc], i) => (
              <div key={label} className="flex items-center gap-3 py-3">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${done ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'}`}>
                  <CheckCircle2 size={20} />
                </div>
                <div><p className="text-sm font-bold text-slate-800">{label}</p><p className="text-xs text-slate-400">{desc}</p></div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-5">
        <div><h3 className="font-bold text-slate-800">Need a New Appointment?</h3><p className="mt-1 text-xs text-slate-400">Book your next clinic visit.</p></div>
        <button onClick={quickBook} className="rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700">Quick Demo Booking</button>
      </div>
    </>
  )
}

// ==========================================
// APPOINTMENTS
// ==========================================

function AppointmentsPage({ appointments, onBook }) {
  const [showForm, setShowForm] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    onBook({
      name: form.get('name'),
      age: form.get('age'),
      gender: form.get('gender'),
      phone: form.get('phone'),
      doctor: form.get('doctor'),
      department: form.get('department'),
      reason: form.get('reason'),
      date: form.get('date'),
      time: form.get('time')
    })
    e.currentTarget.reset()
    setShowForm(false)
  }

  return (
    <>
      <PageTitle
        title="Appointments"
        description="Schedule and view clinic appointments."
        action={<button onClick={() => setShowForm(v => !v)} className="flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-bold text-white hover:bg-teal-700"><Plus size={18} /> Book Appointment</button>}
      />

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-7 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <h3 className="mb-5 font-bold text-slate-800">New Appointment Details</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Field label="Patient Name"><input required name="name" className="field" placeholder="Full name" /></Field>
            <Field label="Age"><input required name="age" type="number" min="1" max="120" className="field" placeholder="Age" /></Field>
            <Field label="Gender"><select required name="gender" className="field"><option value="">Select</option><option>Male</option><option>Female</option><option>Other</option></select></Field>
            <Field label="Phone Number"><input required name="phone" type="tel" pattern="[0-9]{10}" className="field" placeholder="10-digit mobile" /></Field>
            <Field label="Doctor"><select name="doctor" className="field"><option>Dr. Deshmukh</option><option>Dr. Mehta</option><option>Dr. Joshi</option></select></Field>
            <Field label="Department"><select name="department" className="field"><option>General Medicine</option><option>Cardiology</option><option>Orthopedics</option><option>Pediatrics</option><option>Dermatology</option></select></Field>
            <Field label="Appointment Date"><input required name="date" type="date" min={today()} defaultValue={today()} className="field" /></Field>
            <Field label="Appointment Time"><input required name="time" type="time" className="field" /></Field>
            <Field label="Reason"><input required name="reason" className="field" placeholder="Reason for visit" /></Field>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button type="submit" className="rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white hover:bg-teal-700">Confirm Appointment</button>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600">Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
        <div className="border-b border-slate-100 p-5"><h3 className="font-bold text-slate-800">Appointment Schedule</h3></div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-500">
              <tr><th className="p-4">Patient</th><th className="p-4">Token</th><th className="p-4">Doctor</th><th className="p-4">Date & Time</th><th className="p-4">Status</th></tr>
            </thead>
            <tbody>
              {appointments.map(a => (
                <tr key={a.id} className="border-t border-slate-100 text-sm">
                  <td className="p-4 font-bold text-slate-800">{a.patient}</td>
                  <td className="p-4 font-extrabold text-teal-700">{a.token}</td>
                  <td className="p-4 text-slate-600">{a.doctor}</td>
                  <td className="p-4 text-slate-600">{a.date}<p className="mt-1 text-xs text-slate-400">{formatTime(a.time)}</p></td>
                  <td className="p-4"><StatusBadge status={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!appointments.length && <EmptyState message="No appointments scheduled." />}
      </div>
    </>
  )
}
