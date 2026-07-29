import { CareerRole, FAQItem, LearnItem, AttendeeTarget } from '../types';

export const HERO_CONTENT = {
  title: "Start Your Career in Aviation",
  subtitle: "Live 2-Hour Career Roadmap Webinar",
  description: "Learn how to build a successful career as a Cabin Crew, Ground Staff, Customer Service Executive, Airport Operations Executive, and more.",
  price: "₹99",
  originalPrice: "₹999",
  discountPercent: "90% OFF",
  duration: "2 Hours",
  format: "Live Online Webinar",
  seatsLeft: 14,
  totalSeats: 100,
  nextBatchDate: "Upcoming Sunday, 11:00 AM IST",
};

export const WHO_SHOULD_ATTEND: AttendeeTarget[] = [
  {
    title: "Students After 10th, 12th or Graduation",
    desc: "Looking to explore lucrative aviation career pathways right after school or college.",
    iconName: "GraduationCap"
  },
  {
    title: "Aspiring Aviation Professionals",
    desc: "Passionate about flying, airports, customer support, and hospitality careers.",
    iconName: "Plane"
  },
  {
    title: "Confused About Job Roles",
    desc: "Unsure which role (Cabin Crew vs Ground Staff vs Operations) best fits your personality.",
    iconName: "HelpCircle"
  },
  {
    title: "Interview & Exam Preparers",
    desc: "Preparing for upcoming airline walk-in interviews, GDs, and grooming assessments.",
    iconName: "Briefcase"
  },
  {
    title: "Growth & Salary Seekers",
    desc: "Want clear insights on starting pay (₹35k - ₹85k+), progression, and eligibility rules.",
    iconName: "TrendingUp"
  }
];

export const WHAT_YOU_WILL_LEARN: LearnItem[] = [
  {
    title: "Aviation Industry Overview",
    description: "Deep dive into domestic and international airline market trends, demand, and top hiring airlines.",
    iconName: "Globe"
  },
  {
    title: "Ground Staff Career Roadmap",
    description: "Step-by-step entry path into check-in, ramp handling, gate agents, and baggage operations.",
    iconName: "Users"
  },
  {
    title: "Cabin Crew Career Roadmap",
    description: "Complete guide on height, grooming, fluency, swimming specs, and flight attendant duties.",
    iconName: "Sparkles"
  },
  {
    title: "Airport Customer Service Jobs",
    description: "How to land passenger service executive, VIP lounge, and airline front desk roles.",
    iconName: "Headphones"
  },
  {
    title: "Eligibility & Qualifications",
    description: "Exact age limits, height standards, educational criteria, and physical requirements.",
    iconName: "CheckSquare"
  },
  {
    title: "Salary & Career Growth",
    description: "Realistic starting pay scale breakdown, perks, layovers, allowances, and rapid promotion ladders.",
    iconName: "DollarSign"
  },
  {
    title: "Skills Airlines Are Looking For",
    description: "Master communication, poise, problem-solving, and body language that interviewers love.",
    iconName: "Award"
  },
  {
    title: "Resume & Interview Tips",
    description: "How to craft a high-impact airline CV and answer tough group discussion/HR questions.",
    iconName: "FileText"
  },
  {
    title: "Common Mistakes to Avoid",
    description: "Fatal interview errors, fake institute traps, and unnecessary costly academy fees.",
    iconName: "AlertTriangle"
  },
  {
    title: "Step-by-Step Action Plan",
    description: "Actionable 30-day checklist to launch your aviation career smoothly from scratch.",
    iconName: "Target"
  }
];

export const CAREER_OPPORTUNITIES: CareerRole[] = [
  {
    id: "cabin-crew",
    title: "Cabin Crew / Flight Attendant",
    shortDesc: "Ensure passenger safety, comfort, and top-tier hospitality on domestic and international flights.",
    salaryRange: "₹45,000 - ₹90,000 / month",
    eligibility: "12th Pass / Graduate (Age 18-27)",
    keySkills: ["Communication", "Grooming & Poise", "In-flight Safety", "Customer Care"],
    iconName: "Plane"
  },
  {
    id: "ground-staff",
    title: "Ground Staff Executive",
    shortDesc: "Manage airport floor operations, passenger assistance, and terminal coordination.",
    salaryRange: "₹25,000 - ₹45,000 / month",
    eligibility: "12th Pass / Any Graduate",
    keySkills: ["Passenger Care", "Problem Solving", "Conflict Resolution", "Team Work"],
    iconName: "Users"
  },
  {
    id: "customer-service",
    title: "Airport Customer Service",
    shortDesc: "Assist passengers at airline counters, boarding gates, and specialized lounge desks.",
    salaryRange: "₹28,000 - ₹50,000 / month",
    eligibility: "10+2 or Diploma / Graduate",
    keySkills: ["English Fluency", "Service Attitude", "Computer Literacy", "Patience"],
    iconName: "Headphones"
  },
  {
    id: "passenger-service",
    title: "Passenger Service Executive",
    shortDesc: "Handle special requests, VIP handling, baggage claims, and transit passenger transfers.",
    salaryRange: "₹30,000 - ₹52,000 / month",
    eligibility: "12th Pass / Graduate",
    keySkills: ["Multi-tasking", "Punctuality", "Empathy", "Emergency Support"],
    iconName: "ShieldCheck"
  },
  {
    id: "airport-operations",
    title: "Airport Operations Executive",
    shortDesc: "Supervise ramp movements, aircraft turnarounds, flight dispatching, and logistics.",
    salaryRange: "₹32,000 - ₹60,000 / month",
    eligibility: "Graduation preferred",
    keySkills: ["Logistics", "Time Management", "Safety Compliance", "Coordination"],
    iconName: "Compass"
  },
  {
    id: "ticketing-executive",
    title: "Ticketing Executive",
    shortDesc: "Issue flight tickets, process rebookings, cancellations, and manage reservation systems.",
    salaryRange: "₹25,000 - ₹42,000 / month",
    eligibility: "12th Pass / Graduate",
    keySkills: ["CRS Software", "Accuracy", "Financial Handling", "Customer Focus"],
    iconName: "Ticket"
  },
  {
    id: "check-in-executive",
    title: "Check-in Executive",
    shortDesc: "Verify passports/IDs, issue boarding passes, assign seats, and manage checked luggage.",
    salaryRange: "₹26,000 - ₹48,000 / month",
    eligibility: "12th Pass / Graduate",
    keySkills: ["System Operation", "Attention to Detail", "Speed", "Soft Skills"],
    iconName: "QrCode"
  },
  {
    id: "airline-customer-support",
    title: "Airline Customer Support",
    shortDesc: "Assist global travelers via phone, email, and live chat with flight schedules and inquiries.",
    salaryRange: "₹24,000 - ₹45,000 / month",
    eligibility: "10th / 12th / Graduate",
    keySkills: ["Verbal Skills", "Active Listening", "Patience", "CRM Tools"],
    iconName: "PhoneCall"
  }
];

export const WEBINAR_INCLUDES = [
  {
    title: "Live Q&A Session",
    desc: "Get your specific doubts answered live by experienced aviation industry mentors.",
    badge: "Interactive"
  },
  {
    title: "Career Roadmap PDF",
    desc: "Comprehensive visual diagram detailing requirements and salary paths for all roles.",
    badge: "Instant Download"
  },
  {
    title: "Career Planning Checklist",
    desc: "Step-by-step preparation timeline from grooming to interview clearance.",
    badge: "Bonus Resource"
  },
  {
    title: "Certificate of Participation",
    desc: "Official digital certificate confirming your completion of the Aviation Career Orientation.",
    badge: "Verified Certificate"
  }
];

export const WHY_ATTEND_POINTS = [
  "Which specific role suits your personality, height, and qualification",
  "How to prepare step-by-step without spending lakhs on fake academies",
  "Expected salary ranges, allowances, and international flight perks",
  "Required soft skills and grooming standards top airlines evaluate",
  "Proven strategies to stand out in walk-in interviews and clear HR rounds"
];

export const ABOUT_AVIATION_LIFE = {
  heading: "About Aviation Life",
  subheading: "Guiding the Next Generation of Airline Professionals",
  tagline: "COME FLY WITH US",
  description: "Aviation Life was founded with a single mission: helping aspiring aviation professionals understand the industry and choose the right career path with practical, honest guidance. Instead of expensive institutes making false promises, we empower students with transparent insights, real interview blueprints, and industry-backed roadmaps.",
  stats: [
    { label: "Aspirants Guided", value: "5,000+" },
    { label: "Student Rating", value: "4.9/5" },
    { label: "Live Batches Conducted", value: "120+" },
    { label: "Satisfaction Rate", value: "99%" }
  ]
};

export const FAQS: FAQItem[] = [
  {
    question: "Is this webinar live?",
    answer: "Yes! It is a 100% live online webinar conducted on Zoom / Google Meet where you can interact directly with mentors and ask questions during the live Q&A session."
  },
  {
    question: "Who can attend?",
    answer: "Anyone interested in starting a career in aviation! Whether you are a student after 10th, 12th, currently in college, or a fresh graduate looking for job opportunities in airlines and airports."
  },
  {
    question: "Do I need previous experience?",
    answer: "No. Beginners are welcome! We start from absolute fundamentals and guide you through eligibility, skills, and preparation steps from scratch."
  },
  {
    question: "Will I get the recording?",
    answer: "Yes. All registered participants receive access to the full webinar recording along with downloadable PDF resources within 24 hours of the live session."
  },
  {
    question: "How will I receive the webinar link?",
    answer: "The joining link and WhatsApp group access invite will be sent immediately to your registered Email and WhatsApp number right after successful payment of ₹99."
  }
];

export const RECENT_REGISTRATIONS = [
  { name: "Priya Sharma", city: "Delhi", time: "2 mins ago" },
  { name: "Rohan Verma", city: "Mumbai", time: "5 mins ago" },
  { name: "Ananya Roy", city: "Kolkata", time: "7 mins ago" },
  { name: "Siddharth Nair", city: "Kochi", time: "11 mins ago" },
  { name: "Sneha Patel", city: "Ahmedabad", time: "14 mins ago" },
  { name: "Karan Singh", city: "Chandigarh", time: "18 mins ago" }
];
