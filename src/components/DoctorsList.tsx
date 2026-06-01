import React, { useState, useMemo } from 'react';
import { DOCTORS, DEPARTMENTS } from '../data';
import { Doctor } from '../types';
import { Search, MapPin, Calendar, BookOpen, Clock, Heart, Phone, Check } from 'lucide-react';

interface DoctorsListProps {
  onBookAppointment: (doctorId: string) => void;
  searchQuery: string;
}

export default function DoctorsList({ onBookAppointment, searchQuery }: DoctorsListProps) {
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const filteredDoctors = useMemo(() => {
    return DOCTORS.filter((doc) => {
      // Filter by department
      const deptMatches = selectedDept === 'all' || doc.departmentId === selectedDept;
      
      // Filter by search query
      const matchesSearch = searchQuery
        ? doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doc.title.toLowerCase().includes(searchQuery.toLowerCase())
        : true;

      return deptMatches && matchesSearch;
    });
  }, [selectedDept, searchQuery]);

  const departmentMap = useMemo(() => {
    const map: Record<string, string> = {};
    DEPARTMENTS.forEach((dept) => {
      map[dept.id] = dept.name;
    });
    return map;
  }, []);

  return (
    <section className="py-12 bg-slate-50 min-h-screen" id="doctors-catalog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Intro */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Our Specialists
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight font-sans">
            Consultant & Medical Board Members
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Meet our highly credentialed board specialists providing specialized treatments, trauma care, and patient assistance programs in Bishoftu.
          </p>
        </div>

        {/* Filter Toolbar Widgets */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          <button
            onClick={() => setSelectedDept('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              selectedDept === 'all'
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
            }`}
            id="dept-filter-all"
          >
            All Specialists ({DOCTORS.length})
          </button>
          {DEPARTMENTS.map((dept) => {
            const count = DOCTORS.filter((d) => d.departmentId === dept.id).length;
            if (count === 0) return null;
            return (
              <button
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                  selectedDept === dept.id
                    ? 'bg-blue-700 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                }`}
                id={`dept-filter-${dept.id}`}
              >
                {dept.name} ({count})
              </button>
            );
          })}
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center max-w-md mx-auto border border-slate-100 shadow-xs">
            <Search className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-slate-800">No Specialists Found</h3>
            <p className="text-xs text-slate-500 mt-1">
              No matching doctor or specialty found under search "{searchQuery}" or department filter. Try another keyword.
            </p>
            <button
              onClick={() => {
                setSelectedDept('all');
              }}
              className="mt-4 px-4 py-2 bg-blue-50 text-blue-600 text-xs font-semibold rounded-lg hover:bg-blue-100"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Specialists Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc) => {
              const deptName = departmentMap[doc.departmentId] || 'General Medicine';
              return (
                <div
                  key={doc.id}
                  className="bg-white rounded-xl border border-slate-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  id={`doctor-card-${doc.id}`}
                >
                  <div className="p-6">
                    {/* Header Avatars */}
                    <div className="flex gap-4 items-start">
                      <div className={`w-14 h-14 rounded-full ${doc.avatar || 'bg-blue-600'} flex items-center justify-center text-white shrink-0 shadow-xs font-bold text-lg font-mono`}>
                        {doc.name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <div>
                        <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-sm uppercase tracking-wide">
                          {deptName}
                        </span>
                        <h3 className="text-md font-bold text-slate-900 mt-1 leading-tight hover:text-blue-600 cursor-pointer" onClick={() => setSelectedDoctor(doc)}>
                          {doc.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">
                          {doc.title}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 mt-4 leading-relaxed font-sans">
                      {doc.bio || 'Consultant dedicated to optimal clinical treatment and high-standard family protection programs.'}
                    </p>

                    {/* Quick Schedule Grid */}
                    <div className="mt-4 pt-4 border-t border-slate-50 space-y-1.5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                        Clinic Consultation Schedule:
                      </span>
                      {doc.schedule && doc.schedule.length > 0 ? (
                        doc.schedule.map((slot, index) => (
                          <div key={index} className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                            <Clock className="w-3.5 h-3.5 text-blue-500" />
                            <span>{slot}</span>
                          </div>
                        ))
                      ) : (
                        <div className="flex items-center gap-1.5 text-xs text-slate-700 font-medium">
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>On-call & ER coverage rotation</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="px-6 py-4 bg-slate-50 rounded-b-xl border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedDoctor(doc)}
                      className="text-xs font-bold text-slate-600 hover:text-blue-600 flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>View Bio & Education</span>
                    </button>
                    <button
                      onClick={() => onBookAppointment(doc.id)}
                      className="px-3.5 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg text-xs font-bold transition shadow-xs hover:shadow-sm"
                    >
                      Book Clinic
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Detailed Dr Modal Overlay */}
        {selectedDoctor && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4 backdrop-blur-xs">
            <div className="bg-white rounded-2xl max-w-xl w-full border border-slate-100 shadow-2xl relative overflow-hidden">
              
              {/* Header Splash Card */}
              <div className="bg-slate-900 text-white p-6 relative">
                <div className="flex gap-4 items-center">
                  <div className={`w-16 h-16 rounded-full ${selectedDoctor.avatar || 'bg-blue-600'} flex items-center justify-center font-bold text-xl text-emerald-300 border-2 border-slate-700 font-mono`}>
                    {selectedDoctor.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <span className="text-[10px] text-emerald-300 font-extrabold uppercase bg-emerald-500/15 py-0.5 px-2 rounded-sm tracking-wider">
                      {departmentMap[selectedDoctor.departmentId] || 'Medical Specialist'}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight mt-1">
                      {selectedDoctor.name}
                    </h3>
                    <p className="text-xs text-slate-300 font-medium">
                      {selectedDoctor.title}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDoctor(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-lg text-xs font-bold cursor-pointer transition"
                >
                  ✕
                </button>
              </div>

              {/* Information Body */}
              <div className="p-6 space-y-5">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-1.5">
                    Medical Biography
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2 font-sans">
                    {selectedDoctor.bio || 'A leading specialist dedicated to managing complicated therapeutic medical queries. Provides advanced outposts, clinical guidelines development, and continuous resident tutoring.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-1.5">
                      Academic Credentials
                    </h4>
                    <p className="text-xs text-slate-600 mt-2 font-semibold">
                      {selectedDoctor.education || 'MD and medical board registry licensure from top-ranked universities.'}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-1.5">
                      Languages Spoken
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {(selectedDoctor.languages || ['Amharic', 'English']).map((lang) => (
                        <span key={lang} className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-semibold">
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-1.5">
                    Weekly Consulting Hours
                  </h4>
                  <ul className="mt-2 space-y-1">
                    {selectedDoctor.schedule && selectedDoctor.schedule.length > 0 ? (
                      selectedDoctor.schedule.map((time, idx) => (
                        <li key={idx} className="text-xs text-slate-600 flex items-center gap-1.5 font-medium">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{time}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-xs text-slate-600 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>Rotational emergency 24/7 care</span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="text-[10px] text-slate-400 font-semibold font-mono">
                  Bishoftu Hospital Medical Board Verified Check
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedDoctor(null)}
                    className="px-4 py-2 bg-slate-200 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-300 transition cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      const id = selectedDoctor.id;
                      setSelectedDoctor(null);
                      onBookAppointment(id);
                    }}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition shadow-xs"
                  >
                    Book Appointment
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
