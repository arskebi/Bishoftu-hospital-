import React, { useState, useMemo } from 'react';
import { FAQS, HEALTH_TIPS, JOB_VACANCIES } from '../data';
import { HealthTip, FAQ, JobVacancy } from '../types';
import {
  MapPin, Mail, Phone, Clock, Send, CheckCircle2, ChevronRight,
  BookOpen, Calendar, HelpCircle, ChevronDown, ChevronUp, Briefcase, Award, Users, History, FileText, Upload, Brain
} from 'lucide-react';

interface ContactPageProps {
  onSuccess: (msg: string) => void;
}

/* =========================================================================
   CONTACT COMPONENT
   ========================================================================= */
export function ContactPage({ onSuccess }: ContactPageProps) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      alert('Please fill out Name, Phone, and your inquiry message.');
      return;
    }
    setDone(true);
    onSuccess('Thank you! Your message has been received. Our clinical registry staff will reach out shortly.');
  };

  return (
    <div className="py-12 bg-white font-sans" id="contact-page-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight font-sans">
            Our Campus Address & Emergency Lines
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Have general inquiries or patient feedback? Reach out to our front desk or file digital suggestions below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Quick Contacts Left Box */}
          <div className="lg:col-span-5 bg-slate-900 font-sans text-white p-8 rounded-2xl space-y-6 shadow-xl">
            <div>
              <h3 className="text-lg font-bold tracking-tight">Direct Administration</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Contact our executive reception or clinical departments for referrals, admissions, and reports.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-slate-200 block">Campus Address</span>
                  <p className="text-slate-400 mt-0.5">
                    Ada'a District Road, Near Crater Lakes, Bishoftu, East Shewa Zone, Oromia, Ethiopia
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-slate-200 block">Emergency Telephone Support</span>
                  <p className="text-emerald-400 font-semibold mt-0.5">Emergency direct: 991 or +251 114 330 330</p>
                  <p className="text-slate-400">Regular clinic help: +251 911 445 566</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-slate-200 block">Email Channels</span>
                  <p className="text-slate-400">registry@bishoftuhospital.gov.et</p>
                  <p className="text-slate-400">media@bishoftuhospital.gov.et</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-semibold text-slate-200 block">Facility Standards hours</span>
                  <p className="text-slate-400">Emergency & Ambulance: 24 Hours / 7 Days</p>
                  <p className="text-slate-400">General Consultation: Mon - Sat, 08:00 AM - 05:00 PM</p>
                </div>
              </div>
            </div>

            {/* Interactive Vector Map Grid Indicator */}
            <div className="bg-slate-800 rounded-xl p-4 border border-slate-700/50 space-y-2">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                Geological Satellite Grid Anchor
              </span>
              <div className="h-32 bg-slate-950 rounded-lg border border-slate-800 flex items-center justify-center p-3 text-center relative overflow-hidden">
                {/* Visual Representation of Crater Lake and Road outline using SVG concepts or text */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-950 to-slate-950 opacity-80"></div>
                <div className="z-10">
                  <span className="text-[11px] text-emerald-400 font-bold block">Lake Bishoftu Area Campus</span>
                  <span className="text-[10px] text-slate-500 block mt-1">lat: 8.7523° N, lon: 38.9785° E</span>
                  <p className="text-[10px] bg-slate-800 text-slate-300 py-1 px-2 mt-2 rounded-sm inline-block font-mono">Ada'a Zone Hub Location</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Inquiry Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-8 shadow-sm">
            {done ? (
              <div className="text-center p-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">Message Dispatched!</h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                  Your inquiry message was delivered to our security, clinical and registry triage databases. Expect feedback via your phone number or email within 24 working hours.
                </p>
                <button
                  onClick={() => { setForm({ name: '', email: '', phone: '', subject: '', message: '' }); setDone(false); }}
                  className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold rounded-lg transition"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Digital Direct Inquiry</h3>
                  <p className="text-xs text-slate-400">Complete inputs to reach the administrative support unit.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Almaz Kebede"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">Telephone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +251 9XX XXXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">Email Address (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. contact@domain.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700">Subject Topic</label>
                    <input
                      type="text"
                      placeholder="e.g. Pathology report inquiry, billing checkup"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700">Detailed Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe how we can assist you..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full text-xs bg-white border border-slate-200 rounded-lg px-3 py-2.5 focus:outline-hidden"
                  />
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold font-sans flex items-center gap-1.5 shadow-xs transition"
                  >
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   ABOUT US COMPONENT
   ========================================================================= */
export function AboutUsPage() {
  const Accreditations = [
    { title: 'Federal Ministry of Health', text: 'Certified clinical safety standards and premium accreditation guidelines.' },
    { title: 'Oromia Regional Health Bureau', text: 'Regional support node status with top metrics in maternal survival rates.' },
    { title: 'ISO 9001:2015 Medical standard', text: 'International quality clinical operations and data safety protocols.' }
  ];

  const leaders = [
    { name: 'Dr. Chaltu Gemeda, MD', role: 'Clinical Director & Board Chief', school: 'Jimma University' },
    { name: 'Dr. Yohannes Berhanu, MD', role: 'Head of Emergency Services', school: 'Addis Ababa University' },
    { name: 'Ato Lema Girma, BPharm', role: 'Director of Healthcare Operations', school: 'Gondar University' }
  ];

  return (
    <div className="py-12 bg-white font-sans" id="about-us-view">
      {/* Visual Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Who We Are
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Our History, Mission, and Medical Leadership
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-sans">
            Committed to upgrading healthcare access in East Shewa Zone since our inception.
          </p>
        </div>

        {/* History Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-blue-600">
              <History className="w-5 h-5" />
              <span className="text-xs font-extrabold uppercase tracking-widest font-sans">Our Historic Roots</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">Serving Bishoftu Since 1998</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Founded as a modest regional clinic, Bishoftu Hospital has evolved into a premier general medical facility catering to over 300,000 residents across Ada’a district, Akaki, East Shewa Zone, and the surrounding Oromia region.
            </p>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              With continuous infrastructure support from the Federal Ministry of Health and generous international grants, we have built top-tier operating suites, 24/7 diagnostic pathology laboratories, digital scan centers, and high-quality neonatal intensive critical care wards.
            </p>
          </div>
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <div className="border-l-4 border-blue-600 pl-4">
                <span className="text-slate-400 font-bold uppercase text-[9px] block">OUR VISION</span>
                <p className="text-xs text-slate-700 font-medium italic mt-1">
                  "To lead clinical excellence, digital health integrations, and empathetic treatment delivery, becoming the most trusted healing campus in the Horn of Africa."
                </p>
              </div>
              <div className="border-l-4 border-emerald-500 pl-4">
                <span className="text-slate-400 font-bold uppercase text-[9px] block">OUR MISSION</span>
                <p className="text-xs text-slate-700 font-medium mt-1">
                  "To deliver clinical diagnostics, continuous family education, mother-baby wellness programs, and high-fidelity trauma therapy using advanced safety protocols accessible to patients of all age groups."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Board of Members / Leaders */}
        <div className="mb-16">
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="flex justify-center items-center gap-2 text-emerald-600">
              <Users className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-widest">Administrative Leadership</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mt-2">Executive Medical Board</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leaders.map((ldr, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-100/80 rounded-xl p-5 hover:border-blue-100 hover:shadow-xs transition">
                <h4 className="text-sm font-bold text-slate-900">{ldr.name}</h4>
                <div className="text-xs text-emerald-600 font-semibold mt-0.5">{ldr.role}</div>
                <div className="mt-3 pt-3 border-t border-slate-200/50 flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>FACULTY CREDENTIALS:</span>
                  <span className="font-bold text-slate-700">{ldr.school}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Accreditations Accordion list */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 lg:p-12">
          <div className="flex flex-col md:flex-row gap-8 justify-between items-center">
            <div className="max-w-md">
              <div className="flex items-center gap-2 text-emerald-300">
                <Award className="w-5 h-5 hover:scale-110 transition-transform" />
                <span className="text-xs font-bold uppercase tracking-wider">Accredited Health Guard</span>
              </div>
              <h3 className="text-lg font-bold mt-2 text-slate-100">National Clinical Certifications</h3>
              <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                Bishoftu Hospital operates under strict governance licenses audited annually by municipal, federal, and international bodies for safety protocols.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 flex-1 w-full text-xs">
              {Accreditations.map((acc, index) => (
                <div key={index} className="bg-slate-800 p-4 rounded-xl border border-slate-700/60 flex flex-col justify-between">
                  <span className="font-bold text-emerald-300 block">{acc.title}</span>
                  <p className="text-[10px] text-slate-400 leading-relaxed mt-2">{acc.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

/* =========================================================================
   NEWS AND PATIENT EDUCATION COMPONENT
   ========================================================================= */
export function NewsTipsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTip, setSelectedTip] = useState<HealthTip | null>(null);

  const categories = ['all', 'Infectious Diseases', 'Maternity', 'Internal Medicine', 'Pediatrics'];

  const filteredTips = useMemo(() => {
    if (selectedCategory === 'all') return HEALTH_TIPS;
    return HEALTH_TIPS.filter(tip => tip.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="py-12 bg-slate-50 min-h-screen font-sans" id="news-tips-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Patient Portal Education
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Hospital Bulletins & Expert Health Tips
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Stay educated with guidance reviewed directly by Bishoftu Hospital specialists regarding local epidemiology, healthy habits, and childhood vaccination programs.
          </p>
        </div>

        {/* Category filtering tags */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat === 'all' ? 'All Articles' : cat}
            </button>
          ))}
        </div>

        {/* Tip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredTips.map((tip) => (
            <div
              key={tip.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-md hover:border-slate-200 transition-all p-6 flex flex-col justify-between"
              id={`tip-article-card-${tip.id}`}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                  <span className="text-xs text-blue-700 font-bold uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-xs">
                    {tip.category}
                  </span>
                  <span>{tip.date} • {tip.readTime}</span>
                </div>

                <h3 className="text-md font-bold text-slate-900 mt-2 leading-snug">
                  {tip.title}
                </h3>
                
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-sans">
                  {tip.content}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-500">By: <strong className="text-slate-700">{tip.author}</strong></span>
                <button
                  onClick={() => setSelectedTip(tip)}
                  className="text-xs text-blue-600 hover:text-blue-800 font-bold uppercase flex items-center gap-1 cursor-pointer hover:underline"
                >
                  <span>Read Article</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal display overlay for reading entire article */}
        {selectedTip && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4 backdrop-blur-xs">
            <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-100 shadow-2xl relative overflow-hidden">
              <div className="bg-slate-900 text-white p-6 relative">
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider bg-emerald-500/15 py-0.5 px-2.5 rounded-sm">
                  {selectedTip.category}
                </span>
                <h3 className="text-lg font-bold tracking-tight mt-2">{selectedTip.title}</h3>
                <p className="text-xs text-slate-300 mt-1">Review Date: {selectedTip.date} • Author: {selectedTip.author}</p>
                <button
                  onClick={() => setSelectedTip(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-lg text-xs font-bold cursor-pointer transition"
                >
                  ✕
                </button>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs leading-relaxed text-slate-700 whitespace-pre-wrap font-sans font-medium">
                  {selectedTip.content}
                </p>

                <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex gap-3 text-xs text-slate-500 font-sans mt-4">
                  <Brain className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="font-bold text-slate-800 block">Disclaimer regarding health tips</span>
                    <p>These clinical educational articles represent baseline preventive guidelines validated by Bishoftu Hospital and are not intended to substitute direct primary clinical diagnosis under a registered practitioner.</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedTip(null)}
                  className="px-4 py-2 bg-slate-200 text-slate-700 font-bold text-xs rounded-lg hover:bg-slate-300 transition"
                >
                  Got it, Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* =========================================================================
   FAQ COMPONENT (ACCORDION BASED)
   ========================================================================= */
export function FAQPage() {
  const [openId, setOpenId] = useState<string | null>('faq_1');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'General', 'Patient Portal', 'Billing', 'Insurance'];

  const filteredFaqs = useMemo(() => {
    if (selectedCategory === 'All') return FAQS;
    return FAQS.filter(f => f.category === selectedCategory);
  }, [selectedCategory]);

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="py-12 bg-white font-sans min-h-screen" id="faq-section-container">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Patient Support FAQs
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Frequently Asked Patient Queries
          </h2>
          <p className="text-xs text-slate-500 mt-2">
            Answers regarding general OPD timings, health insurance card claims, and electronic Telebirr operations.
          </p>
        </div>

        {/* Mini Filters */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); setOpenId(null); }}
              className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                selectedCategory === cat
                  ? 'bg-blue-700 text-white border-blue-700'
                  : 'bg-white text-slate-600 border-slate-100/80 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Accordion list */}
        <div className="space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border rounded-xl transition-all ${
                  isOpen ? 'border-blue-200 bg-blue-50/10' : 'border-slate-100 bg-white'
                }`}
                id={`faq-item-${faq.id}`}
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-5 py-4 flex justify-between items-center font-bold text-xs text-slate-800 cursor-pointer focus:outline-hidden"
                >
                  <span className="pr-4 leading-relaxed font-sans">{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 text-xs text-slate-600 leading-relaxed border-t border-slate-100/50 pt-2 font-sans font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-slate-50 border border-slate-100 rounded-xl p-6 text-center max-w-sm mx-auto space-y-4">
          <HelpCircle className="w-8 h-8 text-blue-500 mx-auto" />
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">Still have query?</h4>
          <p className="text-[11px] text-slate-500 mt-1">If you didn't locate answers, file an inquiry directly to the administration.</p>
        </div>

      </div>
    </div>
  );
}

/* =========================================================================
   CAREERS PAGE COMPONENT
   ========================================================================= */
export function CareersPage() {
  const [selectedJob, setSelectedJob] = useState<JobVacancy | null>(null);
  const [formDone, setFormDone] = useState(false);
  const [applicant, setApplicant] = useState({ name: '', email: '', phone: '', cv: '' });

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicant.name || !applicant.phone) {
      alert('Please fill out applicant Full Name and phone number.');
      return;
    }
    setFormDone(true);
  };

  const handleResetSubmit = () => {
    setApplicant({ name: '', email: '', phone: '', cv: '' });
    setFormDone(false);
    setSelectedJob(null);
  };

  return (
    <div className="py-12 bg-slate-50 font-sans min-h-screen" id="careers-portal-view">
      <div className="max-w-5xl mx-auto px-4">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Clinical Opportunities
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight font-sans">
            Join Bishoftu Hospital Ward Staff
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-sans">
            Build your professional healthcare career under mentoring specialist consultants in East Shewa, Ethiopia.
          </p>
        </div>

        {/* Opportunities list */}
        <div className="space-y-4">
          {JOB_VACANCIES.map((job) => (
            <div
              key={job.id}
              className="bg-white border border-slate-100 rounded-xl p-6 shadow-xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-blue-100 transition"
              id={`vacancy-item-${job.id}`}
            >
              <div>
                <span className="text-[9px] text-blue-700 font-bold bg-blue-50 px-2 py-0.5 rounded-xs uppercase tracking-wide">
                  {job.department}
                </span>
                <h3 className="text-md font-bold text-slate-900 mt-1">{job.title}</h3>
                <div className="flex gap-4 text-xs font-mono text-slate-400 mt-1">
                  <span>Type: <strong className="text-slate-600">{job.type}</strong></span>
                  <span>Location: <strong className="text-slate-600">{job.location}</strong></span>
                </div>
              </div>

              <div className="flex sm:flex-col items-end gap-2 text-right w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                <span className="text-[10px] text-rose-500 font-bold font-mono">Deadline: {job.deadline}</span>
                <button
                  onClick={() => setSelectedJob(job)}
                  className="px-4 py-2 bg-blue-700 font-bold text-white text-xs rounded-lg hover:bg-blue-800 transition cursor-pointer shrink-0 ml-auto"
                >
                  Read & Apply
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Application Modal */}
        {selectedJob && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4 backdrop-blur-xs font-sans">
            <div className="bg-white rounded-2xl max-w-xl w-full border border-slate-100 shadow-2xl relative overflow-hidden">
              
              <div className="bg-slate-900 text-white p-6 relative">
                <span className="text-[9px] text-emerald-300 font-bold uppercase tracking-wider">{selectedJob.department}</span>
                <h3 className="text-lg font-bold tracking-tight mt-1">{selectedJob.title}</h3>
                <p className="text-xs text-slate-300 font-sans">Bishoftu Campus • Deadline: {selectedJob.deadline}</p>
                <button
                  onClick={() => setSelectedJob(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-lg text-xs font-bold cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-5 max-h-120 overflow-y-auto">
                {formDone ? (
                  <div className="text-center p-6 space-y-3">
                    <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                    <h3 className="text-base font-bold text-slate-950">Application Dispatched Successfully!</h3>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                      Thank you for applying. Our Human Resources and medical directors board will inspect credentials and call qualified applicants for an assessment panel.
                    </p>
                    <button
                      onClick={handleResetSubmit}
                      className="px-4 py-2 bg-blue-700 text-white text-xs font-bold rounded-lg hover:bg-blue-800 transition"
                    >
                      Browse Vacancies
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-1.5">
                        Clinical Role Description
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed mt-2 font-sans font-medium">
                        {selectedJob.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-1.5">
                        Work Requirements
                      </h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-slate-600 font-medium">
                        {selectedJob.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="h-px bg-slate-100"></div>

                    {/* Direct CV Apply Form */}
                    <form onSubmit={handleApply} className="space-y-4 pt-1">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-sans">Submit Digital Application</h4>
                        <p className="text-[10px] text-slate-400">Complete correct details and attach a digital CV profile.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-slate-700">Applicant Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Chala Tolossa"
                            value={applicant.name}
                            onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden"
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-bold text-slate-700">Telephone Number *</label>
                          <input
                            type="tel"
                            required
                            placeholder="e.g. +251 9XX XXXXXX"
                            value={applicant.phone}
                            onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                            className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-slate-700">Email Address (Optional)</label>
                        <input
                          type="email"
                          placeholder="candidate@domain.com"
                          value={applicant.email}
                          onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 focus:outline-hidden"
                        />
                      </div>

                      {/* Manual File select mockup */}
                      <div className="flex flex-col gap-1">
                        <label className="text-[10px] font-bold text-slate-700">Upload PDF Curriculum Vitae (CV) *</label>
                        <div className="border-2 border-dashed border-slate-200 hover:border-blue-400 rounded-xl p-4 text-center cursor-pointer relative bg-slate-50/50">
                          <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1.5" />
                          <span className="text-[11px] font-semibold text-blue-600 block">Click to browse CV files</span>
                          <span className="text-[9px] text-slate-400 block mt-0.5">Maximum file size: 4MB (PDF / Word Format)</span>
                          <input
                            type="file"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={(e) => setApplicant({ ...applicant, cv: e.target.value })}
                          />
                        </div>
                        {applicant.cv && (
                          <div className="text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 mt-1 rounded-sm border border-emerald-100 inline-block font-mono">
                            ✓ File attached: {applicant.cv.split('\\').pop()}
                          </div>
                        )}
                      </div>

                      <div className="flex justify-end gap-2 pt-2 text-xs">
                        <button
                          type="button"
                          onClick={() => setSelectedJob(null)}
                          className="px-4 py-2 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-blue-700 text-white font-bold rounded-lg hover:bg-blue-800 shadow-sm transition"
                        >
                          Dispatch CV Profile
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

/* =========================================================================
   LEGAL TERMS & ACCESSIBILITY COMPONENT
   ========================================================================= */
export function LegalTermsPage({ defaultSection = 'privacy' }: { defaultSection: string }) {
  const [activeSec, setActiveSec] = useState(defaultSection);

  const sections = [
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'terms', label: 'Terms of Use' },
    { id: 'accessibility', label: 'Accessibility Statement' }
  ];

  return (
    <div className="py-12 bg-white font-sans min-h-screen" id="legal-terms-view">
      <div className="max-w-4xl mx-auto px-4">
        
        {/* Toggle Tags */}
        <div className="flex border-b border-slate-100 mb-8 pb-1 gap-2">
          {sections.map(sec => (
            <button
              key={sec.id}
              onClick={() => setActiveSec(sec.id)}
              className={`px-4 py-2 text-xs font-bold tracking-wide border-b-2 transition-all ${
                activeSec === sec.id
                  ? 'border-blue-700 text-blue-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              {sec.label}
            </button>
          ))}
        </div>

        <div className="prose max-w-none text-slate-700 text-xs space-y-4 font-sans leading-relaxed">
          {activeSec === 'privacy' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 uppercase">Bishoftu Hospital Patient Information Privacy Policy</h2>
              <p className="font-semibold text-slate-800">Effective Date: June 1, 2026</p>
              <p>We are highly committed to safeguarding patient electronic pathology data, outpatient checkups, billing logs, and personal identifiers.</p>
              
              <h4 className="font-bold text-slate-800 mt-4 uppercase text-[10px] tracking-wider">1. Medical Data Collection</h4>
              <p>Bishoftu Hospital records personal demographic, contact, and national clinical history to organize appointment bookings, pathology diagnostics, and pharmacy dispensing records securely.</p>
              
              <h4 className="font-bold text-slate-800 uppercase text-[10px] tracking-wider">2. Safe Storage Protocols</h4>
              <p>All medical documentation is stored in closed servers, aligned with Ministry of Health, Ethiopia cybersecurity mandates. Our digital patient portal is accessed strictly by authorized personnel and verified user pins.</p>

              <h4 className="font-bold text-slate-800 uppercase text-[10px] tracking-wider">3. Patient Sharing Rights</h4>
              <p>Your electronic data will never be published, sold, or shared with third-party advertising agents. We only disclose clinical metrics to verified public epidemiology dashboards if obligated under national medical regulations.</p>
            </div>
          )}

          {activeSec === 'terms' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 uppercase">Terms of Online Clinical Use</h2>
              <p className="font-semibold text-slate-800">Version 2.0</p>
              <p>By registering on the Bishoftu Patient Portal and navigating our general clinical services directories, you agree to these legal guidelines:</p>
              
              <h4 className="font-bold text-slate-800 uppercase text-[10px] tracking-wider">1. No Emergency Self-Diagnosis</h4>
              <p>Our online tools, articles, health tips, and direct support lines are focused purely on education and basic booking schedules. Do NOT use these portal pages for urgent, severe trauma diagnostic claims. If bleeding or suffering respiratory panic, visit our 24/7 ER immediately.</p>
              
              <h4 className="font-bold text-slate-800 uppercase text-[10px] tracking-wider">2. Patient Responsibility</h4>
              <p>You agree to supply accurate names, telephone contact lines, and valid insurance policy numbers upon signing up or filing invoices. Falsifying metadata may lead to instant database termination.</p>
            </div>
          )}

          {activeSec === 'accessibility' && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2 uppercase">Accessibility Framework & Multi-Age Inclusivity</h2>
              <p className="font-semibold text-slate-800">Approved Safety Audit</p>
              <p>Bishoftu Hospital strives to render a digital campus that is easily navigable by patients of all backgrounds in Oromia, East Shewa and Ethiopia:</p>
              
              <h4 className="font-bold text-slate-800 uppercase text-[10px] tracking-wider">1. Optimal Contrast ratios</h4>
              <p>Our buttons, input labels, text cards, and navigational grids adhere strictly to WCAG specifications, making readouts effortless for elders or visually impaired patients.</p>

              <h4 className="font-bold text-slate-800 uppercase text-[10px] tracking-wider">2. Clean Font Structures</h4>
              <p>We deploy generous font-sizes and legible Inter body layout styles. Forms are fully responsive so pages render without wrapping, enabling easy touch target activations on simple phone devices.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
