export type CourseType = 'boards' | 'jeeneet' | 'govt';

export interface InstituteConfig {
  name: string;
  city: string;
  course: string;
  rating: string;
  reviews: string;
  address: string;
  phone: string;
  formattedPhone: string;
  type: CourseType;
}

export interface BatchProgram {
  id: string;
  title: string;
  tag: string;
  seats: string;
  schedule: string;
  targetGroup: string;
  highlights: string[];
}

export interface TopperRecord {
  name: string;
  initials: string;
  score: string;
  exam: string;
  recognition: string;
  year: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  outcome: string;
  date: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export const COURSE_PRESETS: Record<CourseType, BatchProgram[]> = {
  boards: [
    {
      id: 'boards-foundation',
      title: 'Class 9th & 10th Foundation',
      tag: 'CBSE & State Board',
      seats: '5 Seats Left',
      schedule: 'Mon – Sat · 4:00 PM – 6:00 PM',
      targetGroup: 'Classes 9 & 10',
      highlights: [
        'Complete NCERT + Exemplar line-by-line conceptual mastery',
        'Weekly chapter-wise subjective & MCQ evaluation tests',
        'Printed revision handbooks & dedicated daily doubt desk',
      ],
    },
    {
      id: 'boards-senior',
      title: 'Class 11th & 12th Science & Maths',
      tag: 'Board + CUET Focused',
      seats: '4 Seats Left',
      schedule: 'Mon – Sat · 5:30 PM – 7:30 PM',
      targetGroup: 'Classes 11 & 12',
      highlights: [
        'Physics, Chemistry & Mathematics deep-dive problem drills',
        '10-Year Board PYQ & competency case-study mastery',
        'Monthly parent-teacher academic scorecard consultations',
      ],
    },
    {
      id: 'boards-rank-booster',
      title: 'Pre-Board & Rank Booster Batch',
      tag: 'Fast-Track Revision',
      seats: '6 Seats Left',
      schedule: 'Weekends + Daily Practice',
      targetGroup: 'Board Exam Candidates',
      highlights: [
        'Full syllabus revision & board answer-presentation workshops',
        '3-hour exam-hall timed mock paper simulations',
        '1-on-1 weak topic remediation before final board exams',
      ],
    },
  ],
  jeeneet: [
    {
      id: 'jeeneet-integrated',
      title: '2-Year Integrated IIT-JEE / NEET',
      tag: 'Class 11 Moving Students',
      seats: '4 Seats Left',
      schedule: 'Morning & Evening Batches',
      targetGroup: '2028 Aspirants',
      highlights: [
        'NCERT mastery paired with graded ranker problem modules',
        'Bi-weekly NTA pattern CBT & OMR test series with rank analysis',
        'Dedicated daily subject-faculty doubt counters after class',
      ],
    },
    {
      id: 'jeeneet-dropper',
      title: '1-Year Target / Dropper Batch',
      tag: 'Class 12 & Repeaters',
      seats: '3 Seats Left',
      schedule: 'Mon – Sat · 9:00 AM – 1:30 PM',
      targetGroup: '2027 Aspirants',
      highlights: [
        'High-yield rank-booster syllabus completed with 3 revision cycles',
        'Error-log diagnostics & speed-accuracy review after every mock',
        'Strictly capped classroom strength (maximum 30 students)',
      ],
    },
    {
      id: 'jeeneet-olympiad',
      title: 'Class 9th & 10th Early Olympiad',
      tag: 'NTSE · IMO · NSO · Foundation',
      seats: '6 Seats Left',
      schedule: 'Evening · 4:30 PM – 6:30 PM',
      targetGroup: 'Classes 9 & 10',
      highlights: [
        'Builds analytical & numerical problem-solving temperament early',
        'Balanced alignment with school board exams & competitive prep',
        'Merit scholarship eligibility via campus diagnostic test',
      ],
    },
  ],
  govt: [
    {
      id: 'govt-ssc',
      title: 'SSC CGL / CHSL / CPO Target Batch',
      tag: 'Tier-I + Tier-II Complete',
      seats: '5 Seats Left',
      schedule: 'Morning & Afternoon Slots',
      targetGroup: 'Graduates & 12th Pass',
      highlights: [
        'Quantitative Aptitude, Reasoning, English & GS full mastery',
        'Calculation shortcuts & speed-math accuracy workshops',
        '100+ full-length TCS pattern online & offline mock tests',
      ],
    },
    {
      id: 'govt-banking',
      title: 'Banking (IBPS PO / Clerk / SBI)',
      tag: 'Prelims + Mains + Interview',
      seats: '4 Seats Left',
      schedule: 'Mon – Sat · 10:00 AM – 1:00 PM',
      targetGroup: 'Banking Aspirants',
      highlights: [
        'Daily newspaper editorial, puzzles & Data Interpretation drills',
        'Sectional timed speed tests with live paper dissection',
        'Updated monthly Banking & Financial Awareness compendiums',
      ],
    },
    {
      id: 'govt-state',
      title: 'Delhi Police / CTET / State Exams',
      tag: 'Special Selection Batch',
      seats: '6 Seats Left',
      schedule: 'Flexible Batch Timings',
      targetGroup: 'State & Central Aspirants',
      highlights: [
        'Focused syllabus completion in 4 structured months',
        'Previous 5-year question paper analysis & static GK notes',
        'Physical standard & document verification counseling',
      ],
    },
  ],
};

export const TOPPERS_PRESETS: Record<CourseType, TopperRecord[]> = {
  boards: [
    {
      name: 'Aarav Chaudhary',
      initials: 'AC',
      score: '98.4%',
      exam: 'Class 12 CBSE Science',
      recognition: 'District Topper',
      year: 'Batch 2025–26',
    },
    {
      name: 'Ananya Sharma',
      initials: 'AS',
      score: '97.8%',
      exam: 'Class 10 Board Maths',
      recognition: '100 / 100 in Maths',
      year: 'Batch 2025–26',
    },
    {
      name: 'Rohan Sehrawat',
      initials: 'RS',
      score: '96.2%',
      exam: 'Class 12 PCM + CUET',
      recognition: '99.4%ile CUET',
      year: 'Batch 2025–26',
    },
    {
      name: 'Priya Bansal',
      initials: 'PB',
      score: '95.6%',
      exam: 'Class 10 CBSE Boards',
      recognition: 'School Rank 1',
      year: 'Batch 2025–26',
    },
  ],
  jeeneet: [
    {
      name: 'Kartikeya Verma',
      initials: 'KV',
      score: '99.42%ile',
      exam: 'JEE Main Session 1',
      recognition: '99.8%ile in Physics',
      year: 'Batch 2025–26',
    },
    {
      name: 'Sneha Yadav',
      initials: 'SY',
      score: '685 / 720',
      exam: 'NEET UG Qualifier',
      recognition: '355 / 360 in Biology',
      year: 'Batch 2025–26',
    },
    {
      name: 'Devansh Gupta',
      initials: 'DG',
      score: '98.91%ile',
      exam: 'JEE Main + Advanced',
      recognition: 'Top 1% National',
      year: 'Batch 2025–26',
    },
    {
      name: 'Mehak Khan',
      initials: 'MK',
      score: '672 / 720',
      exam: 'NEET Target Batch',
      recognition: 'Govt. Medical Seat',
      year: 'Batch 2025–26',
    },
  ],
  govt: [
    {
      name: 'Vikram Singh',
      initials: 'VS',
      score: 'AIR 142',
      exam: 'SSC CGL Final Merit',
      recognition: 'ASO Central Ministry',
      year: 'Selection 2025',
    },
    {
      name: 'Neha Kumari',
      initials: 'NK',
      score: 'Selected',
      exam: 'IBPS PO Final Merit',
      recognition: 'Cleared in 1st Attempt',
      year: 'Selection 2025',
    },
    {
      name: 'Deepak Sharma',
      initials: 'DS',
      score: '168 / 200',
      exam: 'SSC CHSL Tier-I',
      recognition: '50 / 50 in Quant',
      year: 'Selection 2025',
    },
    {
      name: 'Pooja Rani',
      initials: 'PR',
      score: '124 / 150',
      exam: 'CTET Paper I & II',
      recognition: 'Both Papers Qualified',
      year: 'Selection 2025',
    },
  ],
};

export function getInstituteReviews(config: InstituteConfig): ReviewItem[] {
  return [
    {
      id: 'rev-1',
      quote: `Before joining ${config.name}, my daughter struggled with numericals and exam timing. Within two months of weekly OMR tests and daily doubt counters, her pre-board score jumped from 76% to 95.4%.`,
      author: 'Rajesh Sharma',
      role: `Parent · ${config.city}`,
      outcome: '76% → 95.4% in 1 term',
      date: '2 weeks ago',
      rating: 5,
    },
    {
      id: 'rev-2',
      quote: `Best faculty for ${config.course} in ${config.city}. Because the batch never exceeds 30 students, teachers actually check our notebooks and clear every single doubt after lecture.`,
      author: 'Riya Verma',
      role: `Class 12 Scholar · ${config.city}`,
      outcome: '96.8% Board Aggregate',
      date: '1 month ago',
      rating: 5,
    },
    {
      id: 'rev-3',
      quote: `What sets ${config.name} apart is transparency. Every Monday we receive our son's test marks and attendance report on WhatsApp, and the 3-day free trial let us judge the teaching quality firsthand.`,
      author: 'Sunita Chaudhary',
      role: `Parent · ${config.city}`,
      outcome: 'Weekly Parent Alerts',
      date: '1 month ago',
      rating: 5,
    },
  ];
}

export function getInstituteFaqs(config: InstituteConfig): FaqItem[] {
  return [
    {
      id: 'faq-demo',
      q: `Are the 3-day demo classes at ${config.name} completely free before admission?`,
      a: `Yes. Students in ${config.city} can attend 3 full regular classroom sessions, interact with subject faculty, review our printed study material, and speak with existing batch students with zero registration fee or obligation.`,
    },
    {
      id: 'faq-batch-size',
      q: 'What is the maximum batch size in one classroom?',
      a: 'We strictly cap every classroom at 25 to 30 students so teachers can inspect notebooks individually, monitor weekly test accuracy, and resolve doubts daily without overcrowding.',
    },
    {
      id: 'faq-backup',
      q: 'What happens if a student misses a class due to school exams or illness?',
      a: 'We schedule dedicated 1-on-1 backup revision slots with the subject teacher and provide printed chapter notes so no concept or assignment is ever left incomplete.',
    },
    {
      id: 'faq-fees',
      q: 'Are monthly or easy fee installment plans and scholarships available?',
      a: `Yes. Parents can choose flexible monthly or quarterly fee installments. Students also qualify for merit-based fee scholarships based on previous board marks or the ${config.name} diagnostic assessment.`,
    },
    {
      id: 'faq-parents',
      q: 'How do parents track weekly test scores and classroom attendance?',
      a: 'Every Monday, our academic desk sends a verified WhatsApp report card to parents containing weekly OMR/subjective test marks, batch rank trends, and attendance logs.',
    },
  ];
}

function formatIndianPhone(digits: string): string {
  if (digits.length === 12 && digits.startsWith('91')) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  if (digits.length === 10) {
    return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
}

export function parseInstituteConfig(search: string): InstituteConfig {
  const params = new URLSearchParams(search);
  const typeParam = (params.get('type') || 'boards').trim().toLowerCase() as CourseType;
  const validType: CourseType =
    typeParam === 'boards' || typeParam === 'jeeneet' || typeParam === 'govt'
      ? typeParam
      : 'boards';

  const rawPhone = (params.get('phone') || '919876543210').replace(/[^0-9]/g, '') || '919876543210';

  return {
    name: params.get('name')?.trim() || 'Imperial Education Hub',
    city: params.get('city')?.trim() || 'Palwal',
    course: params.get('course')?.trim() || 'Class 10th & 12th Maths, Science & Foundation',
    rating: params.get('rating')?.trim() || '4.9',
    reviews: params.get('reviews')?.trim() || '120+',
    address:
      params.get('address')?.trim() || '343, Old GT Rd, Housing Board Colony, Palwal',
    phone: rawPhone,
    formattedPhone: formatIndianPhone(rawPhone),
    type: validType,
  };
}
