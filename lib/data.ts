export const COMPANY = {
  name: 'KSK Advisors',
  tagline: 'Banking Experience. Business Results.',
  subTagline: 'Transforming institutional expertise into measurable growth for businesses across India.',
  founded: 2018,
  email: 'kshambhu2006@gmail.com',
  phone: '9891216570',
  phoneDisplay: '98912 16570',
  address: 'Aditya City Centre, Indirapuram, Ghaziabad – 201014, Uttar Pradesh',
  addressShort: 'Aditya City Centre, Indirapuram, Ghaziabad',
  mapLink: 'https://maps.google.com/?q=Aditya+City+Centre+Indirapuram+Ghaziabad',
  linkedin: 'https://www.linkedin.com/company/ksk-advisors',
  whatsapp: '919891216570',
  experience: '80+',
  experienceLabel: 'Combined Institutional Years',
  clients: '150+',
  clientsLabel: 'Projects Advised',
  successRate: '94%',
  successRateLabel: 'Loan Sanction Rate',
  crores: '₹500+',
  croresLabel: 'Cr. Capital Facilitated',
};

export const TEAM = [
  {
    id: 'kumar-shambhu',
    name: 'Kumar Shambhu',
    role: 'Founder & Senior Advisor',
    vertical: 'Project Planning, Funding & Real Estate',
    experience: '22+ years',
    bio: 'A veteran banker with 22+ years in mainstream banking including credit sanctioning, large-ticket project appraisals, and real estate investment advisory. Kumar brings deep institutional credibility to every mandate.',
    expertise: [
      'Credit Sanctioning & Appraisal',
      'Real Estate Investment Strategy',
      'Project Funding Structure',
      'Bank & NBFC Liaison',
      'Capital Syndication',
    ],
    email: 'kshambhu2006@gmail.com',
    phone: '9891216570',
    avatar: 'KS',
    color: '#0E2147',
    accentColor: '#C49A22',
  },
  {
    id: 'ambrish-rai',
    name: 'Ambrish Rai',
    role: 'Director – Project Finance',
    vertical: 'Project Planning, Funding & Investment Planning',
    experience: '20+ years',
    bio: 'Specialist in Detailed Project Reports (DPRs), Ambrish has guided hundreds of MSMEs through complex credit processes. His expertise in bank liaison and portfolio strategy makes him the go-to advisor for structured finance.',
    expertise: [
      'DPR Specialist',
      'Portfolio Strategy',
      'Bank Liaison Management',
      'MSME Finance',
      'Term Loan Structuring',
    ],
    avatar: 'AR',
    color: '#1A3265',
    accentColor: '#C49A22',
  },
  {
    id: 'sagar',
    name: 'Sagar',
    role: 'Senior Analyst – Financial Modeling',
    vertical: 'Project Planning, Funding & Investment Planning',
    experience: '18+ years',
    bio: 'A financial modeling expert, Sagar specializes in CMA data preparation formatted precisely for RBI-compliant credit evaluation. His command of MSME and SIDBI schemes has unlocked capital for growing businesses nationwide.',
    expertise: [
      'CMA Data Preparation',
      'Financial Modeling',
      'SIDBI & CGTMSE Schemes',
      'Feasibility Analysis',
      'Investment Projections',
    ],
    avatar: 'SA',
    color: '#2F4F8F',
    accentColor: '#C49A22',
  },
  {
    id: 'deepak-sharma',
    name: 'Deepak Sharma',
    role: 'Director – Corporate Training',
    vertical: 'Sales & Motivational Training',
    experience: '20+ years',
    bio: 'A dynamic corporate trainer with two decades of transforming sales teams and organizational cultures. Deepak's high-energy workshops have shaped leadership at MSMEs, NBFCs, and large corporates across India.',
    expertise: [
      'Sales Team Transformation',
      'Leadership Coaching',
      'Objection Handling',
      'NBFC & DSA Training',
      'Motivational Speaking',
    ],
    avatar: 'DS',
    color: '#0A1A38',
    accentColor: '#DAAA2A',
  },
];

export const SERVICES = [
  {
    id: 'project-planning-funding',
    title: 'Project Planning & Funding',
    icon: 'BuildingLibrary',
    shortDesc: 'End-to-end project structuring, DPR drafting, and capital syndication aligned with bank credit standards.',
    description:
      'We transform your business idea into a bankable, investor-ready proposition — from Detailed Project Reports and CMA data to complete capital syndication through PSU banks, private banks, NBFCs, CGTMSE, and SIDBI.',
    features: [
      'Bankable DPRs & Feasibility Reports',
      'CMA Data (RBI Framework)',
      'Term Loans & Cash Credit (CC)',
      'CGTMSE / SIDBI Scheme Access',
      'Legal, Technical & Asset Valuation Coordination',
      'NBFC & Bank Capital Syndication',
    ],
    leads: ['Kumar Shambhu', 'Ambrish Rai', 'Sagar'],
    color: 'navy',
    highlight: true,
    stat: '₹500+ Cr',
    statLabel: 'Capital Facilitated',
  },
  {
    id: 'real-estate-advisory',
    title: 'Real Estate Project Planning',
    icon: 'Home',
    shortDesc: 'Comprehensive viability reports and institutional funding for residential and commercial projects.',
    description:
      'From residential townships to commercial complexes — we deliver viability analysis, funding structures, and due diligence that protect your investment and accelerate project delivery.',
    features: [
      'Residential & Commercial Viability Reports',
      'Institutional Funding Tie-Ups',
      'Legal & Financial Due Diligence',
      'Investment Analysis & ROI Modeling',
      'Construction Loan Structuring',
      'Developer-Banker Liaison',
    ],
    leads: ['Kumar Shambhu'],
    color: 'gold',
    highlight: false,
    stat: '25+',
    statLabel: 'Real Estate Projects Advised',
  },
  {
    id: 'investment-planning',
    title: 'Investment Planning',
    icon: 'TrendingUp',
    shortDesc: 'Strategic investment advisory, capital restructuring, and investor pitch decks for business expansion.',
    description:
      'We architect investment strategies tailored to business growth cycles — from commercial real estate portfolios and capital restructuring to investor-ready pitch decks that open boardroom doors.',
    features: [
      'Corporate Investment Strategy',
      'Commercial & Residential Portfolios',
      'Investor Pitch Deck Creation',
      'Capital Restructuring',
      'Business Expansion Financing',
      'Wealth Optimization Advisory',
    ],
    leads: ['Ambrish Rai', 'Sagar', 'Kumar Shambhu'],
    color: 'teal',
    highlight: false,
    stat: '94%',
    statLabel: 'Loan Sanction Rate',
  },
  {
    id: 'sales-training',
    title: 'Sales & Motivational Training',
    icon: 'Users',
    shortDesc: 'High-impact corporate training for sales teams, leadership, and NBFC/DSA staff.',
    description:
      'We don\'t just train teams — we transform them. From high-value closing techniques and objection handling to leadership programs designed for MSMEs and specialized banking/credit product training for DSA ground staff.',
    features: [
      'Sales Team Workshops',
      'High-Value Closing Techniques',
      'Objection Handling Masterclass',
      'Leadership & Motivation Programs',
      'Banking/Credit Product Training for DSAs',
      'NBFC Ground Staff Development',
    ],
    leads: ['Deepak Sharma'],
    color: 'crimson',
    highlight: false,
    stat: '5000+',
    statLabel: 'Professionals Trained',
  },
];

export const CLIENTS = [
  {
    id: 'satya-group',
    name: 'Satya Group',
    sector: 'Real Estate Development',
    logo: 'SG',
    status: 'Active',
    description: 'Project funding advisory and DPR preparation for residential township development in Delhi-NCR.',
  },
  {
    id: 'vastu-homes',
    name: 'Vastu Homes',
    sector: 'Residential Real Estate',
    logo: 'VH',
    status: 'Active',
    description: 'Comprehensive residential project viability report and institutional funding structuring.',
  },
  {
    id: 'gulshan-group',
    name: 'Gulshan Group',
    sector: 'Real Estate & Hospitality',
    logo: 'GG',
    status: 'Active',
    description: 'Commercial real estate investment analysis and capital syndication for mixed-use development.',
  },
  {
    id: 'aditya-group',
    name: 'Aditya Group',
    sector: 'Infrastructure & Real Estate',
    logo: 'AG',
    status: 'Active',
    description: 'End-to-end project funding and investment planning for large-scale infrastructure development.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rajiv Mehta',
    title: 'Managing Director',
    company: 'NCR Infrastructure Ltd.',
    quote:
      "KSK Advisors transformed our loan application from a rejected proposal to a sanctioned ₹45 crore term loan. Kumar Shambhu's banking insight is unmatched — he knows exactly what credit committees look for.",
    rating: 5,
    service: 'Project Planning & Funding',
  },
  {
    id: 2,
    name: 'Priya Agarwal',
    title: 'CEO',
    company: 'GreenBuild Developers',
    quote:
      'Ambrish Rai prepared our DPR with a level of financial detail that impressed three consecutive bank managers. We secured ₹28 crore within 60 days of engaging KSK. I recommend them without reservation.',
    rating: 5,
    service: 'Real Estate Project Planning',
  },
  {
    id: 3,
    name: 'Suresh Bansal',
    title: 'Director – Sales',
    company: 'Maxim Finance Services',
    quote:
      "Deepak Sharma's training program was the turning point for our DSA team. Productivity increased 40% within two months. His banking knowledge combined with motivational coaching is a rare combination.",
    rating: 5,
    service: 'Sales & Motivational Training',
  },
  {
    id: 4,
    name: 'Ankit Sharma',
    title: 'Founder',
    company: 'TechServe Solutions',
    quote:
      "Sagar's CMA data preparation was impeccable — the first time our SIDBI application sailed through without a single query from the bank. KSK Advisors saved us months of back-and-forth.",
    rating: 5,
    service: 'Project Planning & Funding',
  },
];

export const FAQS = [
  {
    q: 'What is a Detailed Project Report (DPR) and why do I need one?',
    a: "A DPR is the cornerstone document for any bank or institutional loan application. It covers your project's technical feasibility, financial projections, CMA data, and repayment capacity — all formatted to the bank's credit committee standards. Without a quality DPR, most applications are rejected at the first stage.",
  },
  {
    q: 'How long does the loan facilitation process typically take?',
    a: 'With complete documentation, most MSME term loans and CC limits are sanctioned within 45–90 days. Real estate and large-ticket funding may take 90–150 days depending on the lender and project complexity. We actively follow up at every stage to minimize delays.',
  },
  {
    q: 'What types of loans and schemes do you help with?',
    a: 'We cover the full spectrum: Term Loans, Cash Credit (CC), Overdraft, CGTMSE, SIDBI schemes (SFAC, CLCSS), PMEGP, NHB loans, construction finance, and NBFC lending. We select the best instrument based on your project profile and repayment capacity.',
  },
  {
    q: 'What is your success rate for loan sanctions?',
    a: 'Our overall loan sanction rate is 94% for clients who engage us with complete business information. We assess project viability before committing, so we only take on mandates where we see a clear path to sanction.',
  },
  {
    q: 'Do you offer training for my entire sales team or just individual coaching?',
    a: 'Both. Deepak Sharma offers workshops for teams of 10–200 people, covering sales strategy, closing techniques, and product knowledge. Individual executive coaching is also available for senior leaders and NBFC managers.',
  },
  {
    q: 'Can you help with investment decisions for real estate purchases?',
    a: 'Yes. We provide comprehensive investment analysis covering location feasibility, ROI projections, legal due diligence recommendations, and financing options. We serve both institutional investors and individual HNI clients.',
  },
];

export const RESOURCES = [
  {
    id: 'sample-dpr',
    title: 'Sample DPR Structure',
    description: 'Understand what a bank-ready Detailed Project Report looks like — annotated sections and financial templates.',
    type: 'PDF',
    size: '2.4 MB',
    icon: 'FileText',
  },
  {
    id: 'cgtmse-guide',
    title: 'CGTMSE Scheme Guide 2024',
    description: 'A plain-English guide to CGTMSE eligibility, coverage limits, and application process for MSMEs.',
    type: 'PDF',
    size: '1.1 MB',
    icon: 'Shield',
  },
  {
    id: 'loan-checklist',
    title: 'Project Loan Checklist',
    description: 'The complete documentation checklist for term loan and CC applications at PSU and private banks.',
    type: 'PDF',
    size: '540 KB',
    icon: 'CheckSquare',
  },
  {
    id: 'investment-playbook',
    title: 'Real Estate Investment Playbook',
    description: 'Key metrics, due diligence steps, and financing options for commercial and residential property investment.',
    type: 'PDF',
    size: '1.8 MB',
    icon: 'BookOpen',
  },
];

export const STATS = [
  { value: 80, suffix: '+', label: 'Combined Years of Institutional Experience', prefix: '' },
  { value: 150, suffix: '+', label: 'Projects & Mandates Advised', prefix: '' },
  { value: 500, suffix: '+', label: 'Crore Capital Facilitated', prefix: '₹' },
  { value: 94, suffix: '%', label: 'Loan Sanction Success Rate', prefix: '' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Initial Consultation',
    description: 'We understand your project, business model, and funding requirements in a confidential 60-minute call.',
    icon: 'MessageSquare',
  },
  {
    step: '02',
    title: 'Feasibility & Mandate Review',
    description: 'We assess project viability, target funding size, and the optimal lending structure before engagement.',
    icon: 'Search',
  },
  {
    step: '03',
    title: 'Document Preparation',
    description: 'Our team prepares DPR, CMA data, and all supporting documents to bank-compliance standards.',
    icon: 'FileText',
  },
  {
    step: '04',
    title: 'Bank Liaison & Submission',
    description: 'We manage the complete interface with bank credit teams, follow up on queries, and track sanctions.',
    icon: 'Handshake',
  },
  {
    step: '05',
    title: 'Sanction & Disbursement',
    description: 'We coordinate final conditions, documentation, and disbursement milestones until funds are released.',
    icon: 'CheckCircle',
  },
];
