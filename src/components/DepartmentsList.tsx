import React, { useState, useMemo } from 'react';
import { DEPARTMENTS, DOCTORS } from '../data';
import { Department } from '../types';
import * as Icons from 'lucide-react';

interface DepartmentsListProps {
  onBookAppointment: (deptId: string) => void;
  searchQuery: string;
}

export default function DepartmentsList({ onBookAppointment, searchQuery }: DepartmentsListProps) {
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  // Dynamic Lucide icon lookup component helper
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'FlameKindling':
        return <Icons.FlameKindling className="w-6 h-6 text-rose-500" />;
      case 'Baby':
        return <Icons.Baby className="w-6 h-6 text-teal-500" />;
      case 'ShieldAlert':
        return <Icons.ShieldAlert className="w-6 h-6 text-blue-500" />;
      case 'Scissors':
        return <Icons.Scissors className="w-6 h-6 text-emerald-500" />;
      case 'HeartPulse':
        return <Icons.HeartPulse className="w-6 h-6 text-rose-500" />;
      case 'Microscope':
        return <Icons.Microscope className="w-6 h-6 text-teal-500" />;
      case 'Eye':
        return <Icons.Eye className="w-6 h-6 text-purple-500" />;
      case 'Pill':
        return <Icons.Pill className="w-6 h-6 text-amber-500" />;
      default:
        return <Icons.Stethoscope className="w-6 h-6 text-blue-500" />;
    }
  };

  const filteredDepts = useMemo(() => {
    if (!searchQuery) return DEPARTMENTS;
    const query = searchQuery.toLowerCase();
    return DEPARTMENTS.filter(
      (dept) =>
        dept.name.toLowerCase().includes(query) ||
        dept.description.toLowerCase().includes(query) ||
        dept.services.some((s) => s.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  return (
    <section className="py-12 bg-white min-h-screen" id="departments-list-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Clinical Infrastructure
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-3 tracking-tight font-sans">
            Medical Departments & Specialist Wards
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Fully integrated diagnostic and clinical units operating modern machinery under international care safety accreditations in Ethiopia.
          </p>
        </div>

        {/* Departments grid */}
        {filteredDepts.length === 0 ? (
          <div className="bg-slate-50 rounded-xl p-12 text-center max-w-md mx-auto border border-slate-100">
            <Icons.Layers3 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-sm font-semibold text-slate-800">No Wards Matched</h3>
            <p className="text-xs text-slate-500 mt-1">
              There is no current department matching "{searchQuery}". Try typing "Maternity", "Surgery", or "Laboratory".
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDepts.map((dept) => {
              const staffCount = DOCTORS.filter((d) => d.departmentId === dept.id).length;
              return (
                <div
                  key={dept.id}
                  className="bg-white border border-slate-100 rounded-xl p-6 shadow-xs hover:shadow-md hover:border-blue-100 transition-all flex flex-col justify-between group"
                  id={`department-card-${dept.id}`}
                >
                  <div>
                    {/* Icon Container */}
                    <div className="w-12 h-12 bg-slate-50 group-hover:bg-blue-50 rounded-xl flex items-center justify-center transition-colors mb-4">
                      {renderIcon(dept.iconName)}
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                      {dept.name}
                    </h3>

                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      {dept.description}
                    </p>

                    {/* Quick Bullet Details */}
                    <ul className="mt-4 space-y-1.5">
                      {dept.services.slice(0, 3).map((srv, idx) => (
                        <li key={idx} className="flex items-center gap-1.5 text-xs text-slate-600">
                          <Icons.BadgeCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span className="truncate">{srv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-semibold text-slate-500">
                    <span className="font-mono text-[10px] text-slate-400">
                      {staffCount > 0 ? `${staffCount} Consultant${staffCount > 1 ? 's' : ''}` : '24/7 Coverage'}
                    </span>
                    <button
                      onClick={() => setSelectedDept(dept)}
                      className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 hover:underline cursor-pointer"
                    >
                      <span>Explore Ward</span>
                      <Icons.ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Department Detailed Drawer Overlay */}
        {selectedDept && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 flex items-center justify-center p-4 backdrop-blur-xs">
            <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-100 shadow-2xl relative overflow-hidden">
              <div className="bg-slate-900 text-white p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                      {renderIcon(selectedDept.iconName)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight">{selectedDept.name}</h3>
                      <span className="text-[10px] tracking-widest text-emerald-400 font-bold uppercase">
                        Bishoftu Hospital Clinical Unit
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedDept(null)}
                    className="text-slate-400 hover:text-white bg-slate-800 p-1.5 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-1.5">
                    Structure & Scope of Work
                  </h4>
                  <p className="text-xs text-slate-600 mt-2.5 leading-relaxed font-sans">
                    {selectedDept.detailedDescription}
                  </p>
                </div>

                {/* Primary procedures / diagnostics listed */}
                <div>
                  <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-1.5">
                    Offered Services & Operations
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                    {selectedDept.services.map((srv, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-slate-50/80 p-2.5 rounded-lg border border-slate-100/50">
                        <Icons.CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-xs text-slate-700 font-medium">{srv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Administration Metadata */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-5 text-xs">
                  <div>
                    <span className="text-slate-400 font-bold uppercase text-[9px] block tracking-wider">
                      Department Chief
                    </span>
                    <span className="text-slate-800 font-semibold">{selectedDept.headOfDepartment}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold uppercase text-[9px] block tracking-wider">
                      Location / Wing
                    </span>
                    <span className="text-slate-800 font-medium flex items-center gap-1 mt-0.5">
                      <Icons.MapPin className="w-3.5 h-3.5 text-blue-500" />
                      <span>{selectedDept.location}</span>
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold uppercase text-[9px] block tracking-wider">
                      Extension Line
                    </span>
                    <span className="text-slate-800 font-mono font-bold">Ext. {selectedDept.phoneExtension}</span>
                  </div>
                </div>
              </div>

              {/* Drawer Buttons */}
              <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="text-[10px] text-slate-400 font-bold uppercase font-mono">
                  Accredited by MOH Ethiopia
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedDept(null)}
                    className="px-4 py-2 bg-slate-200 text-slate-700 font-bold rounded-lg hover:bg-slate-300 transition"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      const id = selectedDept.id;
                      setSelectedDept(null);
                      onBookAppointment(id);
                    }}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition shadow-xs"
                  >
                    Book Consultation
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
