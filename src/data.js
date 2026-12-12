// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the page. Everything below is content.
//  Lines marked TODO need real values before going live.
//  Keep this workshop educational: no dosing, injection protocols or sourcing.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  brand: 'FGIIT Fitness Academy',
  whatsapp: '', // TODO: WhatsApp number with country code, digits only, e.g. '9198XXXXXXXX'
  phone: '', // TODO
  address: '2, Gomzi, Near Sumul dairy road, Katargam, Surat-395004',
  shortAddress: 'Katargam, Surat',
  mapsUrl: 'https://maps.google.com/?q=2,+Gomzi,+Near+Sumul+dairy+road,+Katargam,+Surat-395004',
  // Bookings and payments go through the FG API (Razorpay: Gomzi Consulting). Orders show in Gomzi admin > FGIIT > All Order.
  api: 'https://api.fggroup.in/public/v1/fgiit-workshop',
  links: { terms: '#', privacy: '#', refund: '#' },
};

export const WORKSHOP = {
  slug: 'peptide',
  code: 'PW-02',
  name: 'Peptide & Anabolic Science Workshop',
  short: 'Peptide Science',
  price: 999,
  earlyBirdOff: 500, // early bird = ₹499
  earlyBirdDays: 10,
  hours: 2,
  format: '2-hour live, in-person workshop',
  timeLabel: 'Time TBA', // The weekday comes from the batch date managed in admin.
  seatsTotal: 25,
  // Loading fallback. Published dates are managed in FGIIT > Workshop Dates.
  batches: [
    { id: '2027-01-17', date: '2027-01-17', seatsTaken: 0 },
    { id: '2027-02-21', date: '2027-02-21', seatsTaken: 0 },
  ],
};

export const FOUNDER = {
  name: 'Mr. Gautam Jani',
  role: 'Founder, FGIIT Fitness Academy',
  photo: './gautam-jani.jpeg',
  photoAlt: "Mr. Gautam Jani, founder of FGIIT, writing notes at his desk",
  photoPos: '50% 30%', // which part of the photo stays in frame
  quote: '', // TODO
  leadTrainer: '', // TODO
  guest: '', // TODO: guest doctor / pharmacologist, e.g. 'Dr. Name, MD Pharmacology'
  stats: [],
};

export const TESTIMONIALS = [];

export const SESSION_PHOTOS = [
  { src: './sessions/individual-guidance.jpeg', alt: 'A trainer guiding a participant during an in-person physique assessment', label: 'Face-to-face guidance', caption: 'Focused conversations with our faculty.', position: '50% 25%' },
  { src: './sessions/classroom-presentation.png', alt: 'An instructor presenting a lesson on gastritis symptoms to students in an FGIIT classroom', label: 'Live classroom learning', caption: 'Learn alongside fellow fitness professionals.', width: 1672, height: 941 },
  { src: './sessions/certificate-group.png', alt: 'FGIIT students and faculty holding certificates together in a classroom', label: 'Students at FGIIT', caption: 'Real people. Shared learning.', width: 1436, height: 994, zoom: 1.16 },
];

export const PROBLEMS = [
  'Advice online mixes real research with marketing and guesswork.',
  'Fake and untested products are common, and the risks are rarely mentioned.',
  'A trainer who can explain the facts calmly earns trust that lasts.',
];

export const CATEGORIES = [
  {
    sym: 'GHs',
    no: '01',
    name: 'GH secretagogues',
    claim: 'Marketed to raise growth hormone release for muscle, fat loss and sleep.',
    examine: 'What the studies measured, in whom, and how far the claims go beyond them.',
  },
  {
    sym: 'Rp',
    no: '02',
    name: 'Recovery peptides',
    claim: 'Marketed to speed up healing of tendons, ligaments and muscle.',
    examine: 'How much of the evidence is animal or lab research, and what is still unknown in people.',
  },
  {
    sym: 'G1',
    no: '03',
    name: 'GLP-1 medicines',
    claim: 'Prescription medicines for blood sugar and weight, now widely misused.',
    examine: 'Why they need a doctor, the side effects, and what clients should hear from a trainer.',
  },
];

export const MYTHS = [
  {
    myth: 'Peptides are natural, so they are safe.',
    fact: 'Many are research compounds with little or no long-term human safety data. "Natural" is not the same as "tested".',
  },
  {
    myth: 'What you buy online is what the label says.',
    fact: 'Products sold as "research chemicals" are largely unregulated. Wrong content, wrong strength and contamination are real risks.',
  },
  {
    myth: 'GLP-1s are just a gym shortcut for fat loss.',
    fact: 'They are prescription medicines with real benefits under medical supervision, and real side effects without it.',
  },
  {
    myth: 'A good trainer should tell clients what to take.',
    fact: "A trainer's job is to educate and refer. Diagnosis, prescription and dosing belong with a doctor.",
  },
];

export const OUTCOMES = [
  { t: 'Understand how they work', d: 'What peptides are and how they act in the body, without jargon.' },
  { t: 'Know the categories', d: 'GH secretagogues, recovery peptides and GLP-1s: what each claims to do.' },
  { t: 'Separate myth from evidence', d: 'What the research actually shows, and where it stops.' },
  { t: 'Spot the risks', d: 'Side effects, contamination and the problem with unverified products.' },
  { t: 'Know the law in India', d: "What's approved, what needs a prescription, and what isn't approved." },
  { t: 'Answer clients with confidence', d: 'What to say, when to refer to a doctor, and natural alternatives: sleep, food, training.' },
];

export const AUDIENCE = [
  { t: 'Trainers & coaches', d: 'Your clients are asking. Have a straight answer.' },
  { t: 'Advanced lifters', d: 'Cut through gym talk with what research shows.' },
  { t: 'Nutrition students', d: 'Context your textbooks have not caught up with.' },
  { t: 'Gym owners', d: 'Protect your members and your reputation.' },
];

// hours from start — drives the protocol bar
export const SCHEDULE = [
  { at: 0, len: 0.5, title: 'Peptides, HGH & IGF-1: the foundations', note: 'Human growth hormone (HGH), insulin-like growth factor 1 (IGF-1), peptide biology and the main categories.' },
  { at: 0.5, len: 0.5, title: 'Peptide names & anabolic science', note: 'GHRP-2, GHRP-6, ghrelin, CJC-1295, ipamorelin, GHK-Cu, BPC-157 and TB-500. Related compound: MK-677 (ibutamoren, a non-peptide compound).' },
  { at: 1, len: 2 / 3, title: 'Evidence, risks & the trainer’s role', note: 'Research limits, Indian legal awareness, client conversations and when to refer.' },
  { at: 5 / 3, len: 1 / 3, title: 'Live Q&A & takeaways', note: 'Ask the faculty your questions and leave with a clear evidence summary.' },
];

export const NOT_TAUGHT = ['Dosing or cycles', 'Injection protocols', 'Where to buy'];

export const INCLUDES = [
  '2 hours of live, in-person teaching',
  'Session notes (PDF)',
  'Evidence summary for each category',
  'FGIIT Certificate of Participation',
  'Live faculty Q&A',
];

// Loading fallback for combo dates. The API supplies current admin-managed dates and seats.
export const WORKSHOP_DATES = {
  cupping: { short: 'Cupping & Recovery', batches: ['2027-01-10', '2027-02-14'] },
  peptide: { short: 'Peptide Science', batches: ['2027-01-17', '2027-02-21'] },
  strength: { short: 'Weightlifting & Powerlifting', batches: ['2027-01-24', '2027-02-28'] },
  nutrition: { short: 'Healthy Recipes', batches: ['2027-01-31', '2027-03-07'] },
};

export const COMBOS = [
  // { id: 'cupping-peptide', workshops: ['cupping', 'peptide'], name: 'Peptide + Cupping', includes: 'Cupping & Recovery + Peptide Science', price: 3999, was: 4998 },
  { id: 'all-4', workshops: ['cupping', 'peptide', 'strength', 'nutrition'], name: 'All 4 workshops', includes: 'Cupping · Peptide · Strength · Nutrition', price: 2499, was: 4000 },
];

export const FAQS = [
  { q: 'Is this a live workshop or a recording?', a: 'This is a 2-hour, live, in-person workshop at FGIIT Academy, Surat. You learn with the faculty in the room and can ask questions during the live Q&A.' },
  { q: 'Will you teach dosing or where to buy?', a: 'No. This is a science and safety workshop. We cover how peptides work, the evidence, the risks and the law, not protocols or sourcing.' },
  { q: 'Do I need a science background?', a: 'No. We explain everything in plain language, starting from what a peptide actually is.' },
  { q: 'What should I bring?', a: 'A notebook and your questions. Everything else is provided.' },
  { q: 'Is lunch included?', a: 'It’s a 2-hour session, so there is no lunch break.' },
  { q: 'What certificate will I get?', a: 'An FGIIT Certificate of Participation with a unique ID you can verify.' },
  { q: 'Can I get a refund?', a: 'No. Workshop fees are non-refundable once your seat is booked.' },
  { q: 'Where is the venue?', a: '2, Gomzi, Near Sumul dairy road, Katargam, Surat-395004. Map and parking details are sent with your ticket.' },
  { q: 'Who do I contact for questions?', a: 'Tap the WhatsApp button anywhere on this page and our team will reply.' },
];
