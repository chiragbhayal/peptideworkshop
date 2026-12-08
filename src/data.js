// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to update the page. Everything below is content.
//  Lines marked TODO need real values before going live.
//  Keep this workshop educational: no dosing, injection protocols or sourcing.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  brand: 'FGIIT Fitness Academy',
  whatsapp: '', // TODO: WhatsApp number with country code, digits only, e.g. '9198XXXXXXXX'
  phone: '', // TODO
  address: 'FGIIT Academy, Surat', // TODO: full street address
  mapsUrl: 'https://maps.google.com/?q=FGIIT+Academy+Surat', // TODO
  // Bookings and payments go through the FG API (Razorpay: Gomzi Consulting). Orders show in Gomzi admin > FGIIT > All Order.
  api: 'https://api.fggroup.in/public/v1/fgiit-workshop',
  links: { terms: '#', privacy: '#', refund: '#' },
};

export const WORKSHOP = {
  slug: 'peptide',
  code: 'PW-02',
  name: 'Peptide & Anabolic Science Workshop',
  short: 'Peptide Science',
  price: 2999,
  earlyBirdOff: 500, // early bird = ₹2,499
  earlyBirdDays: 10,
  hours: 4,
  format: '4-hour workshop',
  timeLabel: 'Sunday · time TBA', // TODO: e.g. '10:00 AM – 2:00 PM'
  seatsTotal: 25,
  // TODO: real batch dates (YYYY-MM-DD). Mostly Sundays.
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
  { at: 0, len: 1.5, title: 'How peptides work & the main categories', note: 'The biology, GH secretagogues, recovery peptides, GLP-1s.' },
  { at: 1.5, len: 1, title: 'Risks, side effects & legal status in India', note: 'Myth vs science, fake products, what the law says.' },
  { at: 2.5, len: 1, title: "The trainer's role & natural alternatives", note: 'What to tell clients, when to refer, sleep, food and training.' },
  { at: 3.5, len: 0.5, title: 'Q&A and certificates', note: 'Bring your hardest client questions.' },
];

export const NOT_TAUGHT = ['Dosing or cycles', 'Injection protocols', 'Where to buy'];

export const INCLUDES = [
  'Session notes (PDF)',
  'Evidence summary for each category',
  'FGIIT Certificate of Participation',
  'Guest expert session', // TODO: confirm doctor / pharmacologist
];

// Every workshop's batches, so a combo can pick a date for each one. Keep in step with each page's WORKSHOP.batches
// and fg-api src/controllers/public/fgiit-workshop/catalog.js. Live seats come from the API when it answers.
export const WORKSHOP_DATES = {
  cupping: { short: 'Cupping & Recovery', batches: ['2027-01-10', '2027-02-14'] },
  peptide: { short: 'Peptide Science', batches: ['2027-01-17', '2027-02-21'] },
  strength: { short: 'Weightlifting & Powerlifting', batches: ['2027-01-24', '2027-02-28'] },
  nutrition: { short: 'Healthy Recipes', batches: ['2027-01-31', '2027-03-07'] },
};

export const COMBOS = [
  { id: 'cupping-peptide', workshops: ['cupping', 'peptide'], name: 'Peptide + Cupping', includes: 'Cupping & Recovery + Peptide Science', price: 3999, was: 4998 },
  { id: 'all-4', workshops: ['cupping', 'peptide', 'strength', 'nutrition'], name: 'All 4 workshops', includes: 'Cupping · Peptide · Strength · Nutrition', price: 7999, was: 9996 },
];

export const FAQS = [
  { q: 'Will you teach dosing or where to buy?', a: 'No. This is a science and safety workshop. We cover how peptides work, the evidence, the risks and the law, not protocols or sourcing.' },
  { q: 'Do I need a science background?', a: 'No. We explain everything in plain language, starting from what a peptide actually is.' },
  { q: 'What should I bring?', a: 'A notebook and your questions. Everything else is provided.' },
  { q: 'Is lunch included?', a: "It's a 4-hour session, so there is no lunch break." },
  { q: 'What certificate will I get?', a: 'An FGIIT Certificate of Participation with a unique ID you can verify.' },
  { q: 'Can I get a refund?', a: 'No. Workshop fees are non-refundable once your seat is booked.' },
  { q: 'Where is the venue?', a: 'FGIIT Academy, Surat. The exact address, map and parking details are sent with your ticket.' },
  { q: 'Who do I contact for questions?', a: 'Tap the WhatsApp button anywhere on this page and our team will reply.' },
];
