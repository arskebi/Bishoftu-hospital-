import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Portal from './components/Portal';
import DoctorsList from './components/DoctorsList';
import DepartmentsList from './components/DepartmentsList';
import AppointmentBooking from './components/AppointmentBooking';
import {
  ContactPage, AboutUsPage, NewsTipsPage, FAQPage, CareersPage, LegalTermsPage
} from './components/PublicPages';
import { PhoneCall, HeartPulse, Sparkles, X, CheckCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [portalOpen, setPortalOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Floating Toast alert notification states
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const displayToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  const handleBookAppointmentFromGrid = (docOrDeptId: string) => {
    setActiveTab('appointment');
    setPortalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between tracking-normal antialiased selection:bg-blue-100 font-sans" id="app-root-container">
      
      {/* 1. STICKY DYNAMIC HEADER */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        portalOpen={portalOpen}
        setPortalOpen={setPortalOpen}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />

      {/* 2. MAIN CORE LAYOUT ORCHESTRATOR */}
      <main className="flex-grow">
        {portalOpen ? (
          /* Secure Patient Portal Panel */
          <Portal />
        ) : (
          /* Public Website Layout and Tabs Router */
          <>
            {activeTab === 'home' && (
              <Home
                onNavClick={setActiveTab}
                onPortalToggle={() => setPortalOpen(true)}
                onSuccess={displayToast}
              />
            )}

            {activeTab === 'departments' && (
              <DepartmentsList
                onBookAppointment={handleBookAppointmentFromGrid}
                searchQuery={searchQuery}
              />
            )}

            {activeTab === 'services' && (
              <DepartmentsList
                onBookAppointment={handleBookAppointmentFromGrid}
                searchQuery={searchQuery}
              />
            )}

            {activeTab === 'doctors' && (
              <DoctorsList
                onBookAppointment={handleBookAppointmentFromGrid}
                searchQuery={searchQuery}
              />
            )}

            {activeTab === 'about' && <AboutUsPage />}

            {activeTab === 'health-tips' && <NewsTipsPage />}

            {activeTab === 'faq' && <FAQPage />}

            {activeTab === 'careers' && <CareersPage />}

            {activeTab === 'appointment' && (
              <AppointmentBooking
                onSuccess={(details) => {
                  displayToast(`Consultation slip registered successfully under Code: ${details.id}`);
                }}
              />
            )}

            {activeTab === 'privacy' && <LegalTermsPage defaultSection="privacy" />}
            {activeTab === 'terms' && <LegalTermsPage defaultSection="terms" />}
            {activeTab === 'accessibility' && <LegalTermsPage defaultSection="accessibility" />}
          </>
        )}
      </main>

      {/* 3. DYNAMIC FOOTER SECTION */}
      <Footer
        onNavClick={(tabId) => {
          setActiveTab(tabId);
          setPortalOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* 4. UNIVERSAL EMBEDDED EMERGENCY PANIC HOTLINE BUTTON (Visible on every page bottom-right) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2" id="universal-emergency-panic-wing">
        <a
          href="tel:+251114330330"
          className="flex items-center gap-2 px-4 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-full shadow-2xl hover:shadow-rose-600/30 hover:scale-105 transition-all outline-hidden cursor-pointer"
          title="Direct Emergency Ward Hotline Line"
        >
          <PhoneCall className="w-4.5 h-4.5 text-white animate-bounce" />
          <span className="font-sans">Emergency Clinic: 991</span>
        </a>
      </div>

      {/* 5. FLOATING DYNAMIC SYSTEM TOAST NOTIFICATIONS */}
      {toastMessage && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 max-w-md w-full px-4 animate-slide-down" id="system-dashboard-toast">
          <div className="bg-slate-900 border border-slate-800 text-white px-4 py-3 rounded-xl shadow-2xl flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="flex-1 text-xs font-sans font-medium">
              {toastMessage}
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
