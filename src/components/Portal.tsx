import React, { useState, useMemo } from 'react';
import {
  MOCK_APPOINTMENTS, MOCK_RECORDS, MOCK_LAB_RESULTS,
  MOCK_PRESCRIPTIONS, MOCK_BILLS, MOCK_MESSAGES, DOCTORS, DEPARTMENTS
} from '../data';
import { Appointment, MedicalRecord, LabResult, Prescription, Bill, Message } from '../types';
import {
  LayoutDashboard, Calendar, FileText, Pill, Wallet, MessageSquare, Bell, User,
  Lock, CheckCircle2, ChevronRight, BookOpen, AlertTriangle, RefreshCw, Smartphone,
  Download, Image, Send, KeyRound, LogOut, Trash2, PlusCircle, Printer, X, CreditCard
} from 'lucide-react';

export default function Portal() {
  // Portal authentication states
  const [isLoggedIn, setIsLoggedIn] = useState(true); // default logged in to show rich states instantly
  const [authMode, setAuthMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [recoveryDone, setRecoveryDone] = useState(false);
  const [signupForm, setSignupForm] = useState({ name: '', phone: '', email: '', pin: '', insurance: '' });

  // Patient database state variables (mocking local mutations)
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [bills, setBills] = useState<Bill[]>(MOCK_BILLS);
  const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(MOCK_PRESCRIPTIONS);
  const [patientProfile, setPatientProfile] = useState({
    name: 'Abebe Demis',
    phone: '+251 911 223344',
    email: 'abebe.demis@gmail.com',
    dob: '1984-06-15',
    insuranceProvider: 'Federal Health Insurance Agency (FHIA)',
    insurancePolicy: 'FHIA-ADA-839210-B',
    bloodType: 'O-Positive',
    emergencyContact: 'Rahel Demis (+251 911 556677)'
  });

  // Sidebar navigation state
  const [activePortalTab, setActivePortalTab] = useState<'dashboard' | 'appointments' | 'health-records' | 'medicines' | 'billing' | 'chat' | 'profile'>('dashboard');

  // Interactive booking modal / state inside the portal
  const [addNewAptOpen, setAddNewAptOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    deptId: '',
    doctorId: '',
    date: '',
    time: '',
    reason: ''
  });

  // Interactive Payment simulation states
  const [payingBill, setPayingBill] = useState<Bill | null>(null);
  const [paymentVendor, setPaymentVendor] = useState<'telebirr' | 'cbe' | 'card' | null>(null);
  const [mobilePaymentNumber, setMobilePaymentNumber] = useState('');
  const [processingPayment, setProcessingPayment] = useState(false);
  const [payReceiptOpen, setPayReceiptOpen] = useState<Bill | null>(null);

  // Secure messaging dialogue state
  const [chatTargetDrId, setChatTargetDrId] = useState<string>('dr_kebede');
  const [chatText, setChatText] = useState('');

  // Notifications summary list (simulated database events)
  const [notifications, setNotifications] = useState([
    { id: '1', title: 'Consultation Scheduled', text: 'Cardiology follow-up slot with Dr. Kebede Alula is booked on June 5th, 10:00 AM.', date: '2026-06-01', unread: true },
    { id: '2', title: 'Action Required: Clinical Bill Issued', text: 'Invoice INV-2026-48102 is currently processing unpaid status.', date: '2026-06-01', unread: true },
    { id: '3', title: 'Laboratory pathology outcomes released', text: 'CBC assays and total serum cholesterol reports are published.', date: '2026-05-15', unread: false }
  ]);

  // Auth Handlers
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
    setActivePortalTab('dashboard');
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setPatientProfile(prev => ({
      ...prev,
      name: signupForm.name || 'New Patient Name',
      phone: signupForm.phone || '+251 900 000000',
      email: signupForm.email || 'patient@new_acc.com'
    }));
    setIsLoggedIn(true);
    setActivePortalTab('dashboard');
  };

  const handleRecoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRecoveryDone(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthMode('login');
  };

  // Profile management update
  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Patient Profile & Insurance guidelines updated successfully!');
  };

  // Appointment Actions (Book inside Portal)
  const handlePortalBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.deptId || !bookingForm.date || !bookingForm.time) {
      alert('Please fill outstanding fields.');
      return;
    }

    const matchedDr = DOCTORS.find(d => d.id === bookingForm.doctorId);
    const doctorName = matchedDr ? matchedDr.name : 'Outpatient Duty Physician';

    const newApt: Appointment = {
      id: 'APT-' + Math.floor(100000 + Math.random() * 90000),
      patientName: patientProfile.name,
      patientPhone: patientProfile.phone,
      patientEmail: patientProfile.email,
      departmentId: bookingForm.deptId,
      doctorId: bookingForm.doctorId,
      date: bookingForm.date,
      time: bookingForm.time,
      reason: bookingForm.reason,
      status: 'Upcoming',
      fee: 650
    };

    setAppointments(prev => [...prev, newApt]);
    setAddNewAptOpen(false);

    // Append a notification
    setNotifications(prev => [
      {
        id: Math.random().toString(),
        title: 'New Appointment Booked',
        text: `Consultation under ${doctorName} has been booked.`,
        date: '2026-06-01',
        unread: true
      },
      ...prev
    ]);

    setBookingForm({ deptId: '', doctorId: '', date: '', time: '', reason: '' });
  };

  const handleCancelApt = (id: string) => {
    if (confirm('Are you sure you want to cancel this appointment check-up?')) {
      setAppointments(prev =>
        prev.map(apt => (apt.id === id ? { ...apt, status: 'Cancelled' as const } : apt))
      );
    }
  };

  // Prescription Refill Action
  const handleRefillRequest = (rxId: string) => {
    setPrescriptions(prev =>
      prev.map(p => (p.id === rxId ? { ...p, status: 'Refill Requested' as const } : p))
    );
    alert('Refill Request has been submitted to the Main Pharmacy department. Expect an SMS confirmation.');
  };

  // Payments Integration simulator (Telebirr / CBE Birr)
  const handleStartPayment = (bill: Bill) => {
    setPayingBill(bill);
    setPaymentVendor('telebirr');
    setMobilePaymentNumber(patientProfile.phone);
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessingPayment(true);

    setTimeout(() => {
      setBills(prev =>
        prev.map(b =>
          b.id === payingBill?.id
            ? { ...b, status: 'Paid', paymentMethod: paymentVendor === 'telebirr' ? 'Telebirr Wallet' : paymentVendor === 'cbe' ? 'CBE Birr' : 'Digital Card', paymentDate: '2026-06-01' }
            : b
        )
      );

      // Append success notification
      setNotifications(prev => [
        {
          id: Math.random().toString(),
          title: 'Payment Successful',
          text: `Payment of ${payingBill?.amount} ETB via ${paymentVendor?.toUpperCase()} received successfully.`,
          date: '2026-06-01',
          unread: true
        },
        ...prev
      ]);

      setProcessingPayment(false);
      setPayReceiptOpen({ ...payingBill!, status: 'Paid', paymentMethod: paymentVendor === 'telebirr' ? 'Telebirr' : 'CBE Birr', paymentDate: '2026-06-01' });
      setPayingBill(null);
      setPaymentVendor(null);
    }, 1800);
  };

  // Chat Submission Handler
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatText.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      sender: 'patient',
      senderName: patientProfile.name + ' (Patient)',
      text: chatText,
      timestamp: '2026-06-01 05:27 PM'
    };

    setMessages(prev => [...prev, newMsg]);
    setChatText('');

    // Trigger an automated supportive physician answer mock
    const currentDr = DOCTORS.find(d => d.id === chatTargetDrId);
    const docName = currentDr ? currentDr.name : 'Duty Doctor';
    setTimeout(() => {
      const autoResponse: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'doctor',
        senderName: docName,
        text: `Thank you for your update. This text has been stored securely in your medical log. We will inspect details during our session or if there's any sudden change in your physical health metrics.`,
        timestamp: '2026-06-01 05:28 PM'
      };
      setMessages(prev => [...prev, autoResponse]);
    }, 1200);
  };

  // Quick Stats Computations for Dashboard Overview
  const unreadCount = useMemo(() => notifications.filter(n => n.unread).length, [notifications]);
  const unpaidBillsSum = useMemo(() => {
    return bills.filter(b => b.status === 'Unpaid').reduce((accum, curr) => accum + curr.amount, 0);
  }, [bills]);
  const upcomingAptsCount = useMemo(() => {
    return appointments.filter(a => a.status === 'Upcoming').length;
  }, [appointments]);

  return (
    <section className="bg-slate-100 min-h-screen py-6 font-sans select-none" id="patient-portal-container">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* IF PATIENT IS NOT SIGNED IN: render Login screen */}
        {!isLoggedIn ? (
          <div className="max-w-md mx-auto my-12 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden font-sans">
            <div className="bg-slate-900 text-white p-8 text-center relative">
              <h3 className="text-xl font-bold tracking-tight">Bishoftu Patient Support Portal</h3>
              <p className="text-xs text-slate-400 mt-1">Access medical records, pathologic labs and bills securely.</p>
            </div>

            {authMode === 'login' && (
              <div className="p-8">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-slate-700">Patient Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. abebe.demis@gmail.com"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-bold text-slate-700">Database Entry PIN / Password</label>
                      <button type="button" onClick={() => { setAuthMode('forgot'); setRecoveryDone(false); }} className="text-[10px] font-bold text-blue-600 hover:underline">
                        Forgot Password?
                      </button>
                    </div>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden"
                    />
                  </div>
                  <button type="submit" className="w-full px-4 py-2.5 bg-blue-700 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-blue-800 transition">
                    Secure Log In
                  </button>
                </form>

                <div className="h-px bg-slate-100 my-6"></div>
                <div className="text-center">
                  <span className="text-xs text-slate-500">New patient on Bishoftu system?</span>
                  <button onClick={() => setAuthMode('signup')} className="text-xs font-bold text-emerald-600 hover:underline ml-1.5 p-1">
                    Create Patient Account
                  </button>
                </div>
              </div>
            )}

            {authMode === 'signup' && (
              <div className="p-8">
                <form onSubmit={handleSignup} className="space-y-3.5">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase">Patient Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Abebe Demis"
                      value={signupForm.name}
                      onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase">Active Mobile SMS Line</label>
                    <input
                      type="tel"
                      required
                      placeholder="+251 911 223344"
                      value={signupForm.phone}
                      onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase">Primary Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="abebe.demis@gmail.com"
                      value={signupForm.email}
                      onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-bold text-slate-700 uppercase">Establish Entry PIN</label>
                    <input
                      type="password"
                      required
                      placeholder="Choose 6-Digit PIN"
                      value={signupForm.pin}
                      onChange={(e) => setSignupForm({ ...signupForm, pin: e.target.value })}
                      className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden"
                    />
                  </div>
                  <button type="submit" className="w-full px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition shadow-xs mt-2">
                    Submit Registration Record
                  </button>
                </form>

                <div className="h-px bg-slate-100 my-4"></div>
                <div className="text-center">
                  <span className="text-xs text-slate-500">Already registered?</span>
                  <button onClick={() => setAuthMode('login')} className="text-xs font-bold text-blue-600 hover:underline ml-1.5 p-1">
                    Access Account
                  </button>
                </div>
              </div>
            )}

            {authMode === 'forgot' && (
              <div className="p-8">
                {recoveryDone ? (
                  <div className="text-center space-y-4">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                    <h4 className="text-sm font-bold text-slate-900">SMS PIN Dispatched!</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      A unique clinical password recovery pin has been delivered to your active mobile telephone.
                    </p>
                    <button
                      onClick={() => setAuthMode('login')}
                      className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition"
                    >
                      Return to Sign In
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRecoverySubmit} className="space-y-4">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">Account Recovery Triage</h4>
                      <p className="text-[11px] text-slate-400">Provide registration details to dispatch authentication PINs to phone.</p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold text-slate-700 uppercase">Telephone (Mobile)</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +251 911 223344"
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden"
                      />
                    </div>
                    <button type="submit" className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition shadow-xs">
                      Send SMS Recovery PIN
                    </button>
                    <div className="text-center">
                      <button type="button" onClick={() => setAuthMode('login')} className="text-xs font-bold text-slate-400 hover:text-slate-700">
                        Cancel and return
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>
        ) : (
          /* ACTIVE LOGGED IN PANEL VIEW LAYOUT (TWO COLUMNS) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
            
            {/* Sidebar Navigation Column */}
            <div className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-5 shadow-xs shrink-0 flex flex-col justify-between h-auto">
              <div>
                {/* Active Patient Identity badge */}
                <div className="flex items-center gap-3 border-b border-slate-100 pb-5 mb-5">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-mono font-bold flex items-center justify-center">
                    AD
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 leading-snug">{patientProfile.name}</h3>
                    <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider block">ID: H-Ada-5231</span>
                  </div>
                </div>

                {/* Nav buttons */}
                <nav className="space-y-1">
                  {[
                    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                    { id: 'appointments', label: 'Consultations', icon: Calendar },
                    { id: 'health-records', label: 'Pathology & Records', icon: FileText },
                    { id: 'medicines', label: 'Prescriptions', icon: Pill },
                    { id: 'billing', label: 'Invoices & Payments', icon: Wallet },
                    { id: 'chat', label: 'Secure Staff Chat', icon: MessageSquare },
                    { id: 'profile', label: 'Profile & Insurance', icon: User }
                  ].map((btn) => {
                    const BtnIcon = btn.icon;
                    const isActive = activePortalTab === btn.id;
                    return (
                      <button
                        key={btn.id}
                        onClick={() => setActivePortalTab(btn.id as any)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold tracking-wide flex items-center gap-2.5 transition-all cursor-pointer ${
                          isActive
                            ? 'bg-blue-700 text-white font-bold shadow-xs'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-blue-700'
                        }`}
                        id={`portal-nav-btn-${btn.id}`}
                      >
                        <BtnIcon className="w-4 h-4 shrink-0" />
                        <span>{btn.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Safe Portal Sign Out button */}
              <div className="border-t border-slate-100 pt-5 mt-8">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-bold transition duration-150 cursor-pointer"
                  id="portal-sign-out-btn"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Exit Portal Access</span>
                </button>
              </div>
            </div>

            {/* Dashboard Content Display Column */}
            <div className="lg:col-span-9 bg-white border border-slate-200 rounded-2xl p-6 lg:p-8 min-h-120 shadow-xs relative">
              
              {/* =======================================================
                  PORTAL TAB 1: DASHBOARD
                  ======================================================= */}
              {activePortalTab === 'dashboard' && (
                <div className="space-y-8" id="portal-dashboard-tab">
                  {/* Greeting segment */}
                  <div className="bg-slate-900 border border-slate-800 text-white rounded-xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-md">
                    <div>
                      <h3 className="text-md font-bold tracking-tight">Assalamu Alaikum / Welcome Back, {patientProfile.name}</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Review Pathology assays, upcoming medical board slots, or pay active invoices securely from Ada'a Zone.
                      </p>
                    </div>
                    <button
                      onClick={() => setAddNewAptOpen(true)}
                      className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold rounded-lg transition"
                    >
                      + Schedule New Clinic
                    </button>
                  </div>

                  {/* High level Metrics panel */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Scheduled Visits</span>
                        <span className="text-md font-extrabold text-slate-900">{upcomingAptsCount} Active</span>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Pending Invoices</span>
                        <span className="text-md font-extrabold text-blue-700">{unpaidBillsSum} ETB</span>
                      </div>
                    </div>
                    <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
                      <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center animate-pulse">
                        <Bell className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Unread Reports</span>
                        <span className="text-md font-extrabold text-slate-900">{unreadCount} Alerts</span>
                      </div>
                    </div>
                  </div>

                  {/* Split row: Feed + upcoming appointments */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
                    
                    {/* Live Portal System Notifications notifications */}
                    <div className="lg:col-span-7 space-y-4">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">
                        Recent Database Alerts & Activity logs
                      </h4>
                      <div className="space-y-3">
                        {notifications.map((notif) => (
                          <div
                            key={notif.id}
                            className={`p-4 border rounded-xl flex gap-3 text-xs ${
                              notif.unread ? 'bg-blue-50/20 border-blue-100 font-medium' : 'bg-slate-50/50 border-slate-100 text-slate-600'
                            }`}
                          >
                            <Bell className={`w-4 h-4 shrink-0 mt-0.5 ${notif.unread ? 'text-blue-500' : 'text-slate-400'}`} />
                            <div className="space-y-0.5 flex-1">
                              <span className="font-bold text-slate-800 block">{notif.title}</span>
                              <p className="text-[11px] leading-relaxed font-sans">{notif.text}</p>
                              <span className="text-[9px] text-slate-400 block pt-1">{notif.date}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Pending Appointments & Invoices shortcuts */}
                    <div className="lg:col-span-5 space-y-4">
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-2">
                        Imminent Clinic Bookings
                      </h4>
                      {appointments.length === 0 ? (
                        <p className="text-[11px] text-slate-400">No imminent clinic visits slotted. Click schedule clinic above.</p>
                      ) : (
                        appointments.slice(0, 2).map((apt) => {
                          const matchedDr = DOCTORS.find(d => d.id === apt.doctorId);
                          return (
                            <div key={apt.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
                              <div className="flex justify-between items-center text-[9px] font-mono">
                                <span className="font-bold text-slate-500 uppercase">Consulting ticket</span>
                                <span className={`px-2 py-0.5 rounded-sm font-bold uppercase ${
                                  apt.status === 'Upcoming' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                                }`}>
                                  {apt.status}
                                </span>
                              </div>
                              <span className="font-bold text-slate-850 text-xs block truncate">{matchedDr?.name || 'Assigned Duty Physician'}</span>
                              <div className="text-[11px] text-slate-600 space-y-0.5 font-sans font-medium">
                                <p>🗓️ Date: {apt.date} ({apt.time})</p>
                                <p>🏥 Ward: {DEPARTMENTS.find(d => d.id === apt.departmentId)?.name || 'Outpatient Consult'}</p>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>

                  </div>
                </div>
              )}

              {/* =======================================================
                  PORTAL TAB 2: APPOINTMENTS
                  ======================================================= */}
              {activePortalTab === 'appointments' && (
                <div className="space-y-6" id="portal-appointments-tab">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 uppercase">Clinical Bookings</h3>
                      <p className="text-xs text-slate-400">Postpone, reschedule, or reserve consulting slots in our digital database.</p>
                    </div>
                    <button
                      onClick={() => setAddNewAptOpen(true)}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition shadow-xs"
                    >
                      + Schedule Consultation
                    </button>
                  </div>

                  <div className="space-y-4">
                    {appointments.map((apt) => {
                      const matchedDr = DOCTORS.find(d => d.id === apt.doctorId);
                      return (
                        <div key={apt.id} className="border border-slate-100 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-250">
                          <div>
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-sm font-mono font-bold uppercase p-0.5">
                                {apt.id}
                              </span>
                              <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-xs ${
                                apt.status === 'Upcoming' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-rose-50 text-rose-700 border border-rose-100'
                              }`}>
                                {apt.status}
                              </span>
                            </div>
                            <h4 className="text-xs font-bold text-slate-900">{matchedDr ? matchedDr.name : 'Duty Doctor Specialist'}</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-0.5 text-xs text-slate-500 mt-1.5 font-sans font-medium">
                              <p>🗓️ Date: {apt.date} • {apt.time}</p>
                              <p>🏥 Ward: {DEPARTMENTS.find(d => d.id === apt.departmentId)?.name || 'OPD Medicine'}</p>
                              <p className="sm:col-span-2">💬 Symptom: "{apt.reason || 'Routine follow-up session'}"</p>
                            </div>
                          </div>

                          {apt.status === 'Upcoming' && (
                            <div className="flex gap-2">
                              <button
                                onClick={() => alert('Please contact the registry line to postpone or change scheduled hours.')}
                                className="px-3 py-1.5 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 text-xs font-bold transition"
                              >
                                Postpone
                              </button>
                              <button
                                onClick={() => handleCancelApt(apt.id)}
                                className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-lg text-xs font-bold transition"
                              >
                                Cancel Booking
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* =======================================================
                  PORTAL TAB 3: HEALTH RECORDS (PATHOLOGY, BIOMETRICS)
                  ======================================================= */}
              {activePortalTab === 'health-records' && (
                <div className="space-y-8" id="portal-records-tab">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900 uppercase">Electronic Pathology & Laboratories</h3>
                    <p className="text-xs text-slate-400">Download pathology essays, chemical assays, and physician treatment records.</p>
                  </div>

                  {/* Part A: Pathology blood assays reports */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest block mb-4 border-l-2 border-emerald-500 pl-2">
                      Reported Diagnostics Chemists (Lab Results)
                    </h4>

                    <div className="overflow-x-auto border border-slate-100 rounded-xl bg-slate-50/50">
                      <table className="w-full text-xs text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-100 text-slate-500 font-mono text-[10px] uppercase border-b border-slate-200">
                            <th className="p-3">Diagnostic Test Name</th>
                            <th className="p-3">Result Metric</th>
                            <th className="p-3">Normal Ranges</th>
                            <th className="p-3">Status Checked</th>
                            <th className="p-3 text-right font-sans">Lab Supervisor</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 font-sans">
                          {MOCK_LAB_RESULTS.map((res) => (
                            <tr key={res.id} className="hover:bg-white transition-colors font-medium">
                              <td className="p-3 text-slate-900 font-bold">{res.testName}</td>
                              <td className="p-3 text-slate-850 font-mono">{res.result} {res.unit}</td>
                              <td className="p-3 text-slate-400 font-mono">{res.normalRange} {res.unit}</td>
                              <td className="p-3">
                                <span className={`text-[10px] font-bold py-0.5 px-2 rounded-xs ${
                                  res.status === 'Normal' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {res.status}
                                </span>
                              </td>
                              <td className="p-3 text-right text-slate-500">{res.performingDoctor}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Part B: Physicians clinic assessments */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest block mb-4 border-l-2 border-blue-500 pl-2">
                      Clinical Outpatient diagnosis logs
                    </h4>

                    <div className="space-y-4">
                      {MOCK_RECORDS.map((rec) => (
                        <div key={rec.id} className="p-5 border border-slate-100 rounded-xl space-y-3 font-sans">
                          <div className="flex justify-between items-center border-b border-slate-50 pb-2">
                            <div>
                              <span className="text-[10px] text-slate-400">CONSULTING DATE: {rec.date}</span>
                              <h4 className="text-xs font-bold text-slate-900 mt-0.5">{rec.departmentName} Checkup</h4>
                            </div>
                            <span className="text-xs font-semibold text-slate-600">Assigned: {rec.doctorName}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-400 font-bold block">CLINICAL DIAGNOSIS OUTCOME:</span>
                            <p className="text-xs font-bold text-slate-800 mt-0.5 italic">"{rec.diagnosis}"</p>
                          </div>
                          <div>
                            <span className="text-[10px] text-slate-400 font-bold block">TREATMENT & RECOVERY DIRECTIONS:</span>
                            <p className="text-xs text-slate-600 mt-0.5 font-medium leading-relaxed">{rec.treatmentPlan}</p>
                          </div>
                          {rec.notes && (
                            <div className="bg-slate-50 p-2.5 rounded-lg text-[11px] text-slate-500 border border-slate-100">
                              <strong>Log notes:</strong> {rec.notes}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* =======================================================
                  PORTAL TAB 4: MEDICINES
                  ======================================================= */}
              {activePortalTab === 'medicines' && (
                <div className="space-y-6" id="portal-medicines-tab">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900 uppercase">Pharmacy & Digital Prescriptions</h3>
                    <p className="text-xs text-slate-400 font-sans">Submit online refill claims to local bishoftu pharmacists prior to arrival.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {prescriptions.map((rx) => (
                      <div key={rx.id} className="border border-slate-100 rounded-xl p-5 flex flex-col justify-between hover:border-slate-200">
                        <div className="space-y-3 font-sans">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] font-mono text-slate-400">RX-ID: {rx.id}</span>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-xs ${
                              rx.status === 'Active' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' :
                              rx.status === 'Refill Requested' ? 'bg-amber-50 text-amber-800 border border-amber-100 animate-pulse' :
                              'bg-slate-100 text-slate-500'
                            }`}>
                              {rx.status}
                            </span>
                          </div>

                          <h4 className="text-xs font-bold text-slate-900 leading-tight">{rx.drugName}</h4>
                          <div className="space-y-1 text-xs text-slate-600 font-medium">
                            <p>💊 Dosage instructions: <strong className="text-slate-800">{rx.dosage}</strong></p>
                            <p>⏳ Dispensing Timeline: {rx.duration}</p>
                            <p>🩺 Practitioner: {rx.doctorName}</p>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                          <span className="text-[10px] text-slate-400 font-mono">REFILLS LEFT: {rx.refillsRemaining}</span>
                          {rx.status === 'Active' && rx.refillsRemaining > 0 && (
                            <button
                              onClick={() => handleRefillRequest(rx.id)}
                              className="px-3.5 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-bold rounded-lg transition cursor-pointer"
                            >
                              Request Refill
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* =======================================================
                  PORTAL TAB 5: BILLING & PAYMENT GATEWAY (TELEBIRR, CBE BIRR INTEGRATED)
                  ======================================================= */}
              {activePortalTab === 'billing' && (
                <div className="space-y-6" id="portal-billing-tab">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900 uppercase">Invoices & Digital Payments</h3>
                    <p className="text-xs text-slate-400 font-sans">Process medical bills inside Ethiopia cashless via Telebirr or CBE Birr.</p>
                  </div>

                  <div className="space-y-4 font-sans">
                    {bills.map((bill) => (
                      <div key={bill.id} className="border border-slate-100 rounded-xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-slate-200">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] bg-slate-50 text-slate-500 border border-slate-100 px-2 py-0.5 rounded-sm font-mono font-bold">
                              {bill.invoiceNumber}
                            </span>
                            <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-xs ${
                              bill.status === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-850'
                            }`}>
                              {bill.status}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-slate-900">{bill.description}</h4>
                          <p className="text-xs text-slate-500">Scheduled Date: {bill.date} • Due Date: {bill.dueDate}</p>
                          {bill.paymentMethod && (
                            <p className="text-[11px] text-slate-500 font-mono">Paid via: <strong>{bill.paymentMethod}</strong> on {bill.paymentDate}</p>
                          )}
                        </div>

                        <div className="flex sm:flex-col items-end gap-2 shrink-0 text-right w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                          <span className="text-md font-extrabold text-blue-700">{bill.amount} ETB</span>
                          {bill.status === 'Unpaid' ? (
                            <button
                              onClick={() => handleStartPayment(bill)}
                              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs transition cursor-pointer"
                            >
                              Pay cashless
                            </button>
                          ) : (
                            <button
                              onClick={() => setPayReceiptOpen(bill)}
                              className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 cursor-pointer"
                            >
                              <Printer className="w-3.5 h-3.5" />
                              <span>Print receipt</span>
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Cashless Payment Modal Triage */}
                  {payingBill && (
                    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4 backdrop-blur-xs font-sans">
                      <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 shadow-2xl relative overflow-hidden">
                        
                        <div className="bg-slate-900 text-white p-6 relative">
                          <h4 className="text-sm font-bold uppercase tracking-wide">Bishoftu Hospital Cashless Window</h4>
                          <p className="text-xs text-slate-300 mt-1">Settle outstanding total of {payingBill.amount} ETB securely.</p>
                          <button onClick={() => setPayingBill(null)} className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-lg text-xs font-bold cursor-pointer font-sans">✕</button>
                        </div>

                        <form onSubmit={handleProcessPayment} className="p-6 space-y-5">
                          {/* Selector vendors in Ethiopia */}
                          <div className="flex flex-col gap-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Choose Payment Wallet Method</label>
                            <div className="grid grid-cols-2 gap-3 mt-1.5">
                              <button
                                type="button"
                                onClick={() => setPaymentVendor('telebirr')}
                                className={`p-3 border rounded-xl flex flex-col items-center justify-center text-center transition cursor-pointer ${
                                  paymentVendor === 'telebirr' ? 'border-indigo-600 bg-indigo-50/20' : 'border-slate-200 bg-white hover:bg-slate-50'
                                }`}
                              >
                                <Smartphone className="w-5 h-5 text-indigo-600 mb-1" />
                                <span className="text-xs font-extrabold text-indigo-700">Telebirr Wallet</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setPaymentVendor('cbe')}
                                className={`p-3 border rounded-xl flex flex-col items-center justify-center text-center transition cursor-pointer ${
                                  paymentVendor === 'cbe' ? 'border-purple-600 bg-purple-50/20' : 'border-slate-200 bg-white hover:bg-slate-50'
                                }`}
                              >
                                <Smartphone className="w-5 h-5 text-purple-600 mb-1" />
                                <span className="text-xs font-extrabold text-purple-700">CBE Birr</span>
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-col gap-1 text-xs">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">SMS-Linked Mobile Phone Number</label>
                            <input
                              type="tel"
                              required
                              placeholder="e.g. +251 911 223344"
                              value={mobilePaymentNumber}
                              onChange={(e) => setMobilePaymentNumber(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden text-xs"
                            />
                            <p className="text-[10px] text-slate-400 font-sans mt-0.5">We will launch a digital payment request push notification pin instantly to you.</p>
                          </div>

                          {/* Action Button */}
                          <div className="pt-3 flex justify-between items-center text-xs">
                            <span className="text-[10px] text-slate-400 font-mono">Secure transaction SSL</span>
                            <button
                              type="submit"
                              disabled={processingPayment}
                              className="px-5 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed cursor-pointer flex items-center gap-1.5 font-sans whitespace-nowrap"
                            >
                              {processingPayment ? (
                                <>
                                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                  <span>Validating...</span>
                                </>
                              ) : (
                                <span>Authorize {payingBill.amount} ETB</span>
                              )}
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* Print Receipt dialog modal */}
                  {payReceiptOpen && (
                    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4 backdrop-blur-xs font-sans">
                      <div className="bg-white rounded-2xl max-w-md w-full border border-slate-100 shadow-2xl relative overflow-hidden p-6 font-mono">
                        <div className="border-b border-dashed border-slate-200 pb-3 flex justify-between items-start">
                          <div>
                            <h4 className="text-xs font-bold text-slate-900">Bishoftu Hospital Receipt</h4>
                            <span className="text-[10px] text-slate-400">Tax ID: 94103859-00</span>
                          </div>
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 py-0.5 px-2 font-bold rounded-xs">PAID SUCCESSFULLY</span>
                        </div>

                        <div className="my-6 space-y-2 text-xs text-slate-700 leading-relaxed font-sans">
                          <p>🧾 **Invoice ID**: {payReceiptOpen.invoiceNumber}</p>
                          <p>🏥 **Description**: {payReceiptOpen.description}</p>
                          <p>💵 **Amount Settled**: <strong className="text-blue-700 text-sm font-mono">{payReceiptOpen.amount} ETB</strong></p>
                          <p>🏦 **Method of Authorization**: {payReceiptOpen.paymentMethod || 'Telebirr Wallet'}</p>
                          <p>🗓️ **Payment Date**: June 1, 2026</p>
                        </div>

                        <div className="border-t border-dashed border-slate-200 pt-4 flex justify-between items-center font-sans">
                          <button
                            onClick={() => window.print()}
                            className="text-xs text-slate-500 hover:text-blue-600 flex items-center gap-1 font-bold cursor-pointer"
                          >
                            <Printer className="w-4 h-4" />
                            <span>Print Voucher</span>
                          </button>
                          <button
                            onClick={() => setPayReceiptOpen(null)}
                            className="bg-slate-200 text-slate-700 py-1 px-4 text-xs font-bold rounded-lg hover:bg-slate-300 transition duration-150 cursor-pointer"
                          >
                            Close Receipt
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* =======================================================
                  PORTAL TAB 6: CHAT (STAFF SECURE MESSAGING CHANNELS)
                  ======================================================= */}
              {activePortalTab === 'chat' && (
                <div className="space-y-6 flex flex-col justify-between" id="portal-chat-tab">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-base font-bold text-slate-900 uppercase">Secure Clinical Chat</h3>
                    <p className="text-xs text-slate-400 font-sans">Message on-service specialists regarding pathologies, follow-ups or medications.</p>
                  </div>

                  {/* Selector which doctor to message */}
                  <div className="flex flex-col gap-1.5 font-sans">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Recipient Specialist Doctor</label>
                    <select
                      value={chatTargetDrId}
                      onChange={(e) => setChatTargetDrId(e.target.value)}
                      className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden"
                    >
                      {DOCTORS.map((dr) => (
                        <option key={dr.id} value={dr.id}>{dr.name} ({dr.title})</option>
                      ))}
                    </select>
                  </div>

                  {/* Message Bubbles History */}
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 h-72 overflow-y-auto space-y-4 font-sans text-xs">
                    {messages.map((msg) => {
                      const isMe = msg.sender === 'patient';
                      return (
                        <div
                          key={msg.id}
                          className={`max-w-md p-3.5 rounded-2xl ${
                            isMe
                              ? 'bg-blue-600 text-white ml-auto rounded-tr-none shadow-sm'
                              : 'bg-white border border-slate-200 text-slate-800 mr-auto rounded-tl-none shadow-xs'
                          }`}
                        >
                          <span className={`text-[9px] font-bold block mb-1 uppercase tracking-wider ${isMe ? 'text-blue-100' : 'text-emerald-600'}`}>
                            {msg.senderName}
                          </span>
                          <p className="font-sans leading-relaxed text-xs">{msg.text}</p>
                          <span className={`text-[8px] block text-right mt-1.5 ${isMe ? 'text-blue-200' : 'text-slate-400'}`}>
                            {msg.timestamp}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Input form */}
                  <form onSubmit={handleSendMessage} className="flex gap-2 font-sans pt-1">
                    <input
                      type="text"
                      required
                      placeholder="Type secure medical message..."
                      value={chatText}
                      onChange={(e) => setChatText(e.target.value)}
                      className="flex-1 text-xs bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-hidden text-slate-800"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs flex items-center justify-center cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              )}

              {/* =======================================================
                  PORTAL TAB 7: PROFILE & INSURANCE COVER MANAGEMENT
                  ======================================================= */}
              {activePortalTab === 'profile' && (
                <div id="portal-profile-tab">
                  <div className="border-b border-slate-100 pb-4 mb-6">
                    <h3 className="text-base font-bold text-slate-900 uppercase">Profile Settings & Scheme Cover</h3>
                    <p className="text-xs text-slate-400 font-sans">Verify identity records, card details, and insurance scheme codes.</p>
                  </div>

                  <form onSubmit={handleProfileUpdate} className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-sans">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Patient Full Name (Validated)</label>
                      <input
                        type="text"
                        required
                        disabled
                        value={patientProfile.name}
                        className="w-full bg-slate-100 border border-slate-200 text-slate-500 rounded-lg px-3.5 py-2.5 cursor-not-allowed font-semibold focus:outline-hidden"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Telephone Contact Number</label>
                      <input
                        type="tel"
                        required
                        value={patientProfile.phone}
                        onChange={(e) => setPatientProfile({ ...patientProfile, phone: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-hidden text-slate-800 font-medium"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Registered Electronic Email Address</label>
                      <input
                        type="email"
                        required
                        value={patientProfile.email}
                        onChange={(e) => setPatientProfile({ ...patientProfile, email: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-hidden text-slate-800 font-medium"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Date of Birth (DOB)</label>
                      <input
                        type="date"
                        disabled
                        value={patientProfile.dob}
                        className="w-full bg-slate-100 border border-slate-200 text-slate-500 rounded-lg px-3.5 py-2.5 cursor-not-allowed focus:outline-hidden"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Blood Type Group</label>
                      <input
                        type="text"
                        disabled
                        value={patientProfile.bloodType}
                        className="w-full bg-slate-100 border border-slate-200 text-slate-500 rounded-lg px-3.5 py-2.5 cursor-not-allowed font-mono text-xs focus:outline-hidden"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-700">Emergency Family Contact</label>
                      <input
                        type="text"
                        placeholder="Rahel Demis (+251 911 556677)"
                        value={patientProfile.emergencyContact}
                        onChange={(e) => setPatientProfile({ ...patientProfile, emergencyContact: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-hidden text-slate-800 font-medium"
                      />
                    </div>

                    <div className="sm:col-span-2 h-px bg-slate-100 my-4"></div>

                    <div className="sm:col-span-2 bg-emerald-50 border border-emerald-100 rounded-xl p-5 space-y-4">
                      <div>
                        <span className="text-[10px] text-emerald-800 font-bold uppercase tracking-widest block">Active Health Welfare coverage Scheme</span>
                        <p className="text-[11px] text-emerald-600 italic">This card status handles co-payment discounts dynamically across pathology labs and outpatient consult fees.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] uppercase font-bold text-slate-600 font-sans">Insurance Provider Cover</label>
                          <input
                            type="text"
                            required
                            value={patientProfile.insuranceProvider}
                            onChange={(e) => setPatientProfile({ ...patientProfile, insuranceProvider: e.target.value })}
                            className="bg-white border border-emerald-200 rounded-lg px-3 py-2 mt-1 focus:outline-hidden focus:border-emerald-500 font-medium text-slate-800"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] uppercase font-bold text-slate-600 font-sans">Active Scheme Policy Code</label>
                          <input
                            type="text"
                            required
                            value={patientProfile.insurancePolicy}
                            onChange={(e) => setPatientProfile({ ...patientProfile, insurancePolicy: e.target.value })}
                            className="bg-white border border-emerald-200 rounded-lg px-3 py-2 mt-1 focus:outline-hidden focus:border-emerald-500 font-mono text-slate-800"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-2 pt-4 border-t border-slate-100 flex justify-end">
                      <button
                        type="submit"
                        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xs shadow-xs transition"
                      >
                        Update Portal Settings
                      </button>
                    </div>
                  </form>
                </div>
              )}

            </div>
          </div>
        )}

      </div>

      {/* PORTAL BOOK APPOINTMENT MODAL (IF TRIGGERED) */}
      {addNewAptOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4 backdrop-blur-xs font-sans">
          <div className="bg-white rounded-2xl max-w-lg w-full border border-slate-150 shadow-2xl relative overflow-hidden">
            
            <div className="bg-slate-900 text-white p-6 relative">
              <h4 className="text-sm font-bold uppercase tracking-wider">Book New Consulting Ticket</h4>
              <p className="text-xs text-slate-300 mt-1">Select clinical ward and practitioner. Free updates issued on validation.</p>
              <button
                onClick={() => setAddNewAptOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-lg text-xs font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePortalBooking} className="p-6 space-y-4 text-xs font-sans">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase">Select Clinic Ward</label>
                  <select
                    required
                    value={bookingForm.deptId}
                    onChange={(e) => setBookingForm({ ...bookingForm, deptId: e.target.value, doctorId: '' })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 mt-1 focus:outline-hidden"
                  >
                    <option value="">-- Choose department --</option>
                    {DEPARTMENTS.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase">Specialist Practitioner</label>
                  <select
                    value={bookingForm.doctorId}
                    onChange={(e) => setBookingForm({ ...bookingForm, doctorId: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 mt-1 focus:outline-hidden"
                  >
                    <option value="">-- Any On-duty on ward --</option>
                    {DOCTORS.filter(d => !bookingForm.deptId || d.departmentId === bookingForm.deptId).map(dr => (
                      <option key={dr.id} value={dr.id}>{dr.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase">Preferred Date</label>
                  <input
                    type="date"
                    required
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2.5 mt-1 focus:outline-hidden"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-700 uppercase">Hour Slot</label>
                  <select
                    required
                    value={bookingForm.time}
                    onChange={(e) => setBookingForm({ ...bookingForm, time: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 mt-1 focus:outline-hidden"
                  >
                    <option value="">-- Click to choose --</option>
                    <option value="09:00 AM">09:00 AM Outpost</option>
                    <option value="10:30 AM">10:30 AM Outpost</option>
                    <option value="11:30 AM">11:30 AM Outpost</option>
                    <option value="02:00 PM">02:00 PM Outpost</option>
                    <option value="03:30 PM">03:30 PM Outpost</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold text-slate-700 uppercase">Symptoms Context (Reason for session)</label>
                <textarea
                  rows={2}
                  placeholder="Describe your current status..."
                  value={bookingForm.reason}
                  onChange={(e) => setBookingForm({ ...bookingForm, reason: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 mt-1 focus:outline-hidden"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAddNewAptOpen(false)}
                  className="px-4 py-2 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition"
                >
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
}
