export type ServiceCategory =
  | 'Primary Care'
  | 'Diagnostics'
  | 'Specialty Clinics'
  | 'Preventive Health';

export interface CareService {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  summary: string;
  duration: string;
  accessNote: string;
  iconName: 'stethoscope' | 'microscope' | 'heart' | 'shield' | 'baby' | 'wind';
  pathwaySteps: string[];
  preparationNote: string;
  clinics: string[];
}

export interface Physician {
  id: string;
  name: string;
  roleLabel: string;
  specialty: string;
  department: ServiceCategory;
  clinic: string;
  languages: string;
  sampleNote: string;
  clinicalFocus: string[];
  bio: string;
  availabilityNote: string;
  image: string;
}

export interface ClinicLocation {
  id: string;
  name: string;
  shortName: string;
  address: string;
  cityStateZip: string;
  phone: string;
  weekdayHours: string;
  weekendHours: string;
  walkInNote: string;
  parkingNote: string;
  specialties: string[];
}

export interface InsurancePlan {
  id: string;
  carrier: string;
  planName: string;
  networkType: 'PPO' | 'HMO' | 'Medicare' | 'EPO';
  specialtyReferralRequired: boolean;
  notes: string;
}

export interface SampleTestimonial {
  id: string;
  patientName: string;
  context: string;
  quote: string;
  careDetail: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
  iconName: 'award' | 'heart' | 'calendar' | 'lock';
}

export interface WhyChoosePoint {
  id: string;
  title: string;
  description: string;
}

export const HERO_CONSULTATION_IMAGE = {
  src: '/src/assets/images/clinic_diagnostic_suite_1797522855810.jpg',
  alt: 'Clinician listening attentively and explaining care options with a patient in a bright, calm room',
};

export const FACILITY_IMAGE = {
  src: '/src/assets/images/hero_healthcare_clinic_1797522856358.jpg',
  alt: 'Bright, welcoming reception and patient lounge at Alderwood Health Central Pavilion',
};

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'qualified-clinicians',
    title: 'Qualified Medical Professionals',
    description:
      'Every visit is led by licensed clinicians who take time to listen, answer questions plainly, and guide your care step by step.',
    iconName: 'award',
  },
  {
    id: 'patient-centered',
    title: 'Care Built Around You',
    description:
      'Unhurried appointments designed so you never feel rushed out the door or left wondering what your next step should be.',
    iconName: 'heart',
  },
  {
    id: 'convenient-appointments',
    title: 'Simple, Flexible Scheduling',
    description:
      'Choose in-person clinic visits or secure video consultations with early morning, evening, and Saturday availability.',
    iconName: 'calendar',
  },
  {
    id: 'secure-information',
    title: 'Your Privacy Protected',
    description:
      'Built around strict medical privacy practices so your health concerns and personal details stay confidential.',
    iconName: 'lock',
  },
];

export const CARE_SERVICES: CareService[] = [
  {
    id: 'primary-family-medicine',
    number: '01',
    title: 'Everyday Family & Adult Care',
    category: 'Primary Care',
    summary:
      'Have a dedicated doctor who knows your health story, helps you manage ongoing conditions comfortably, and sees you promptly when you feel unwell.',
    duration: 'Unhurried visits',
    accessNote: 'In-person or video',
    iconName: 'stethoscope',
    pathwaySteps: [
      'A calm check-in where we review how you have been feeling and any medications you take',
      'Plenty of one-on-one time with your clinician to ask questions without feeling rushed',
      'A clear, written summary of your care plan so nothing is left confusing afterward',
    ],
    preparationNote:
      'If you have current prescriptions or recent test results from another clinic, bring them along.',
    clinics: ['Alderwood Central Pavilion', 'Westbrook Diagnostic Center', 'Harborview Family Clinic'],
  },
  {
    id: 'cardiac-vascular-diagnostics',
    number: '02',
    title: 'Same-Building Labs & Scans',
    category: 'Diagnostics',
    summary:
      'Skip extra drives across town. Routine blood draws, heart tracings, ultrasound, and digital X-rays happen steps from your exam room for faster answers.',
    duration: 'On-site convenience',
    accessNote: 'Direct clinician review',
    iconName: 'microscope',
    pathwaySteps: [
      'Your doctor places your lab or scan order directly during your consultation',
      'Complete blood work or imaging in the same building—no separate referral chase',
      'Your clinician reviews the results and explains what they mean in everyday language',
    ],
    preparationNote:
      'If your doctor requests a fasting morning blood test, drink only plain water for 8 hours beforehand.',
    clinics: ['Alderwood Central Pavilion', 'Westbrook Diagnostic Center'],
  },
  {
    id: 'non-invasive-cardiology',
    number: '03',
    title: 'Heart Health & Blood Pressure Care',
    category: 'Specialty Clinics',
    summary:
      'Practical support for high blood pressure, cholesterol, palpitations, or family heart concerns—coordinated closely with your primary doctor.',
    duration: 'Coordinated heart care',
    accessNote: 'Clear prevention plans',
    iconName: 'heart',
    pathwaySteps: [
      'Thorough heart health conversation, blood pressure check, and resting heart tracing',
      'Gentle, non-invasive heart ultrasound or wearable monitoring only when truly helpful',
      'A realistic plan combining nutrition, daily habits, and medication if needed',
    ],
    preparationNote:
      'Let our team know if you are experiencing chest tightness or dizziness so we prioritize your timing.',
    clinics: ['Alderwood Central Pavilion', 'Westbrook Diagnostic Center'],
  },
  {
    id: 'metabolic-preventive-health',
    number: '04',
    title: 'Preventive Checkups & Wellness Plans',
    category: 'Preventive Health',
    summary:
      'Stay ahead of health changes with structured annual checkups covering energy, blood sugar, thyroid balance, and age-appropriate screenings.',
    duration: 'Annual & follow-up care',
    accessNote: 'Morning slots available',
    iconName: 'shield',
    pathwaySteps: [
      'Simple morning lab screening for blood sugar, cholesterol, and thyroid wellness',
      'Easy-to-read review of what is working well and where small adjustments help',
      'Optional nurse check-ins to support your energy, sleep, and long-term goals',
    ],
    preparationNote:
      'Morning appointments between 7:30 AM and 10:30 AM work best for routine fasting checks.',
    clinics: ['Alderwood Central Pavilion', 'Harborview Family Clinic'],
  },
  {
    id: 'pediatric-adolescent-care',
    number: '05',
    title: 'Children’s & Teen Healthcare',
    category: 'Primary Care',
    summary:
      'Gentle, reassuring care for infants, children, and teens—including milestone checkups, school physicals, vaccines, and prompt sick visits.',
    duration: 'Family-friendly pacing',
    accessNote: 'Calm pediatric rooms',
    iconName: 'baby',
    pathwaySteps: [
      'Comfortable checkups in quiet family suites designed to help kids feel at ease',
      'Clear guidance on growth, school readiness, and recommended childhood immunizations',
      'Dependable nursing phone support when fevers, coughs, or earaches happen suddenly',
    ],
    preparationNote:
      'Bring any school, camp, or sports physical forms so we can complete them during your visit.',
    clinics: ['Harborview Family Clinic', 'Alderwood Central Pavilion'],
  },
  {
    id: 'respiratory-allergy-clinic',
    number: '06',
    title: 'Breathing, Asthma & Allergy Relief',
    category: 'Specialty Clinics',
    summary:
      'Find out what is causing persistent coughing, wheezing, or seasonal allergies with gentle breathing tests and clear everyday relief plans.',
    duration: 'Same-visit breathing checks',
    accessNote: 'Practical action plans',
    iconName: 'wind',
    pathwaySteps: [
      'Simple in-office breathing test to understand how clearly your airways are moving air',
      'Discussion of seasonal, indoor, or environmental triggers affecting your daily comfort',
      'A written daily inhaler or allergy plan you can follow with confidence',
    ],
    preparationNote:
      'Our care coordinator will let you know ahead of time if you should pause rescue inhalers before testing.',
    clinics: ['Westbrook Diagnostic Center', 'Alderwood Central Pavilion'],
  },
];

export const WHY_CHOOSE_POINTS: WhyChoosePoint[] = [
  {
    id: 'patient-first',
    title: 'You are heard, never rushed',
    description:
      'Appointments are scheduled with generous breathing room so you can share every concern comfortably.',
  },
  {
    id: 'one-place',
    title: 'Primary, specialty & lab care connected',
    description:
      'Your clinicians collaborate in one shared care plan instead of sending you between disconnected offices.',
  },
  {
    id: 'accessible',
    title: 'Designed for real accessibility',
    description:
      'Step-free clinics, calm waiting spaces, extended hours, and complimentary interpreter support when needed.',
  },
  {
    id: 'transparent',
    title: 'Honest communication & clear next steps',
    description:
      'Plain-language explanations, upfront coverage checks, and written summaries after your consultation.',
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Share What You Need',
    description:
      'Choose a service, preferred clinic, or visit format using our short appointment request form—no confusing medical codes required.',
    detail: 'Takes under 2 minutes',
  },
  {
    number: '02',
    title: 'Confirm Time & Coverage',
    description:
      'A friendly care coordinator contacts you to confirm your exact appointment window and check your insurance coverage beforehand.',
    detail: 'No surprise steps',
  },
  {
    number: '03',
    title: 'Meet With Your Clinician',
    description:
      'Visit in person or by video for an unhurried conversation. If labs or scans are helpful, most can be done right down the hall.',
    detail: 'In-person or video',
  },
  {
    number: '04',
    title: 'Leave With a Clear Plan',
    description:
      'Receive understandable results, practical next steps, and coordinated follow-up from a team that already knows your story.',
    detail: 'Ongoing support',
  },
];

export const PHYSICIANS: Physician[] = [
  {
    id: 'dr-elena-vance',
    name: 'Dr. Elena Vance',
    roleLabel: 'Demonstration Profile · Primary Care',
    specialty: 'Adult & Preventive Medicine',
    department: 'Primary Care',
    clinic: 'Alderwood Central Pavilion',
    languages: 'English, Spanish',
    sampleNote: 'Sample clinician profile for website demonstration. No real credentials implied.',
    clinicalFocus: [
      'Thorough annual checkups and preventive wellness',
      'Blood pressure, cholesterol, and blood sugar support',
      'Coordinating care smoothly across specialists',
    ],
    bio: 'Focuses on building long-term, trusting relationships with adult patients—helping make everyday health decisions clear and manageable.',
    availabilityNote: 'Available for in-person & video visits',
    image: '/src/assets/images/physician_elena_vance_1797522858537.jpg',
  },
  {
    id: 'dr-thomas-henderson',
    name: 'Dr. Thomas Henderson',
    roleLabel: 'Demonstration Profile · Heart Care',
    specialty: 'Cardiovascular & Heart Health',
    department: 'Specialty Clinics',
    clinic: 'Westbrook Diagnostic Center',
    languages: 'English',
    sampleNote: 'Sample clinician profile for website demonstration. No real credentials implied.',
    clinicalFocus: [
      'Early heart risk assessment and prevention',
      'Gentle ultrasound and heart rhythm evaluations',
      'Practical blood pressure and recovery guidance',
    ],
    bio: 'Dedicated to explaining heart health clearly without alarm—helping patients understand test results and feel confident about daily care.',
    availabilityNote: 'Available for consults & follow-ups',
    image: '/src/assets/images/physician_marcus_chen_1797522857522.jpg',
  },
  {
    id: 'dr-priya-nair',
    name: 'Dr. Priya Nair',
    roleLabel: 'Demonstration Profile · Family & Kids',
    specialty: 'Family & Children’s Care',
    department: 'Primary Care',
    clinic: 'Harborview Family Clinic',
    languages: 'English, Malayalam, Hindi',
    sampleNote: 'Sample clinician profile for website demonstration. No real credentials implied.',
    clinicalFocus: [
      'Gentle newborn, child, and teen checkups',
      'Multi-generational care for whole households',
      'Prompt visits for sudden fevers, coughs, and earaches',
    ],
    bio: 'Creates a warm, reassuring environment for children and parents alike, taking extra care to listen patiently at every stage of growth.',
    availabilityNote: 'Welcoming families & children',
    image: '/src/assets/images/physician_amara_osei_1797522856398.jpg',
  },
  {
    id: 'dr-elias-thorne',
    name: 'Dr. Elias Thorne',
    roleLabel: 'Demonstration Profile · Diagnostics',
    specialty: 'Diagnostic Medicine & Labs',
    department: 'Diagnostics',
    clinic: 'Alderwood Central Pavilion',
    languages: 'English, French',
    sampleNote: 'Sample clinician profile for website demonstration. No real credentials implied.',
    clinicalFocus: [
      'Turning complex lab panels into plain-language answers',
      'Metabolic, thyroid, and fatigue evaluations',
      'Fast coordination between testing and primary care',
    ],
    bio: 'Passionate about removing the wait and guesswork from lab testing—so patients receive clear explanations they can act on.',
    availabilityNote: 'On-site diagnostic consultations',
    image: '/src/assets/images/physician_samuel_brooks_1797523808561.jpg',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    patientName: 'Margaret C. — Sample Story',
    context: 'Demonstration Example · Heart & Primary Care',
    quote:
      'Having my primary doctor and heart specialist in the same building meant I never had to repeat my story three times or wait months just to understand my test results.',
    careDetail: 'Illustrative patient journey showing coordinated consultation and testing',
  },
  {
    id: 'sample-2',
    patientName: 'David M. — Sample Story',
    context: 'Demonstration Example · Preventive Wellness',
    quote:
      'Instead of a rushed ten-minute appointment, my doctor actually walked through my blood work line by line and helped me build a plan I could stick with.',
    careDetail: 'Illustrative patient journey showing unhurried preventive planning',
  },
  {
    id: 'sample-3',
    patientName: 'Hannah & Leo R. — Sample Story',
    context: 'Demonstration Example · Family & Pediatric Care',
    quote:
      'The clinic feels calm rather than overwhelming, and whenever our son gets sick after hours, having a real nurse to talk to brings immediate peace of mind.',
    careDetail: 'Illustrative patient journey showing family-friendly visits and nurse support',
  },
];

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'central-pavilion',
    name: 'Alderwood Central Pavilion',
    shortName: 'Central Pavilion',
    address: '420 Alderwood Way, Suite 100',
    cityStateZip: 'Portland, OR 97209',
    phone: '(503) 555-0140',
    weekdayHours: '7:30 AM – 7:00 PM',
    weekendHours: '8:30 AM – 3:00 PM (Sat)',
    walkInNote: 'Primary care, heart care & on-site labs',
    parkingNote: 'Step-free underground parking & nearby streetcar stop',
    specialties: ['Everyday Care', 'Heart Health', 'On-Site Labs & Scans', 'Wellness Checkups'],
  },
  {
    id: 'westbrook-center',
    name: 'Westbrook Diagnostic Center',
    shortName: 'Westbrook Center',
    address: '1850 Westbrook Parkway',
    cityStateZip: 'Beaverton, OR 97005',
    phone: '(503) 555-0172',
    weekdayHours: '7:00 AM – 6:30 PM',
    weekendHours: '9:00 AM – 1:00 PM (Sat)',
    walkInNote: 'Imaging, heart care & breathing clinic',
    parkingNote: 'Complimentary ground-level accessible parking',
    specialties: ['Labs & Scans', 'Heart Health', 'Breathing & Allergy', 'Everyday Care'],
  },
  {
    id: 'harborview-clinic',
    name: 'Harborview Family Clinic',
    shortName: 'Harborview Clinic',
    address: '912 Riverfront Terrace',
    cityStateZip: 'Lake Oswego, OR 97034',
    phone: '(503) 555-0188',
    weekdayHours: '8:00 AM – 6:00 PM',
    weekendHours: 'Closed Weekends (24/7 Nurse Line)',
    walkInNote: 'Children’s, teen & family medicine',
    parkingNote: 'Covered drop-off entrance & stroller-friendly access',
    specialties: ['Family Care', 'Children & Teens', 'Preventive Checkups', 'On-Site Labs'],
  },
];

export const INSURANCE_PLANS: InsurancePlan[] = [
  {
    id: 'bcbs-ppo',
    carrier: 'BlueCross BlueShield',
    planName: 'Regence BlueCross PPO & Federal Employee Program',
    networkType: 'PPO',
    specialtyReferralRequired: false,
    notes: 'Sample plan entry: Primary care, heart consultations, and outpatient labs.',
  },
  {
    id: 'aetna-open',
    carrier: 'Aetna',
    planName: 'Aetna Choice POS II & Open Access Select',
    networkType: 'PPO',
    specialtyReferralRequired: false,
    notes: 'Sample plan entry: Preventive annual wellness checkups and lab screenings.',
  },
  {
    id: 'united-hmo',
    carrier: 'UnitedHealthcare',
    planName: 'UnitedHealthcare Navigate HMO & Choice Plus',
    networkType: 'HMO',
    specialtyReferralRequired: true,
    notes: 'Sample plan entry: Choose a primary doctor before requesting specialist visits.',
  },
  {
    id: 'medicare-part-b',
    carrier: 'Medicare',
    planName: 'Original Medicare Part B & Participating Medigap Plans',
    networkType: 'Medicare',
    specialtyReferralRequired: false,
    notes: 'Sample plan entry: Covers Annual Wellness Visits and outpatient diagnostics.',
  },
  {
    id: 'cigna-epo',
    carrier: 'Cigna',
    planName: 'Cigna Open Access Plus & LocalPlus EPO',
    networkType: 'EPO',
    specialtyReferralRequired: false,
    notes: 'Sample plan entry: Direct access to primary care, pediatrics, and heart care.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-referral',
    question: 'Do I need a referral or know which specialist to choose before booking?',
    answer:
      'No. If you are unsure where to start, simply choose Everyday Family & Adult Care or select "First Available Clinician" in the form below. Our care coordinator will guide you to the right person.',
  },
  {
    id: 'faq-booking',
    question: 'How does appointment booking work on this website?',
    answer:
      'Completing the appointment request form validates your preferences locally and prepares a clean summary for demonstration. In a live clinic deployment, submitting connects with our scheduling desk so a coordinator can confirm your exact time and verify insurance benefits.',
  },
  {
    id: 'faq-telehealth',
    question: 'Can I choose a video consultation instead of coming into a clinic?',
    answer:
      'Yes. Video visits are ideal for discussing lab results, adjusting prescriptions, or talking through non-urgent symptoms from home. Physical exams, blood draws, vaccines, and scans take place in person.',
  },
  {
    id: 'faq-insurance',
    question: 'How do I check my insurance coverage and costs ahead of time?',
    answer:
      'You can search sample participating plans in our Why Choose Us section above. Before any real visit, our coordinator checks your exact coverage and shares expected copays upfront—no surprise bills.',
  },
  {
    id: 'faq-privacy',
    question: 'How is my privacy protected?',
    answer:
      'Our care workflows are structured around strict healthcare privacy standards so your personal health details remain confidential. On this frontend demonstration page, no form data is transmitted or stored externally.',
  },
  {
    id: 'faq-accessibility',
    question: 'Are your clinics accessible and do you provide language support?',
    answer:
      'Yes. Every clinic offers step-free entrances, accessible exam spaces, and complimentary medical interpretation services—including Spanish and ASL—arranged prior to your visit.',
  },
];
