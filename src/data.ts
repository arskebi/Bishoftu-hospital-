import { Doctor, Department, FAQ, HealthTip, JobVacancy, Appointment, MedicalRecord, LabResult, Prescription, Bill, Message } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'emergency',
    name: 'Emergency Medicine',
    description: '24/7 high-fidelity trauma & cardiovascular acute care.',
    detailedDescription: 'Our Emergency Department is fully staffed with specialized emergency medicine physicians and nurses. We provide 24/7 care for life-threatening injuries, cardiac events, maternal crises, and general medical emergencies in East Shewa zone.',
    iconName: 'FlameKindling',
    services: ['24/7 Trauma Care', 'Cardiac Emergency Unit', 'Maternity Emergency', 'Pediatric Urgent Care', 'Ambulance Services'],
    headOfDepartment: 'Dr. Yohannes Berhanu, MD',
    location: 'Ground Floor, East Wing',
    phoneExtension: '101 / 102'
  },
  {
    id: 'maternity',
    name: 'Maternity & Neonatal Care',
    description: 'Empathetic childbirth, prenatal support, and NICU units.',
    detailedDescription: 'The maternity ward provides safe, patient-centered prenatal, delivery, and postnatal service. Equipped with a modern Neonatal Intensive Care Unit (NICU) to provide top-tier care for premature and high-risk infants.',
    iconName: 'Baby',
    services: ['Normal & Cesarean Deliveries', 'Prenatal & Postnatal Clinics', 'NICU Support', 'Lactation Consulting'],
    headOfDepartment: 'Dr. Tigist Demeke, MD',
    location: 'First Floor, Women & Children Wing',
    phoneExtension: '201'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    description: 'Comprehensive medicine, immunization, and growth monitoring for children.',
    detailedDescription: 'Catering to infants, young children, and adolescents. Focus on acute illness treatment, developmental screening, and essential national immunization programs designed to keep children in Bishoftu healthy.',
    iconName: 'ShieldAlert',
    services: ['Childhood Immunizations', 'Acute Pediatric Care', 'Growth and Development Assessment', 'Nutrition Advisory'],
    headOfDepartment: 'Dr. Chaltu Gemeda, MD',
    location: 'First Floor, West Wing',
    phoneExtension: '202'
  },
  {
    id: 'surgery',
    name: 'Surgical Services',
    description: 'Modern surgical theatres for elective, general, and emergency surgery.',
    detailedDescription: 'Equipped with digital laparoscopy and high-end monitoring, our operating theatres handle sophisticated orthopedic, general abdominal, obstetric, and trauma surgeries by board-certified surgeons.',
    iconName: 'Scissors',
    services: ['General Abdominal Surgery', 'Laparoscopic Surgery', 'Orthopedic Trauma', 'Obstetric Procedures'],
    headOfDepartment: 'Dr. Solomon Abebe, MD',
    location: 'Second Floor, Operating Suites',
    phoneExtension: '301'
  },
  {
    id: 'internal',
    name: 'Internal Medicine',
    description: 'Management of complex chronic diseases and diagnostic investigations.',
    detailedDescription: 'Comprehensive inpatient and outpatient therapy for metabolic cardiovascular, respiratory, renal, and infectious diseases. High emphasis on diabetes and hypertension management programs.',
    iconName: 'HeartPulse',
    services: ['Hypertension Care', 'Diabetes Care Program', 'Chronic Disease Screening', 'Infectious Disease Care'],
    headOfDepartment: 'Dr. Halima Kedir, MD',
    location: 'Ground Floor, Suite A',
    phoneExtension: '112'
  },
  {
    id: 'laboratory',
    name: 'Medical Laboratory',
    description: 'Accurate and rapid digital diagnostics, haematology, and clinical chemistry.',
    detailedDescription: 'Our laboratory features high-performance machinery for complete blood count, kidney and liver function tests, malaria smears, tuberculosis screening, and hormonal assays. Results are integrated directly into our digital portal.',
    iconName: 'Microscope',
    services: ['Clinical Chemistry', 'Haematology and Blood Bank', 'Microbiology and Parasitology', 'Tumor Marker Assays'],
    headOfDepartment: 'Dr. Bekele Tadesse, PhD',
    location: 'Ground Floor, Behind Reception',
    phoneExtension: '105'
  },
  {
    id: 'radiology',
    name: 'Imaging & Radiology',
    description: 'Digital X-Rays, detailed Ultrasound, and high-resolution scanning.',
    detailedDescription: 'Providing quick digital radiography, high-resolution obstetric & abdominal anomaly ultrasounds, and CT scanning services to assist our team in accurate, rapid treatment mapping.',
    iconName: 'Eye',
    services: ['Digital X-Ray', 'High-Resolution Ultrasound', 'Obstetric 4D Scan', 'CT Scans', 'Surgical Fluoroscopy'],
    headOfDepartment: 'Dr. Meron Hailu, MD',
    location: 'Ground Floor, Radiology Wing',
    phoneExtension: '108'
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy Services',
    description: 'Full-service on-site pharmacy with high-quality certified medicines.',
    detailedDescription: 'Stocked with high-quality essential and specialized pharmaceuticals. Operating 24/7, our pharmacists advise patients on active molecule interactions, proper usage, and modern refill schedules.',
    iconName: 'Pill',
    services: ['Prescription Dispensing', 'Over-the-Counter medicines', 'Patient Consultation', 'Chronic Meds Refills'],
    headOfDepartment: 'Ato Lema Girma, BPharm',
    location: 'Ground Floor, Main Entrance',
    phoneExtension: '103'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr_kebede',
    name: 'Dr. Kebede Alula',
    title: 'Senior Consultant Cardiologist',
    departmentId: 'internal',
    specialty: 'Cardiological Medicine & Hypertension Care',
    schedule: ['Monday (09:00 - 13:00)', 'Wednesday (09:00 - 17:00)', 'Friday (14:00 - 17:00)'],
    bio: 'Dr. Kebede has over 18 years of clinical experience in leading hospitals, managing heart disease, heart failures, and cardiac diagnostic clinics.',
    avatar: 'bg-emerald-600',
    education: 'MD from Addis Ababa University (Black Lion Hospital), Fellowship in Cardiology from India.',
    languages: ['Oromiffa', 'Amharic', 'English']
  },
  {
    id: 'dr_tigist',
    name: 'Dr. Tigist Demeke',
    title: 'Consultant Obstetrician & Gynecologist',
    departmentId: 'maternity',
    specialty: 'High-risk Pregnancy & Gynaecological Laporoscopy',
    schedule: ['Tuesday (08:30 - 16:30)', 'Thursday (08:30 - 16:30)', 'Saturday (09:00 - 12:00)'],
    bio: 'Dr. Tigist is dedicated to safe motherhood and maternal health. She is an expert advocate for local neonatal survival programs and maternal education.',
    avatar: 'bg-teal-600',
    education: 'MD from Jimma University, Residency in OB/GYN from Addis Ababa University.',
    languages: ['Amharic', 'English']
  },
  {
    id: 'dr_chaltu',
    name: 'Dr. Chaltu Gemeda',
    title: 'Chief Pediatric Consultant',
    departmentId: 'pediatrics',
    specialty: 'Neonatal Development & Pediatric Infectious Diseases',
    schedule: ['Monday (08:30 - 16:30)', 'Tuesday (08:30 - 12:30)', 'Thursday (13:00 - 17:00)'],
    bio: 'With a warm, friendly demeanor, Dr. Chaltu excels at pediatric chronic care, wellness clinics, asthma screening, and local community child immunity systems.',
    avatar: 'bg-blue-600',
    education: 'MD from Gondar University, Postgraduate Specialty in Pediatrics from Hawassa University.',
    languages: ['Oromiffa', 'Amharic', 'English']
  },
  {
    id: 'dr_solomon',
    name: 'Dr. Solomon Abebe',
    title: 'Chief General & Trauma Surgeon',
    departmentId: 'surgery',
    specialty: 'Abdominal Surgery & Laparoscopic Interventions',
    schedule: ['Monday (Surgical Block)', 'Wednesday (Surgical Block)', 'Friday (09:00 - 15:00)'],
    bio: 'Dr. Solomon is a recognized trauma therapist specialized in laparoscopic, gall-bladder, appendix and complex abdominal operations.',
    avatar: 'bg-emerald-600',
    education: 'MD from Hawassa University, Master of General Surgery from Black Lion Hospital, AAU.',
    languages: ['Amharic', 'English', 'Oromiffa']
  },
  {
    id: 'dr_halima',
    name: 'Dr. Halima Kedir',
    title: 'Consultant Endocrinologist',
    departmentId: 'internal',
    specialty: 'Diabetes Care, Thyroid Disfunction & Metabolism Care',
    schedule: ['Tuesday (14:00 - 17:00)', 'Thursday (09:00 - 13:00)', 'Friday (09:00 - 12:00)'],
    bio: 'Dr. Halima is a leading authority on metabolic care and diabetes control programs, helping patients devise smart clinical and lifestyle pathways to health.',
    avatar: 'bg-emerald-700',
    education: 'MD from Addis Ababa University, Specialization in Endocrinology from South Africa.',
    languages: ['Oromiffa', 'Amharic', 'English']
  },
  {
    id: 'dr_yohannes',
    name: 'Dr. Yohannes Berhanu',
    title: 'Lead Emergency Specialist',
    departmentId: 'emergency',
    specialty: 'Urgent Trauma Management, Critical Re-animation',
    schedule: ['On-Rotation (24/7 ER coverage)'],
    bio: 'Dr. Yohannes is the head of our robust ER triage. He has extensive experience coordinating disaster response and managing acute critically ill trauma admissions.',
    avatar: 'bg-blue-700',
    education: 'MD and Emergency Medicine Specialty from Addis Ababa University.',
    languages: ['Amharic', 'English', 'Tigrigna']
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq_1',
    question: 'What are the general outpatient clinic hours?',
    answer: 'Our general outpatient OPD is open Monday to Friday from 08:00 AM to 05:00 PM, and Saturdays from 08:30 AM to 12:30 PM. The Emergency Response, Ambulance service, Emergency Ward, and ICU remain open 24 hours a day, 7 days a week, 365 days a year.',
    category: 'General'
  },
  {
    id: 'faq_2',
    question: 'How do I use the Patient Portal, and what are its benefits?',
    answer: 'The Patient Portal is a secure suite where you can book, postpone, or cancel consultations, view your electronic pathology lab reports, request prescription refills directly from the pharmacy, see upcoming bills, and message our medical department. Simply sign up using your email and mobile phone number.',
    category: 'Patient Portal'
  },
  {
    id: 'faq_3',
    question: 'Does Bishoftu Hospital support digital electronic payments?',
    answer: 'Yes! To promote convenience and reduce physical cash handling, we fully support local cashless systems, primarily Telebirr, CBE Birr, Chapa bank transfers, and standard cash/card options at our billing windows.',
    category: 'Billing'
  },
  {
    id: 'faq_4',
    question: 'Do you accept local and corporate health insurance?',
    answer: 'We accept policy covers from the Federal Health Insurance Agency (FHIA) for government/community employees, as well as several corporate health schemes and private insurers. Please provide your scheme number in your portal profile or visit our reception desk for validation.',
    category: 'Insurance'
  },
  {
    id: 'faq_5',
    question: 'Where is the hospital located in Bishoftu?',
    answer: 'We are situated in Bishoftu (Ada’a district), East Shewa, Oromia, Ethiopia. Our campus is easily accessible from the main Bishoftu-Addis Ababa road, located near the central resort and crater lake zones for peace and recovery.',
    category: 'General'
  }
];

export const HEALTH_TIPS: HealthTip[] = [
  {
    id: 'tip_1',
    title: 'Preventing Malaria in East Shewa Zone',
    category: 'Infectious Diseases',
    content: 'Bishoftu resides in a scenic area bordered by lakes, making malaria prevention highly critical, especially during the post-rainy seasons. Always use insecticide-treated bed nets. Clear all stagnant pockets of water around your compound. If you develop sudden high fevers, chills, or headache, seek immediate laboratory diagnostic tracking because early intervention saves lives.',
    author: 'Dr. Yohannes Berhanu, Lead Emergency Specialist',
    date: '2026-05-12',
    readTime: '3 min read',
    imagePlaceholderColor: 'emerald'
  },
  {
    id: 'tip_2',
    title: 'The Blueprint for Healthy Pregnancy in Oromia',
    category: 'Maternity',
    content: 'A healthy pregnancy starts before delivery. All expectant mothers should target a minimum of four antenatal care (ANC) visits. Ensure adequate nutrition featuring local high-nutrient food including teff, legumes, dark leafy vegetables, and milk. Ask your healthcare clinic for iron and folic acid supplements, and avoid self-medicating without proper consulting.',
    author: 'Dr. Tigist Demeke, OB/GYN Specialist',
    date: '2026-05-28',
    readTime: '4 min read',
    imagePlaceholderColor: 'teal'
  },
  {
    id: 'tip_3',
    title: 'Tackling Hypertension: The Silent Killer',
    category: 'Internal Medicine',
    content: 'Hypertension often displays no symptoms until severe complications occur. Normal blood pressure is below 120/80 mmHg. Reduce excessive sodium (salt) in traditional food preparations. Exercise at least 30 minutes daily (such as walking around Lake Babogaya or Lake Bishoftu). Regular clinic screening is highly recommended for all adults above 25 years old.',
    author: 'Dr. Kebede Alula, Senior Cardiologist',
    date: '2026-04-10',
    readTime: '5 min read',
    imagePlaceholderColor: 'blue'
  },
  {
    id: 'tip_4',
    title: 'Protecting Children from Seasonal Respiratory Viruses',
    category: 'Pediatrics',
    content: 'Seasonal temperature variations can cause cold, cough, and pneumonia spikes in youngsters. Teach children to clean their hands with water and soap frequently. Complete all national EPI vaccine doses. Keep infants warm and comfortable, and ensure breastfeeding continues as it boosts respiratory antibodies.',
    author: 'Dr. Chaltu Gemeda, Head Pediatrician',
    date: '2026-05-30',
    readTime: '3 min read',
    imagePlaceholderColor: 'sky'
  }
];

export const JOB_VACANCIES: JobVacancy[] = [
  {
    id: 'vac_1',
    title: 'Nurse Practitioner - Neonatal Care Unit',
    department: 'Maternity & Neonatal Care Unit',
    type: 'Full-Time, Permanent',
    location: 'Bishoftu Campus',
    description: 'We are seeking a pediatric or neonatal scrub nurse to support our expanding Neonatal Intensive Care Unit (NICU). You will deliver critical nursing, monitor vital parameters, and instruct parents on neonatal safety.',
    requirements: [
      'BSc Degree in Nursing from an accredited institution.',
      'Active registration license from the Ministry of Health, Ethiopia.',
      'Minimum of 2 years clinical working experience in Neonatal or ICU setups.',
      'Excellent verbal coordination in Amharic & Oromiffa.'
    ],
    deadline: '2026-06-30'
  },
  {
    id: 'vac_2',
    title: 'Specialist Medical Laboratory Technician',
    department: 'Pathology & Diagnostic Laboratory',
    type: 'Full-Time',
    location: 'Bishoftu Campus',
    description: 'Provide top-tier assay calibrations, microbiology setups, smears microscopy, and quality health testing. Operating diagnostic computers and coordinating lab data safety standards.',
    requirements: [
      'BSc in Medical Laboratory Science.',
      'Registered licensure with at least 3 years active clinic duties.',
      'Deep expertise in hematological metrics and automatic biochemical analyzers.',
      'Diligent attention to sanitation and emergency protocols.'
    ],
    deadline: '2026-06-25'
  }
];

// PORTAL MOCK SEED DATA FOR A LOGGED IN PATIENT
export const MOCK_RECORDS: MedicalRecord[] = [
  {
    id: 'rec_01',
    date: '2026-05-15',
    departmentName: 'Internal Medicine',
    doctorName: 'Dr. Kebede Alula',
    diagnosis: 'Primary Stage 1 Hypertension (Controlled)',
    treatmentPlan: 'Prescribed anti-hypertensive medication. Suggested sodium dietary cap (<2g per day) and regular walking routines.',
    notes: 'Patient was responsive. Blood pressure recorded at 134/86 mmHg, down from the original 150/94. Next check-up in 3 months.'
  },
  {
    id: 'rec_02',
    date: '2026-04-12',
    departmentName: 'Medical Laboratory',
    doctorName: 'Dr. Bekele Tadesse',
    diagnosis: 'Annual Lipid Profile & Routine Chemical Screen',
    treatmentPlan: 'Continue healthy cardiovascular nutrition, balance complex carbohydrates with teff fibers.',
    notes: 'Total cholesterol levels are within range. Fasting blood sugar level is 94 mg/dL. Good overall state.'
  }
];

export const MOCK_LAB_RESULTS: LabResult[] = [
  {
    id: 'lab_101',
    date: '2026-05-15',
    testName: 'Complete Blood Count (CBC)',
    result: '14.2',
    unit: 'g/dL',
    normalRange: '12.0 - 16.0',
    status: 'Normal',
    performingDoctor: 'Dr. Bekele Tadesse'
  },
  {
    id: 'lab_102',
    date: '2026-05-15',
    testName: 'Fasting Blood Sugar',
    result: '94',
    unit: 'mg/dL',
    normalRange: '70 - 100',
    status: 'Normal',
    performingDoctor: 'Dr. Bekele Tadesse'
  },
  {
    id: 'lab_103',
    date: '2026-04-12',
    testName: 'Malaria Blood Smear Screening',
    result: 'Negative',
    unit: 'Result',
    normalRange: 'Negative',
    status: 'Normal',
    performingDoctor: 'Dr. Bekele Tadesse'
  },
  {
    id: 'lab_104',
    date: '2026-04-12',
    testName: 'Total Serum Cholesterol',
    result: '215',
    unit: 'mg/dL',
    normalRange: 'Under 200',
    status: 'Attention Required',
    performingDoctor: 'Dr. Bekele Tadesse'
  }
];

export const MOCK_PRESCRIPTIONS: Prescription[] = [
  {
    id: 'rx_501',
    date: '2026-05-15',
    drugName: 'Amlodipine Besylate 5mg',
    dosage: '1 tablet daily at morning',
    duration: '90 Days',
    status: 'Active',
    doctorName: 'Dr. Kebede Alula',
    refillsRemaining: 2
  },
  {
    id: 'rx_502',
    date: '2026-04-12',
    drugName: 'Vitamin D3 1000 IU',
    dosage: '1 capsules daily during food',
    duration: '30 Days',
    status: 'Completed',
    doctorName: 'Dr. Halima Kedir',
    refillsRemaining: 0
  }
];

export const MOCK_BILLS: Bill[] = [
  {
    id: 'bill_901',
    date: '2026-05-15',
    description: 'Internal Medicine Specialist Consultation & ECG Screening',
    amount: 650, // Ethiopian Birr (ETB)
    status: 'Paid',
    dueDate: '2026-05-15',
    paymentMethod: 'Telebirr',
    paymentDate: '2026-05-15',
    invoiceNumber: 'INV-2026-38491'
  },
  {
    id: 'bill_902',
    date: '2026-06-01',
    description: 'Scheduled General Consultation & Scheduled Clinical Chemistry Panel',
    amount: 800,
    status: 'Unpaid',
    dueDate: '2026-06-15',
    invoiceNumber: 'INV-2026-48102'
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt_001',
    patientName: 'Abebe Demis',
    patientPhone: '+251 911 223344',
    patientEmail: 'abebe.demis@gmail.com',
    doctorId: 'dr_kebede',
    departmentId: 'internal',
    date: '2026-06-05',
    time: '10:00 AM',
    reason: 'Routine chronic follow-up and blood pressure assessment.',
    status: 'Upcoming',
    fee: 650
  }
];

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'msg_1',
    sender: 'doctor',
    senderName: 'Dr. Kebede Alula',
    text: 'Abebe, how have you been feeling with the new Amlodipine dose? Any signs of ankle swelling?',
    timestamp: '2026-05-25 10:15 AM'
  },
  {
    id: 'msg_2',
    sender: 'patient',
    senderName: 'Abebe Demis (Patient)',
    text: 'Hello Doctor! I feel much lighter and have no ankle swelling. My home check reads around 125/82 on average.',
    timestamp: '2026-05-25 11:20 AM'
  },
  {
    id: 'msg_3',
    sender: 'doctor',
    senderName: 'Dr. Kebede Alula',
    text: 'That is outstanding progress, Abebe. Keep adhering to the low salt advice. Let us proceed with our checkup on June 5th.',
    timestamp: '2026-05-25 11:35 AM'
  }
];
