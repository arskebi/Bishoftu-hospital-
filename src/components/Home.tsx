import React, { useState } from 'react';
import * as Icons from 'lucide-react';

interface HomeProps {
  onNavClick: (tabId: string) => void;
  onPortalToggle: () => void;
  onSuccess: (msg: string) => void;
}

export default function Home({ onNavClick, onPortalToggle, onSuccess }: HomeProps) {
  const [quickInquiry, setQuickInquiry] = useState({ name: '', phone: '', subject: 'appointment_help' });
  const [inquiryDone, setInquiryDone] = useState(false);

  const handleQuickInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInquiry.name || !quickInquiry.phone) {
      alert('Please provide Name and Phone numbers.');
      return;
    }
    setInquiryDone(true);
    onSuccess('Request submitted! Our Ada’a zone desk will call you back within 1 hour.');
  };

  const localHighlights = [
    { title: 'Emergency 24/7 Ward', desc: 'Board specialists on-shift around the clock with responsive ambulances.', icon: <Icons.Activity className="w-5 h-5 text-rose-500" /> },
    { title: 'Digital Patient Portal', desc: 'Securely check electronic pathology results, prescriptions & cashless bills.', icon: <Icons.UserCheck className="w-5 h-5 text-emerald-500" /> },
    { title: 'Community Health Outreach', desc: 'Maternity vaccines, regional malaria prevention & hypertension clinic checks.', icon: <Icons.HeartPulse className="w-5 h-5 text-blue-500" /> }
  ];

  const statistics = [
    { value: '300K+', label: 'Ada’a Zone Patients Served' },
    { value: '18+', label: 'Board Specialists Consultants' },
    { value: '24/7', label: 'Emergency Trauma Coverage' },
    { value: '100%', label: 'Cashless Telebirr Integration' }
  ];

  const quickLinksData = [
    { id: 'departments', title: 'Clinical Departments', sub: 'Explore Emergency, Surgery, and ward structures', color: 'border-l-4 border-blue-500' },
    { id: 'doctors', title: 'Consultant Doctors', sub: 'Browse specialist hours and biography ratings', color: 'border-l-4 border-emerald-500' },
    { id: 'health-tips', title: 'Patient Education Tips', sub: 'Prevent malaria, hypertension & cold viruses', color: 'border-l-4 border-teal-500' },
    { id: 'careers', title: 'Careers & Opportunities', sub: 'Join our nursing or medical diagnostic divisions', color: 'border-l-4 border-indigo-500 font-bold' }
  ];

  return (
    <div className="font-sans bg-slate-50 min-h-screen" id="home-view-container">
      
      {/* 1. HERO HIGH-IMPACT SECTION WITH ROUNDED 3XL CARD AS PER NATURAL TONES THEME */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4" id="home-hero">
        <div className="relative bg-blue-900 rounded-3xl overflow-hidden text-white p-8 lg:p-12 shadow-xl border border-blue-800 flex flex-col lg:flex-row justify-between items-center gap-8">
          {/* Background Image Overlay from Design HTML */}
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80')] bg-cover bg-center"></div>
          
          <div className="relative z-10 lg:w-7/12 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[10px] text-blue-200 font-bold tracking-wider uppercase">
              <Icons.ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Oromia Health Bureau Accredited</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-sans leading-tight">
              Compassionate Care in the <br />
              <span className="text-emerald-400">Heart of Bishoftu</span>
            </h2>

            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-xl font-sans">
              State-of-the-art medical services providing excellence in healthcare to the Oromia region. From our 24/7 Emergency trauma center and maternity wings to digital biochemistry and path-laboratory systems, we offer certified high-fidelity therapies.
            </p>

            {/* Backdrop highlights styled like the custom Natural Tones layout */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/25">
                <p className="text-[10px] text-blue-200">Open Hours</p>
                <p className="text-sm font-bold">24/7 Care</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/25">
                <p className="text-[10px] text-blue-200">Specialists</p>
                <p className="text-sm font-bold">18+ Doctors</p>
              </div>
              <div className="bg-white/10 backdrop-blur-md p-3.5 rounded-xl border border-white/25">
                <p className="text-[10px] text-blue-200">Capacity</p>
                <p className="text-sm font-bold">200 Beds</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavClick('appointment')}
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full text-xs transition duration-150 shadow-md cursor-pointer inline-flex items-center gap-1.5"
                id="hero-cta-book"
              >
                <Icons.CalendarDays className="w-3.5 h-3.5 text-emerald-100 shrink-0" />
                <span>Book Appointment</span>
              </button>
              
              <button
                onClick={onPortalToggle}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-full text-xs transition duration-150 cursor-pointer inline-flex items-center gap-1.5"
                id="hero-cta-portal"
              >
                <Icons.UserCheck className="w-3.5 h-3.5 shrink-0 text-white/80" />
                <span>Patient Portal Login</span>
              </button>
            </div>
          </div>

          {/* Right Side Fast Register Card within the card structure */}
          <div className="relative z-10 lg:w-5/12 w-full bg-white text-slate-800 rounded-2xl p-6 shadow-2xl border border-slate-100">
            {inquiryDone ? (
              <div className="text-center p-6 space-y-4">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <Icons.CheckCircle className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold text-slate-900">Immediate Callback Booked!</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  We have registered your callback request on the Bishoftu queue. An expert representative will call your number to complete appointment arrangements.
                </p>
                <button
                  onClick={() => { setQuickInquiry({ name: '', phone: '', subject: 'appointment_help' }); setInquiryDone(false); }}
                  className="px-4 py-2 bg-blue-50 text-blue-600 font-bold rounded-lg text-xs hover:bg-blue-100"
                >
                  New request
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuickInquirySubmit} className="space-y-4">
                <div>
                  <span className="text-[9px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-sm uppercase tracking-wide block w-max">
                    Quick Consultation Registry
                  </span>
                  <h3 className="text-sm font-black text-slate-900 mt-1">Get Immediate Consultation Help</h3>
                  <p className="text-[11px] text-slate-500">Provide contact details, and our local desk will reach back shortly.</p>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Abebe Demis"
                    value={quickInquiry.name}
                    onChange={(e) => setQuickInquiry({ ...quickInquiry, name: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 focus:outline-hidden focus:border-blue-500 placeholder-slate-400"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase">Phone Number (+251) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +251 911 223344"
                    value={quickInquiry.phone}
                    onChange={(e) => setQuickInquiry({ ...quickInquiry, phone: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 focus:outline-hidden focus:border-blue-500 placeholder-slate-400"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase">Clinical Subject</label>
                  <select
                    value={quickInquiry.subject}
                    onChange={(e) => setQuickInquiry({ ...quickInquiry, subject: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden focus:border-blue-500 text-slate-700"
                  >
                    <option value="appointment_help">Need Help Scheduling General Visit</option>
                    <option value="pathology_labs">Inquire Pathology / Laboratory findings</option>
                    <option value="maternity_NICU">Maternity & Child Vaccine Guidelines</option>
                    <option value="pharmacy_refill">Pharmacy / Active prescription stock check</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full px-4 py-2.5 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-lg text-xs shadow-md transition-all cursor-pointer"
                >
                  Register Callback Slot
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 2. URGENT EMERGENCY BANNER */}
      <section className="bg-rose-50 border-y border-rose-100 py-4 px-4 sm:px-6 lg:px-8 my-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-rose-600 text-white flex items-center justify-center shrink-0">
              <Icons.ShieldAlert className="w-5 h-5 animate-pulse text-white" />
            </div>
            <div>
              <span className="text-xs font-bold text-rose-900 uppercase block tracking-wider">Accident & Urgent Trauma Admissions (24/7 ER)</span>
              <p className="text-[11px] text-rose-700 font-sans">For immediate ambulance transit or chest pains in East Shewa Zone, reach our emergency desk directly.</p>
            </div>
          </div>
          <a
            href="tel:+251114330330"
            className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-full transition inline-flex items-center gap-1.5 focus:outline-hidden cursor-pointer"
          >
            <Icons.PhoneCall className="w-3.5 h-3.5 text-white" />
            <span>Emergency: +251 11 433 0000</span>
          </a>
        </div>
      </section>

      {/* 3. LOCAL CLINICAL HIGHLIGHTS */}
      <section className="py-16 bg-white font-sans" id="home-clinical-highlights">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider block w-max mx-auto">
              Primary Medical Oath
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-2 tracking-tight">
              A High-Fidelity Medical Campus Built for Ethiopia
            </h2>
            <p className="text-xs text-slate-500 mt-2 max-w-xl mx-auto leading-relaxed">
              Serving the Ada’a agricultural hub and holiday craters, we integrate traditional Ethiopian hospitality values with modern digital pathology metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {localHighlights.map((highlight, index) => {
              // Custom colors matching the Natural Tones theme
              const isMaternity = highlight.title.includes('Outreach') || highlight.title.includes('Maternity');
              const iconBg = isMaternity ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600';
              
              return (
                <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs flex flex-col gap-4 hover:shadow-md transition-all duration-150">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${iconBg}`}>
                    {highlight.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm mb-1">{highlight.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">{highlight.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. STATISTICS */}
      <section className="bg-slate-900 text-white py-12 rounded-3xl max-w-7xl mx-auto my-12 px-4 sm:px-6 lg:px-8 border border-slate-800 shadow-inner" id="home-stats-panel">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {statistics.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono tracking-tight">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-sans">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PUBLIC CHANNELS QUICK LINKS DIRECTORIES */}
      <section className="py-16 bg-slate-50 font-sans border-t border-slate-100" id="home-navigation-grids">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-slate-500 bg-slate-200 px-3 py-1 rounded-full uppercase tracking-wider block w-max mx-auto">
              Hospital Repositories
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Browse Clinician Directories & Resources
            </h2>
            <p className="text-xs text-slate-500 mt-2 font-sans">
              Navigate to clinic lists, careers boards, health articles, or executive members biography folders.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickLinksData.map((link) => (
              <div
                key={link.id}
                onClick={() => onNavClick(link.id)}
                className={`bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-150 cursor-pointer hover:border-blue-300 hover:scale-101 border border-slate-200/60 flex flex-col justify-between ${link.color}`}
              >
                <div>
                  <h3 className="text-xs font-bold text-slate-905 font-sans uppercase tracking-wider">{link.title}</h3>
                  <p className="text-[11px] text-slate-500 font-sans leading-relaxed mt-2">{link.sub}</p>
                </div>
                <span className="text-xs text-blue-600 font-bold hover:underline mt-5 flex items-center gap-0.5">
                  <span>Browse Category</span>
                  <Icons.ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
