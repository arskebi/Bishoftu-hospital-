export interface Doctor {
  id: string;
  name: string;
  title: string;
  departmentId: string;
  specialty: string;
  schedule: string[];
  bio: string;
  avatar: string;
  education: string;
  languages: string[];
}

export interface Department {
  id: string;
  name: string;
  description: string;
  detailedDescription: string;
  iconName: string;
  services: string[];
  headOfDepartment: string;
  location: string;
  phoneExtension: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  doctorId: string;
  departmentId: string;
  date: string;
  time: string;
  reason: string;
  status: 'Upcoming' | 'Completed' | 'Cancelled';
  fee: number;
}

export interface MedicalRecord {
  id: string;
  date: string;
  departmentName: string;
  doctorName: string;
  diagnosis: string;
  treatmentPlan: string;
  notes: string;
}

export interface LabResult {
  id: string;
  date: string;
  testName: string;
  result: string;
  unit: string;
  normalRange: string;
  status: 'Normal' | 'Attention Required';
  performingDoctor: string;
}

export interface Prescription {
  id: string;
  date: string;
  drugName: string;
  dosage: string;
  duration: string;
  status: 'Active' | 'Refill Requested' | 'Completed';
  doctorName: string;
  refillsRemaining: number;
}

export interface Message {
  id: string;
  sender: 'patient' | 'doctor' | 'support';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Bill {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'Paid' | 'Unpaid';
  dueDate: string;
  paymentMethod?: string;
  paymentDate?: string;
  invoiceNumber: string;
}

export interface HealthTip {
  id: string;
  title: string;
  category: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  imagePlaceholderColor: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface JobVacancy {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  description: string;
  requirements: string[];
  deadline: string;
}
