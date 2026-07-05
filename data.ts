import { LocationType, ClientTestimonial } from './types';

export interface ClientEntry {
  name: string;
  category: string;
  type: 'govt' | 'pvt';
}

export const INITIAL_CLIENTS: ClientEntry[] = [
  // Govt - Army & Defense
  { name: "1TTR., ARMY SIGNALS, JBP", category: "Army & Defense", type: 'govt' },
  { name: "4TTR, JBP, ARMY SIGNALS, JBP", category: "Army & Defense", type: 'govt' },
  { name: "JAK RIFLES, JBP", category: "Army & Defense", type: 'govt' },
  { name: "CE (CHIEF ENGINEER JABALPUR ZONE), JBP", category: "Army & Defense", type: 'govt' },
  { name: "CDA-CONTROLLER OF DEFENCE ACCOUNT, JBP", category: "Army & Defense", type: 'govt' },
  { name: "COD-CENTRAL ORDANCNE DEPOT, JBP", category: "Army & Defense", type: 'govt' },
  { name: "GCF-GUN CARRIAGE FACTORY (Ordnance Factory), JBP", category: "Army & Defense", type: 'govt' },
  { name: "OFK-ORDNANCE FACTORY KHAMARIA, JBP", category: "Army & Defense", type: 'govt' },
  { name: "GIF- GREY IRON FOUNDRY, JBP", category: "Army & Defense", type: 'govt' },
  { name: "FIELD GUN ORDNANCE FACTORY KANPUR", category: "Army & Defense", type: 'govt' },
  { name: "JAK ARMY SCHOOL JABALPUR", category: "Army & Defense", type: 'govt' },
  { name: "GRC ARMY SCHOOL JABALPUR", category: "Army & Defense", type: 'govt' },

  // Govt - Schools & Educational
  { name: "KV-COD –KENDRIYA VIDYALAYA, JBP", category: "Schools & KVs", type: 'govt' },
  { name: "KV-OFK- KENDRIYA VIDYALAYA, JBP", category: "Schools & KVs", type: 'govt' },
  { name: "GCF- KENDRIYA VIDYALAYA, JBP", category: "Schools & KVs", type: 'govt' },
  { name: "KV-TFRI- KENDRIYA VIDYALAYA, JBP", category: "Schools & KVs", type: 'govt' },
  { name: "STATE INSTITUTE OF SCIENCE EDUCATION, JBP", category: "Schools & KVs", type: 'govt' },
  { name: "COLLEGE OF TEACHERS EDUCATION, JBP", category: "Schools & KVs", type: 'govt' },
  { name: "MAHATMAGANDHI GRAMIN VIKAS SANSTHAN, JBP", category: "Schools & KVs", type: 'govt' },
  { name: "HINDI TEACHING ORGANIZATION, JBP", category: "Schools & KVs", type: 'govt' },

  // Govt - Technical Colleges
  { name: "IIITPDPM-INDIAN INSTITUTE INFORMATION TECHNOLOGY, JBP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, SHAJHAPUR, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, ALIRAJPUR, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, SIDHI, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, BALAGHAT, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, ANUPPUR, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, ITARSI, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, BETUL, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, PAWAI, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, PANNA, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, WAIDHAN, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE, DINDORI, MP", category: "Technical & Polytechnic", type: 'govt' },
  { name: "RGPV BHOPAL", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE RAGHOGARH", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE BARELI", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE REWA", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE BURHANPUR", category: "Technical & Polytechnic", type: 'govt' },
  { name: "POLYTECHNIC COLLEGE SHIVPURI", category: "Technical & Polytechnic", type: 'govt' },
  { name: "S.V. POLYTECHNIC COLLEGE BHOPAL", category: "Technical & Polytechnic", type: 'govt' },
  { name: "CIPET GWALIOR", category: "Technical & Polytechnic", type: 'govt' },
  { name: "GOVT. POLYTECHNIC COLLEGE SENDHWA", category: "Technical & Polytechnic", type: 'govt' },

  // Govt - Railways & Others
  { name: "WCR-INDIAN RAILWAYS, THE SMM., JBP", category: "Railways & Public Works", type: 'govt' },
  { name: "WCR-INDIAN RAILWAYS, THE SMM.,DLS. JBP", category: "Railways & Public Works", type: 'govt' },
  { name: "WCR-INDIAN RAILWAYS, THE SMM.,ELS. JBP", category: "Railways & Public Works", type: 'govt' },
  { name: "RAILWAY SCHOOL, KATNI", category: "Railways & Public Works", type: 'govt' },
  { name: "KRISHI MAHAVIDYALAYA GANJ BASODA, MP", category: "Railways & Public Works", type: 'govt' },

  // Private Sector
  { name: "BILLABONG HIGH INTERNATIONAL SCHOOL, JBP", category: "Private Schools", type: 'pvt' },
  { name: "SMALL WONDER SCHOOL, JBP", category: "Private Schools", type: 'pvt' },
  { name: "DPS SCHOOL DAMOH", category: "Private Schools", type: 'pvt' },
  { name: "DPS SCHOOL JBP", category: "Private Schools", type: 'pvt' },
  { name: "DPS SCHOOL JUNIOR JBP", category: "Private Schools", type: 'pvt' },
  { name: "ST. ALOYSIUS SCHOOL JBP", category: "Private Schools", type: 'pvt' },
  { name: "ST ALOYSIUS SCHOOL RIMJHA", category: "Private Schools", type: 'pvt' },
  { name: "ST ALOYSIUS SCHOOL GOUR", category: "Private Schools", type: 'pvt' },
  { name: "ST PAUL SCHOOL KATNI", category: "Private Schools", type: 'pvt' },
  { name: "ST. MERRY SCHOOL, BALAGHAT", category: "Private Schools", type: 'pvt' },
  { name: "ADITYA HEIGHER SECONDARY SCHOOL, JBP", category: "Private Schools", type: 'pvt' },
  { name: "ASHOKA HALL HIGH SCHOOL V.NAGAR, JBP", category: "Private Schools", type: 'pvt' },

  { name: "MRF LIMITED", category: "Industries & Universities", type: 'pvt' },
  { name: "HINDALCO INDUSTRIES, BARGAWAN", category: "Industries & Universities", type: 'pvt' },
  { name: "EKLAVYA UNIVERSITY, DAMOH", category: "Industries & Universities", type: 'pvt' },
  { name: "SARDAR PATEL ENGG. COLLEGE, BALAGHAT", category: "Industries & Universities", type: 'pvt' },
  { name: "OJASWINI ENGG. COLLEGE, DAMOH", category: "Industries & Universities", type: 'pvt' }
];

export const INITIAL_TESTIMONIALS: ClientTestimonial[] = [
  { id: '1', clientName: 'Dr. R.K. Sharma', role: 'Principal, Govt. Polytechnic College', feedback: 'The NComputing lab setup by Oriental Computer Inc. has significantly reduced our electricity bills. The team was professional, and the migration of our legacy systems was seamless.', location: 'Jabalpur, MP' },
  { id: '2', clientName: 'Mrs. Anjali Gupta', role: 'Head Librarian, St. Aloysius School', feedback: 'Digitizing our library seemed like a daunting task, but their team handled the physical register migration perfectly. The LMS is very user-friendly and has modernized our workflow.', location: 'Allahabad, UP' },
  { id: '3', clientName: 'Mr. Vikram Singh', role: 'IT Administrator, City Eye Hospital', feedback: 'Reliable networking is critical for our hospital. Oriental Computer Inc. provided a robust infrastructure that has been running without issues for over two years.', location: 'Delhi NCR' }
];
