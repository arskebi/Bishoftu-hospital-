import React from 'react';
import { HeartPulse, PhoneCall, MapPin, Mail, Clock, HelpCircle } from 'lucide-react';

interface FooterProps {
  onNavClick: (tabId: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { id: 'departments', label: 'Medical Departments' },
    { id: 'doctors', label: 'Consultant Doctors' },
    { id: 'services', label: 'Outpatient Services' },
    { id: 'about', label: 'About Bishoftu Hospital' },
    { id: 'health-tips', label: 'Patient Education & Tips' },
    { id: 'careers', label: 'Job Opportunities' }
  ];

  const legalLinks = [
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'terms', label: 'Terms of Use' },
    { id: 'accessibility', label: 'Accessibility Guidelines' }
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800" id="app-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand & Mission Statement Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <HeartPulse className="w-5.5 h-5.5 text-emerald-300" />
            </div>
            <div>
              <h2 className="text-md font-bold text-white tracking-tight">Bishoftu Hospital</h2>
              <span className="text-[10px] text-emerald-400 font-semibold tracking-wider block uppercase">
                Oromia Health Bureau
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mt-2">
            Providing empathetic, high-fidelity medical and diagnostic therapies for Addis Ababa surrounding zones and Oromia. Your health and comfort is our primary clinical oath.
          </p>
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-200 block mb-2">Connect with our Registry</span>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-emerald-600 text-white transition-colors text-xs font-bold">F</a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-emerald-600 text-white transition-colors text-xs font-bold">T</a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-emerald-600 text-white transition-colors text-xs font-bold">L</a>
              <a href="#" className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center hover:bg-emerald-600 text-white transition-colors text-xs font-bold">Y</a>
            </div>
          </div>
        </div>

        {/* Operating Hours Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase border-l-2 border-emerald-500 pl-2">
            Clinical Hours
          </h3>
          <ul className="space-y-3.5 text-xs">
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block">Emergency & Accident Unit</span>
                <span className="text-emerald-400 font-medium">Open 24 Hours / 7 Days</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-200 block">Outpatient Clinics (OPD)</span>
                <span>Monday - Friday: 08:00 AM - 05:00 PM</span>
                <span className="block mt-0.5">Saturday: 08:30 AM - 12:30 PM</span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <HelpCircle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-200 block">Pharmacy & Labs</span>
                <span>24/7 on-call pharmacist availability</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase border-l-2 border-blue-500 pl-2">
            Quick Navigation
          </h3>
          <ul className="space-y-2.5 text-xs">
            {quickLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => onNavClick(link.id)}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-hidden"
                  id={`footer-nav-link-${link.id}`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacts & Location Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase border-l-2 border-emerald-500 pl-2">
            Get In Touch
          </h3>
          <ul className="space-y-3.5 text-xs text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                Ada'a District Road, Near Crater Lakes,
                Bishoftu, East Shewa Zone,
                Oromia Region, Ethiopia
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <PhoneCall className="w-4 h-4 text-blue-400 shrink-0" />
              <div>
                <span className="block">Direct: +251 114 330 330</span>
                <span className="block">Alternative: +251 911 445 566</span>
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-slate-400 shrink-0" />
              <span>registry@bishoftuhospital.gov.et</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Internal Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-10 border-t border-slate-800"></div>

      {/* Footer base metadata */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
        <div>
          <span>© {currentYear} Bishoftu General Hospital. Accredited by Ministry of Health & Oromia Health Bureau, Ethiopia. All rights reserved.</span>
        </div>
        <div className="flex flex-wrap gap-4">
          {legalLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavClick(link.id)}
              className="hover:text-blue-400 transition-colors text-slate-500 font-bold cursor-pointer"
              id={`footer-legal-${link.id}`}
            >
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
