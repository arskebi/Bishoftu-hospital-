import React, { useState } from 'react';
import { PhoneCall, CalendarDays, Search, User, Menu, X, Landmark, HeartPulse } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  portalOpen: boolean;
  setPortalOpen: (open: boolean) => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

export default function Header({
  activeTab,
  setActiveTab,
  portalOpen,
  setPortalOpen,
  onSearch,
  searchQuery
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearchBox, setShowSearchBox] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'departments', label: 'Departments' },
    { id: 'services', label: 'Our Services' },
    { id: 'doctors', label: 'Specialists' },
    { id: 'about', label: 'About Us' },
    { id: 'health-tips', label: 'Health Tips' },
    { id: 'faq', label: 'FAQs' },
    { id: 'careers', label: 'Careers' }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setPortalOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePortalToggle = () => {
    setPortalOpen(!portalOpen);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm" id="app-header">
      {/* Emergency & Quick Info Bar */}
      <div className="bg-red-600 text-white text-xs py-1.5 px-4 sm:px-6 md:px-8 flex flex-col sm:flex-row justify-between items-center gap-2 font-bold">
        <div className="flex flex-wrap items-center justify-center gap-4 text-white">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
            Ada'a District, Bishoftu, Ethiopia
          </span>
          <span className="hidden sm:inline text-white/40">|</span>
          <span className="flex items-center gap-1">
            <span className="font-semibold text-white font-mono">OPD Hours:</span> Mon - Sat, 08:00 AM - 05:00 PM
          </span>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="tel:+251114330330"
            className="flex items-center gap-1.5 text-white hover:text-red-100 transition-colors bg-white/10 px-2.5 py-0.5 rounded-sm font-semibold"
            id="emergency-top-link"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Emergency Support: 991 / +251 11 433 0000</span>
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
        {/* Brand Identity */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-3 cursor-pointer select-none group"
          id="hospital-logo"
        >
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
            <HeartPulse className="w-5.5 h-5.5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-blue-900 tracking-tight leading-none uppercase">
              Bishoftu
            </h1>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block mt-0.5 font-sans">
              General Hospital
            </span>
          </div>
        </div>

        {/* Desktop Interactive Search Bar */}
        <div className="hidden lg:flex items-center flex-1 max-w-xs mx-8 relative">
          <div className="flex items-center bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200 w-full shadow-inner">
            <Search className="w-3.5 h-3.5 text-slate-400 mr-2 shrink-0" />
            <input
              type="text"
              placeholder="Search doctors, wards..."
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              className="bg-transparent border-none text-xs focus:outline-hidden w-full text-slate-800 placeholder-slate-400"
              id="desktop-search-input"
            />
          </div>
        </div>

        {/* Desktop Navigation Links Container */}
        <nav className="hidden xl:flex items-center gap-5 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-xs font-semibold tracking-wide transition-all duration-150 cursor-pointer ${
                activeTab === item.id && !portalOpen
                  ? 'text-blue-600 font-bold border-b border-blue-600 pb-0.5'
                  : 'text-slate-600 hover:text-blue-600'
              }`}
              id={`nav-link-${item.id}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* CTAs */}
        <div className="flex items-center gap-4">
          {/* Patient Portal CTA */}
          <button
            onClick={handlePortalToggle}
            className={`text-xs font-bold transition-all duration-150 cursor-pointer ${
              portalOpen
                ? 'text-slate-900 border-b-2 border-slate-900 pb-0.5'
                : 'text-blue-600 hover:text-blue-700'
            }`}
            id="portal-toggle-btn"
          >
            <span>{portalOpen ? 'Public Website' : 'Patient Portal'}</span>
          </button>

          {/* Book Appointment CTA */}
          <button
            onClick={() => handleNavClick('appointment')}
            className="hidden sm:flex items-center gap-1.5 bg-emerald-600 text-white px-5 py-2 rounded-full text-xs font-bold shadow-md hover:bg-emerald-700 hover:shadow-lg transition-all cursor-pointer active:translate-y-px"
            id="header-book-appointment-btn"
          >
            <CalendarDays className="w-3.5 h-3.5 text-white shrink-0" />
            <span>Book Appointment</span>
          </button>

          {/* Quick Search Toggle (For smaller layouts) */}
          <button
            onClick={() => setShowSearchBox(!showSearchBox)}
            className="lg:hidden p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Search page"
            id="search-toggle-btn"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Responsive Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
            id="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Expanded Simple Search Box (Mobile/Tablet) */}
      {showSearchBox && (
        <div className="lg:hidden px-4 pb-3.5 pt-1.5 border-t border-slate-100 bg-white shadow-xs">
          <div className="relative">
            <input
              type="text"
              placeholder="Search services, doctors, articles..."
              value={searchQuery}
              onChange={(e) => onSearch(e.target.value)}
              className="w-full text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2 pl-9 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
              id="mobile-search-input"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>
      )}

      {/* Mobile Sidebar & Dropdown Menu Container */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-100 shadow-xl absolute top-full left-0 w-full max-h-screen overflow-y-auto z-40 transition-all font-sans">
          <nav className="p-4 flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                  activeTab === item.id && !portalOpen
                    ? 'bg-blue-50 text-blue-700 font-bold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-blue-600'
                }`}
                id={`mobile-nav-link-${item.id}`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="h-px bg-slate-100 my-2"></div>
            
            <button
              onClick={() => handleNavClick('appointment')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-all"
              id="mobile-book-btn"
            >
              <CalendarDays className="w-4 h-4 text-white" />
              <span>Book Appointment Now</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
