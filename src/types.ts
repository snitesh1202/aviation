export interface CareerRole {
  id: string;
  title: string;
  shortDesc: string;
  salaryRange: string;
  eligibility: string;
  keySkills: string[];
  iconName: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface LearnItem {
  title: string;
  description: string;
  iconName: string;
}

export interface AttendeeTarget {
  title: string;
  desc: string;
  iconName: string;
}

export interface RegistrationFormData {
  fullName: string;
  email: string;
  phone: string;
  qualification: string;
  preferredRole: string;
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'qr';
}
