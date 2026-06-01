import React, { useState, useMemo } from 'react';
import { DEPARTMENTS, DOCTORS } from '../data';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, ArrowRight, ShieldCheck, Printer } from 'lucide-react';

interface AppointmentBookingProps {
  initialDoctorId?: string;
  initialDeptId?: string;
  onSuccess: (appointmentDetails: any) => void;
}

export default function AppointmentBooking({ initialDoctorId = '', initialDeptId = '', onSuccess }: AppointmentBookingProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    departmentId: initialDeptId || (initialDoctorId ? DOCTORS.find(d => d.id === initialDoctorId)?.departmentId || '' : ''),
    doctorId: initialDoctorId,
    date: '',
    time: '',
    reason: '',
    insuranceProvider: '',
    insuranceNum: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [createdApt, setCreatedApt] = useState<any>(null);

  const selectedDeptModel = useMemo(() => {
    return DEPARTMENTS.find(d => d.id === formData.departmentId);
  }, [formData.departmentId]);

  const availableDoctors = useMemo(() => {
    if (!formData.departmentId) return DOCTORS;
    return DOCTORS.filter(d => d.departmentId === formData.departmentId);
  }, [formData.departmentId]);

  const handleDeptChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const dId = e.target.value;
    setFormData(prev => ({
      ...prev,
      departmentId: dId,
      doctorId: '' // Reset doctor when dept changes
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert('Please fill out all mandatory fields: Full Name, Phone, Appointment Date, and Preferred Hour.');
      return;
    }

    const doctorName = DOCTORS.find(d => d.id === formData.doctorId)?.name || 'General On-Call Consultant';
    const deptName = DEPARTMENTS.find(d => d.id === formData.departmentId)?.name || 'General Health Clinic';

    const mockApt = {
      id: 'BGH-' + Math.floor(100000 + Math.random() * 90000),
      ...formData,
      doctorName,
      deptName,
      status: 'In Review',
      fee: selectedDeptModel?.id === 'emergency' ? 0 : 500 // In Birr
    };

    setCreatedApt(mockApt);
    setSubmitted(true);
    onSuccess(mockApt);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      departmentId: '',
      doctorId: '',
      date: '',
      time: '',
      reason: '',
      insuranceProvider: '',
      insuranceNum: ''
    });
    setSubmitted(false);
    setCreatedApt(null);
  };

  return (
    <section className="py-12 bg-slate-50 min-h-screen flex items-center justify-center font-sans" id="booking-portal">
      <div className="max-w-4xl w-full px-4">
        
        {/* Progress Tracker Banner */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12">
          
          {submitted && createdApt ? (
            /* Submission Confirmation page */
            <div className="p-8 md:p-12 md:col-span-12 text-center" id="booking-success-box">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4 text-emerald-600">
                <CheckCircle className="w-10 h-10 animate-scale" />
              </div>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
                Registration Confirmed
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-3 tracking-tight">
                Your Appointment has been Registered!
              </h2>
              <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed mt-2">
                A confirmation SMS code has been routed to client contact: <strong className="text-slate-800">{createdApt.phone}</strong>. Please save the clinical receipt token details below prior to arrival.
              </p>

              {/* Digital Consultation Slip */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-left max-w-xl mx-auto my-8 space-y-4 font-mono relative">
                <div className="absolute right-4 top-4 text-emerald-600 bg-emerald-50 text-[10px] uppercase font-bold py-1 px-2.5 rounded-sm border border-emerald-100">
                  {createdApt.status}
                </div>
                <div className="border-b border-dashed border-slate-200 pb-3 flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 tracking-tight font-sans uppercase">Bishoftu Hospital Clinical Slip</h4>
                    <span className="text-[10px] text-slate-400">Slip ID: {createdApt.id}</span>
                  </div>
                  <button onClick={handlePrint} className="p-1.5 bg-white border border-slate-200 hover:text-blue-600 text-slate-500 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer">
                    <Printer className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Print Slip</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">PATIENT NAME:</span>
                    <span className="font-bold">{createdApt.name}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">DEPARTMENT / WARD:</span>
                    <span>{createdApt.deptName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">ASSIGNED DOCTOR:</span>
                    <span className="font-bold">{createdApt.doctorName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">CONSULTATION DATE:</span>
                    <span>{createdApt.date} ({createdApt.time})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">ADMISSION FEE ESTIMATE:</span>
                    <span className="text-blue-700 font-bold">{createdApt.fee > 0 ? `${createdApt.fee} ETB` : 'Covered / Under Care'}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block font-sans">INSURANCE COVERAGE:</span>
                    <span>{createdApt.insuranceProvider ? `${createdApt.insuranceProvider} - ${createdApt.insuranceNum}` : 'Out of Pocket / Self-Pay'}</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-slate-200 pt-3 text-[11px] text-slate-500 font-sans space-y-1">
                  <span className="font-bold text-slate-700 block mb-1">Important Instructions:</span>
                  <p>• Arrive at the lobby reception desks <strong className="text-slate-800">15 minutes</strong> prior to the slot hour.</p>
                  {createdApt.departmentId === 'laboratory' && (
                    <p className="text-amber-700 font-bold">• FASTING PROTOCOL REQUIRED: Please do not consume food or juice for 8-10 hours prior to the blood test slot.</p>
                  )}
                  <p>• Please bring a valid National Identification Card or Kebele Residency ID.</p>
                </div>
              </div>

              <div className="flex justify-center gap-3">
                <button
                  onClick={handleReset}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold rounded-lg transition"
                >
                  Book Another Appointment
                </button>
              </div>
            </div>
          ) : (
            /* Main Form Elements */
            <>
              {/* Sidebar Info Section */}
              <div className="p-8 bg-slate-900 text-white md:col-span-4 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">
                    Bishoftu Hospital Registration
                  </span>
                  <h3 className="text-xl font-extrabold tracking-tight mt-1">
                    Book Consultations Online
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed mt-3">
                    Submit your booking in less than two minutes. Our triage team will review your preferred timeline and issue confirmation slips instantly via SMS text.
                  </p>
                </div>

                {/* Local guidelines & reminders */}
                <div className="space-y-4 mt-8">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">Ministry Endorsed</span>
                      <p className="text-[10px] text-slate-400">Integrated directly with the Federal Health Info Exchange guidelines.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">Emergency Admissions</span>
                      <p className="text-[10px] text-slate-400">Do not book online for severe chest pain, major bleeding or respiratory failures. Call +251 114 330 330 immediately.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                  Ada'a Zone Support Desk
                </div>
              </div>

              {/* Booking Interactive Registry Form */}
              <form onSubmit={handleSubmit} className="p-8 md:p-10 md:col-span-8 space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Personal Information</h3>
                  <p className="text-xs text-slate-400">Fill in accurate patient credentials as written on standard government IDs.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                      <span>Patient Full Name <span className="text-rose-500">*</span></span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        required
                        placeholder="e.g. Abebe Demis"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 pl-9 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                      />
                      <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  {/* Phone number */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                      <span>Mobile SMS No <span className="text-rose-500">*</span></span>
                      <span className="text-[10px] text-slate-400 font-mono">+251 XXX XXX XXX</span>
                    </label>
                    <div className="relative">
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +251 911 223344"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 pl-9 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                      />
                      <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  {/* Email address */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      Email Address <span className="text-slate-400 text-[10px] font-normal">(Optional)</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="e.g. client@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 pl-9 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                      />
                      <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  {/* Legal Insurance Checkbox Selectors */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      Insurance Provider <span className="text-slate-400 text-[10px] font-normal">(Optional)</span>
                    </label>
                    <select
                      value={formData.insuranceProvider}
                      onChange={(e) => setFormData(prev => ({ ...prev, insuranceProvider: e.target.value }))}
                      className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">-- No Insurance / Out of Pocket --</option>
                      <option value="FHIA">Federal Health Insurance Agency (FHIA)</option>
                      <option value="Oromia Community Scheme">Oromia Community Health (CBHI)</option>
                      <option value="Medco Insurance">Medco Private Cover</option>
                      <option value="corporate">Corporate Private Employer Plan</option>
                    </select>
                  </div>
                </div>

                {formData.insuranceProvider && (
                  <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex flex-col sm:flex-row gap-3">
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-emerald-800 uppercase tracking-wide block">
                        Insurance Scheme / Policy Number
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter full card scheme code"
                        value={formData.insuranceNum}
                        onChange={(e) => setFormData(prev => ({ ...prev, insuranceNum: e.target.value }))}
                        className="w-full text-xs text-slate-800 bg-white border border-emerald-200 rounded-lg px-3 py-2 mt-1 focus:outline-hidden focus:border-emerald-500"
                      />
                    </div>
                  </div>
                )}

                <div className="h-px bg-slate-100 my-4"></div>

                <div>
                  <h3 className="text-base font-bold text-slate-900">Ward & Clinical Selections</h3>
                  <p className="text-xs text-slate-400">Select which clinical discipline and practitioner you intend to book.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Select Department */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      Clinical Department <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.departmentId}
                      onChange={handleDeptChange}
                      required
                      className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">-- Click to choose Ward --</option>
                      {DEPARTMENTS.map(d => (
                        <option key={d.id} value={d.id}>{d.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Select Doctor */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      Medical Practitioner <span className="text-slate-400 text-[10px] font-normal">(Optional)</span>
                    </label>
                    <select
                      value={formData.doctorId}
                      onChange={(e) => setFormData(prev => ({ ...prev, doctorId: e.target.value }))}
                      className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">-- Any Availabile Specialist on ward --</option>
                      {availableDoctors.map(dr => (
                        <option key={dr.id} value={dr.id}>{dr.name} ({dr.specialty})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Select Date */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
                      <span>Appointment Date <span className="text-rose-500">*</span></span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                        className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 pl-9 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                      />
                      <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    </div>
                  </div>

                  {/* Select Time Slot */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">
                      Preferred Consulting Slot <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData(prev => ({ ...prev, time: e.target.value }))}
                      required
                      className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                    >
                      <option value="">-- Choose hour slot --</option>
                      <option value="09:00 AM">09:00 AM - 10:00 AM (Morning Outpost)</option>
                      <option value="10:30 AM">10:30 AM - 11:30 AM (Morning Outpost)</option>
                      <option value="11:30 AM">11:30 AM - 12:30 PM (Morning Outpost)</option>
                      <option value="02:00 PM">02:00 PM - 03:00 PM (Afternoon Outpost)</option>
                      <option value="03:30 PM">03:30 PM - 04:30 PM (Afternoon Outpost)</option>
                    </select>
                  </div>
                </div>

                {/* Reason for Visit */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">
                    Brief Care Notes / Diagnosis History <span className="text-slate-400 text-[10px] font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      placeholder="Discuss symptoms or mention if this is a follow-up consultation..."
                      value={formData.reason}
                      onChange={(e) => setFormData(prev => ({ ...prev, reason: e.target.value }))}
                      className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 pl-9 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
                    />
                    <FileText className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  </div>
                </div>

                {/* Actions Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
                  <span className="text-[10px] text-slate-400 leading-relaxed max-w-xs block font-mono">
                    By submitting, you agree to receive transaction notification updates automatically via SMS.
                  </span>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>Register Booking</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </>
          )}

        </div>
      </div>
    </section>
  );
}
