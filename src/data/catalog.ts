export type ProgramCategory = 'Conferences' | 'Public Schedule' | 'In-House';

export interface CourseModule {
  code: string;
  title: string;
  summary: string;
}

export interface FeaturedEvent {
  id: string;
  programId: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  eventDateISO: string | null;
  icsStartUTC?: string;
  icsEndUTC?: string;
  dateLabel: string;
  timeLabel: string;
  formatLabel: string;
  image: string;
  imageAlt: string;
  topics: string[];
  speakers: { name: string; role: string }[];
  pricePhp: number;
}

export interface SeminarProgram {
  id: string;
  title: string;
  subtitle: string;
  category: ProgramCategory;
  dateLabel: string;
  timeLabel: string;
  formatLabel: string;
  faculty: string;
  pricePhp: number;
  priceNote: string;
  audience: string;
  modules: CourseModule[];
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  edition: string;
  pricePhp: number;
  summary: string;
  keyChapters: string[];
}

export interface ArticleBrief {
  id: string;
  title: string;
  author: string;
  readTime: string;
  topic: string;
  excerpt: string;
  paragraphs: string[];
}

export type AwardTrack =
  | 'Innovation & Sales'
  | 'Marketing & Mentorship'
  | 'Entrepreneurship';

export interface AwardProgram {
  id: string;
  logoKey: 'innovation' | 'ymma' | 'mmma' | 'we-awards' | 'sales-masters';
  name: string;
  acronym: string;
  track: AwardTrack;
  cadence: string;
  tagline: string;
  description: string;
  eligibility: string;
  criteria: string[];
}

export const FEATURED_EVENTS: FeaturedEvent[] = [
  {
    id: 'prosperity-forum-2026',
    programId: 'prog-prosperity-forum',
    eyebrow: 'Flagship Executive Forum',
    title: '2026 Mansmith Prosperity Forum',
    subtitle: 'How to Pivot, Re-Think, and Rebuild Trust in a Soft Economy',
    eventDateISO: '2026-12-02',
    icsStartUTC: '20261202T053000Z',
    icsEndUTC: '20261202T090000Z',
    dateLabel: 'Wednesday, December 2, 2026',
    timeLabel: '1:30 PM – 5:00 PM',
    formatLabel: 'Live via Zoom',
    image: '/assets/prosperity-forum.jpg',
    imageAlt:
      '2026 Mansmith Prosperity Forum featuring Chiqui Escareal-Go and Josiah Go, December 2, 2026, Live via Zoom',
    topics: [
      'The Reasoning Stack',
      'The Business Model Pivot',
      'The Trust Leadership',
    ],
    speakers: [
      { name: 'Chiqui Escareal-Go', role: 'Mansmith CEO' },
      { name: 'Josiah Go', role: 'Mansmith Chairman' },
    ],
    pricePhp: 4500,
  },
  {
    id: 'market-driving-summit-2026',
    programId: 'prog-market-driving-summit',
    eyebrow: 'Annual Strategy Summit',
    title: 'Market-Driving Innovation Summit',
    subtitle: 'Redefining Category Boundaries When Conventional Demand Plateaus',
    eventDateISO: '2026-10-15',
    icsStartUTC: '20261015T010000Z',
    icsEndUTC: '20261015T083000Z',
    dateLabel: 'Thursday, October 15, 2026',
    timeLabel: '9:00 AM – 4:30 PM',
    formatLabel: 'Makati & Live Stream',
    image: '/src/assets/images/business_summit_stage_1796098113728.jpg',
    imageAlt: 'Executive speaker addressing senior leaders at the Mansmith Market-Driving Innovation Summit',
    topics: [
      'Value Curve Reconstruction',
      'Channel Disruption & Pricing Power',
      'Non-Customer Conversion Playbooks',
    ],
    speakers: [
      { name: 'Josiah Go', role: 'Mansmith Chairman' },
      { name: 'Chiqui Escareal-Go', role: 'Mansmith CEO' },
    ],
    pricePhp: 8500,
  },
  {
    id: 'inhouse-strategy-lab',
    programId: 'prog-inhouse-strategy',
    eyebrow: 'Custom Corporate Cohort',
    title: 'Executive Strategy & Pivot Lab',
    subtitle: 'Tailored Boardroom Workshops Calibrated to Your P&L and Industry Cycle',
    eventDateISO: null,
    dateLabel: 'Scheduled by Cohort',
    timeLabel: 'Half-Day or Two-Day Intensive',
    formatLabel: 'On-Site or Live Virtual',
    image: '/src/assets/images/executive_boardroom_seminar_1796098113248.jpg',
    imageAlt: 'Executive boardroom prepared for a private Mansmith in-house strategy workshop',
    topics: [
      'Diagnostic Growth Audit',
      'Cross-Functional Alignment Sprint',
      '90-Day Commercial Execution Plan',
    ],
    speakers: [
      { name: 'Mansmith Senior Faculty', role: 'Lead Strategy Advisors' },
    ],
    pricePhp: 185000,
  },
];

export const SEMINAR_PROGRAMS: SeminarProgram[] = [
  {
    id: 'prog-prosperity-forum',
    title: '2026 Mansmith Prosperity Forum',
    subtitle: 'How to Pivot, Re-Think, and Rebuild Trust in a Soft Economy',
    category: 'Conferences',
    dateLabel: 'Dec 2, 2026',
    timeLabel: '1:30 PM – 5:00 PM',
    formatLabel: 'Live via Zoom',
    faculty: 'Chiqui Escareal-Go & Josiah Go',
    pricePhp: 4500,
    priceNote: 'Per seat · Group rates available',
    audience: 'CEOs, Founders, General Managers, and Senior Commercial Leaders',
    modules: [
      {
        code: '01',
        title: 'The Reasoning Stack',
        summary:
          'Separate cyclical noise from structural market shifts using structured decision-making frameworks under budget pressure.',
      },
      {
        code: '02',
        title: 'The Business Model Pivot',
        summary:
          'Reconfigure cost structure, offer packaging, and revenue streams to protect margin without eroding brand equity.',
      },
      {
        code: '03',
        title: 'The Trust Leadership',
        summary:
          'Align frontline teams, partners, and customers through clear accountability and transparent communication in uncertain quarters.',
      },
    ],
  },
  {
    id: 'prog-market-driving-summit',
    title: 'Market-Driving Innovation Summit',
    subtitle: 'Creating uncontested value propositions across B2B and consumer markets',
    category: 'Conferences',
    dateLabel: 'Oct 15, 2026',
    timeLabel: '9:00 AM – 4:30 PM',
    formatLabel: 'Makati & Hybrid',
    faculty: 'Josiah Go & Chiqui Escareal-Go',
    pricePhp: 8500,
    priceNote: 'Full-day pass with digital workbook',
    audience: 'Chief Marketing Officers, Product Directors, and Category Heads',
    modules: [
      {
        code: '01',
        title: 'Market-Driven vs. Market-Driving',
        summary:
          'Contrast incremental customer listening with proactive category creation and new value architectures.',
      },
      {
        code: '02',
        title: 'Rebuilding the Value Curve',
        summary:
          'Identify which legacy industry standards to eliminate or reduce while amplifying high-margin differentiators.',
      },
      {
        code: '03',
        title: 'Go-to-Market Commercialization',
        summary:
          'Translate strategic positioning into trade terms, sales force incentives, and launch milestones.',
      },
    ],
  },
  {
    id: 'prog-b2b-account-growth',
    title: 'Strategic Key Account & B2B Sales Mastery',
    subtitle: 'Protecting margins and expanding wallet share in enterprise accounts',
    category: 'Public Schedule',
    dateLabel: 'Nov 12–13, 2026',
    timeLabel: '9:00 AM – 12:30 PM',
    formatLabel: 'Live via Zoom',
    faculty: 'Mansmith Commercial Practice',
    pricePhp: 7800,
    priceNote: '2-morning certification track',
    audience: 'National Sales Managers, Key Account Directors, and B2B Leads',
    modules: [
      {
        code: '01',
        title: 'Buying Committee Mapping',
        summary:
          'Diagnose economic buyers, technical evaluators, and internal champions across complex procurement cycles.',
      },
      {
        code: '02',
        title: 'Value-Based Negotiation',
        summary:
          'Move conversations from unit-price discounting toward total cost of ownership and multi-year SLA commitments.',
      },
      {
        code: '03',
        title: 'Account Expansion Playbooks',
        summary:
          'Build quarterly business reviews that uncover cross-division upsell opportunities.',
      },
    ],
  },
  {
    id: 'prog-brand-architecture',
    title: 'Brand Positioning & Portfolio Architecture',
    subtitle: 'Clarifying brand roles to eliminate cannibalization across SKUs',
    category: 'Public Schedule',
    dateLabel: 'Nov 24, 2026',
    timeLabel: '1:00 PM – 5:00 PM',
    formatLabel: 'Live via Zoom',
    faculty: 'Chiqui Escareal-Go',
    pricePhp: 5200,
    priceNote: 'Per participant · Case kit included',
    audience: 'Brand Managers, Marketing Leads, and Founder-Operators',
    modules: [
      {
        code: '01',
        title: 'Portfolio Role Audit',
        summary:
          'Assign clear margin, traffic, and prestige roles across flagship, flanker, and value product tiers.',
      },
      {
        code: '02',
        title: 'Sharp Differentiation Statements',
        summary:
          'Craft verifiable brand promises grounded in operational proof points rather than generic claims.',
      },
    ],
  },
  {
    id: 'prog-inhouse-strategy',
    title: 'Executive Strategy & Pivot Lab (In-House)',
    subtitle: 'Bespoke team workshop calibrated to your company financials and competitive landscape',
    category: 'In-House',
    dateLabel: 'Custom Schedule',
    timeLabel: '4 to 12 Hours',
    formatLabel: 'On-Site or Live Virtual',
    faculty: 'Mansmith Senior Faculty',
    pricePhp: 185000,
    priceNote: 'Up to 25 executives · Includes pre-work audit',
    audience: 'Executive Committees, BU Heads, and Cross-Functional Leadership Teams',
    modules: [
      {
        code: '01',
        title: 'Pre-Workshop Commercial Diagnostic',
        summary:
          'Confidential review of your current product mix, channel economics, and competitor moves prior to session day.',
      },
      {
        code: '02',
        title: 'Live Strategy Working Session',
        summary:
          'Facilitated decision sprint applying Mansmith frameworks directly to your active annual operating plan.',
      },
      {
        code: '03',
        title: '90-Day Accountability Roadmap',
        summary:
          'Defined KPI owners, milestone dates, and executive review cadence ready for immediate rollout.',
      },
    ],
  },
];

export const BOOKS_CATALOG: BookItem[] = [
  {
    id: 'book-entrepreneurship-josiah',
    title: 'Entrepreneurship: The Josiah Go Way',
    author: 'Josiah Go & Chiqui Escareal-Go',
    edition: 'Hardcover Edition',
    pricePhp: 1250,
    summary:
      'Field-tested principles on opportunity spotting, business model design, and disciplined execution from Philippine enterprise builders.',
    keyChapters: [
      'Opportunity Spotting & Validation',
      'Designing Resilient Business Models',
      'Disciplined Cash & Team Execution',
    ],
  },
  {
    id: 'book-fundamentals-marketing',
    title: 'Fundamentals of Marketing in the Philippine Setting',
    author: 'Josiah Go',
    edition: 'Revised Practitioner Edition',
    pricePhp: 980,
    summary:
      'Comprehensive reference covering segmentation, channel architecture, pricing discipline, and brand equity management.',
    keyChapters: [
      'Segmentation & Target Market Fit',
      'Distribution & Trade Channel Economics',
      'Value-Driven Pricing & Brand Equity',
    ],
  },
  {
    id: 'book-market-driving',
    title: 'Market-Driving Strategy & Business Model Innovation',
    author: 'Josiah Go & Chiqui Escareal-Go',
    edition: 'Executive Print',
    pricePhp: 1150,
    summary:
      'A practical manual for executives shifting organizations from reactive competition to category-shaping growth.',
    keyChapters: [
      'Breaking Category Assumptions',
      'Value Curve Reconstruction',
      'Commercializing New Market Spaces',
    ],
  },
];

export const ARTICLE_BRIEFS: ArticleBrief[] = [
  {
    id: 'art-soft-economy-pivot',
    title: 'Why Cutting Price First Rarely Saves Margin in a Soft Economy',
    author: 'Josiah Go',
    readTime: '4 min read',
    topic: 'Business Model Pivot',
    excerpt:
      'When demand tightens, knee-jerk discounting trains buyers to wait. Re-engineering offer architecture preserves cash flow and trust.',
    paragraphs: [
      'Across past economic slowdowns, companies that react with across-the-board price cuts often discover a dual penalty: lower unit contribution without a sustainable lift in repeat volume.',
      'A stronger first response is to unbundle non-essential features, introduce calibrated entry pack sizes, or restructure payment terms for proven B2B accounts—preserving the anchor value of flagship offerings.',
      'In the 2026 Mansmith Prosperity Forum, executives examine three concrete diagnostic lenses—the Reasoning Stack, Business Model Pivot, and Trust Leadership—to decide where to defend margin and where to reshape delivery.',
    ],
  },
  {
    id: 'art-trust-leadership',
    title: 'Rebuilding Organizational Trust During Strategic Transitions',
    author: 'Chiqui Escareal-Go',
    readTime: '5 min read',
    topic: 'Trust Leadership',
    excerpt:
      'Strategy pivots stall not from flawed slide decks, but from unspoken skepticism between headquarters and frontline execution.',
    paragraphs: [
      'When leadership shifts commercial priorities mid-year, sales and operations teams immediately assess whether incentives, territory targets, and decision rights actually match the new message.',
      'Trust Leadership begins with coherence: naming what will stop, not only what will start. Teams execute faster when trade-offs are explicit and metrics reward the newly requested behaviors.',
      'Quarterly alignment rituals paired with clear customer-level feedback loops turn strategic ambiguity into measurable momentum.',
    ],
  },
];

export const AWARD_PROGRAMS: AwardProgram[] = [
  {
    id: 'award-innovation',
    logoKey: 'innovation',
    acronym: 'MIA',
    name: 'Mansmith Innovation Awards',
    track: 'Innovation & Sales',
    cadence: 'Annual Recognition · Global & Local',
    tagline:
      'This award seeks to recognize Filipino innovators and inspire future innovators, and for both to be celebrated not just in the Philippines but also globally.',
    description:
      'Recognizing trailblazing Filipino innovators transforming products, services, and business models across industries while inspiring the next wave of creators worldwide.',
    eligibility:
      'Filipino founders, intrapreneurs, and product/service teams delivering verifiable breakthrough innovation.',
    criteria: [
      'Market-driving value innovation beyond incremental tweaks',
      'Commercial scalability, adoption, and operational proof',
      'Inspirational impact for emerging Filipino innovators',
    ],
  },
  {
    id: 'award-ymma',
    logoKey: 'ymma',
    acronym: 'YMMA',
    name: 'Mansmith Young Market Masters Awards',
    track: 'Marketing & Mentorship',
    cadence: 'Annual Recognition · Since 2006',
    tagline:
      '35 years and below, who excel in marketing, sales, digital, innovation and entrepreneurship.',
    description:
      'The premier national distinction honoring high-performing young Filipino leaders aged 35 and below who deliver measurable business turnarounds and category growth.',
    eligibility:
      'Marketing, sales, digital, innovation, and entrepreneurial leaders aged 35 years and below.',
    criteria: [
      'Measurable business turnaround or category growth impact',
      'Originality in marketing, sales, digital, or product execution',
      'Ethical leadership and community/team contribution',
    ],
  },
  {
    id: 'award-mmma',
    logoKey: 'mmma',
    acronym: 'MMMA',
    name: 'Mansmith Market Masters Awards',
    track: 'Marketing & Mentorship',
    cadence: 'Senior Mentorship Recognition',
    tagline:
      'First and only mentoring recognition for senior marketers, based not on corporate performance, but on mentoring of Mansmith YMMA Winners.',
    description:
      'Created to honor seasoned marketing and commercial executives whose guidance and coaching helped shape Mansmith Young Market Masters Awardees.',
    eligibility:
      'Senior marketing executives and leaders who directly mentored Mansmith YMMA winners.',
    criteria: [
      'Direct mentorship of winning Mansmith YMMA awardees',
      'Enduring talent development and leadership stewardship',
      'Commitment to raising industry standards across generations',
    ],
  },
  {
    id: 'award-we',
    logoKey: 'we-awards',
    acronym: 'WE AWARDS',
    name: 'The WE Awards for Purposeful Entrepreneurship',
    track: 'Entrepreneurship',
    cadence: 'Purposeful Entrepreneurship',
    tagline:
      'For successful entrepreneurs who are able to balance business and family while leading or helping communities to thrive.',
    description:
      'Celebrating values-driven entrepreneurs who build resilient, profitable enterprises without sacrificing family stewardship or community upliftment.',
    eligibility:
      'Founders and entrepreneurs demonstrating sustained business performance, family stewardship, and civic impact.',
    criteria: [
      'Sustained enterprise resilience and commercial discipline',
      'Harmonious stewardship of family and business responsibilities',
      'Active leadership helping communities and stakeholders thrive',
    ],
  },
  {
    id: 'award-sales-masters',
    logoKey: 'sales-masters',
    acronym: 'MSMA',
    name: 'Mansmith Sales Masters Awards',
    track: 'Innovation & Sales',
    cadence: 'First-of-Its-Kind Sales Distinction',
    tagline:
      'The first-of-its-kind industry recognition honors sales professionals who aspire to drive the industry forward with integrity in the Philippines, inspiring networks along the way.',
    description:
      'Dedicated to exemplary Philippine sales leaders who elevate commercial discipline, ethical client relationships, and high-trust network leadership.',
    eligibility:
      'High-impact Philippine sales leaders, VPs, directors, and frontline commercial builders.',
    criteria: [
      'Consistent revenue and account excellence grounded in integrity',
      'Elevating sales professionalism and coaching frontline networks',
      'Long-term client trust and ethical trade execution',
    ],
  },
];

export type ConferenceTrack =
  | 'Executive & Innovation'
  | 'Commercial & Brand'
  | 'MSME & Youth';

export interface ConferenceSeries {
  id: string;
  logoKey:
    | 'market-masters'
    | 'innovation'
    | 'brand-summit'
    | 'sales-summit'
    | 'b2b-summit'
    | 'ymma-summit'
    | 'day8-msme'
    | 'senseitional';
  title: string;
  categoryLabel: string;
  track: ConferenceTrack;
  tagline: string;
  overview: string;
  audience: string;
  highlights: string[];
}

export const CONFERENCES_CATALOG: ConferenceSeries[] = [
  {
    id: 'conf-market-masters',
    logoKey: 'market-masters',
    title: 'Mansmith Market Masters Conference',
    categoryLabel: 'C-Suite · Flagship',
    track: 'Executive & Innovation',
    tagline: 'High-powered C-Suite executive Marketing Conference of the year',
    overview:
      'Mansmith’s flagship executive gathering bringing together top CEOs, chief marketing officers, and seasoned practitioners to examine strategic growth levers, category leadership, and boardroom case lessons.',
    audience: 'CEOs, Presidents, CMOs, and Senior Business Unit Heads',
    highlights: [
      'C-suite panels on navigating shifting consumer and macro headwinds',
      'Market-driving transformation stories from top Philippine brands',
      'Live executive Q&A and strategic takeaway synthesis',
    ],
  },
  {
    id: 'conf-innovation-summit',
    logoKey: 'innovation',
    title: 'Mansmith Innovation Summit',
    categoryLabel: 'Innovation · Awardees',
    track: 'Executive & Innovation',
    tagline: 'Innovative insights from the Mansmith Innovation Awardees',
    overview:
      'An in-depth showcase featuring Mansmith Innovation Awardees unpacking how they redesigned products, customer experiences, and business models to unlock new growth.',
    audience: 'Founders, Product Innovators, Strategy Leads, and R&D Heads',
    highlights: [
      'Breakthrough product, service, and business-model case studies',
      'Commercializing innovation from prototype to profitable scale',
      'Direct lessons from recognized Filipino innovators',
    ],
  },
  {
    id: 'conf-brand-summit',
    logoKey: 'brand-summit',
    title: 'Brand Summit',
    categoryLabel: 'Brand Building',
    track: 'Commercial & Brand',
    tagline: 'Insights from world-class brand builders',
    overview:
      'Focused on brand positioning, equity architecture, and creative distinction so brands earn enduring pricing power and customer preference.',
    audience: 'Brand Directors, Marketing Managers, and Category Leaders',
    highlights: [
      'Sharpening brand differentiation in crowded categories',
      'Balancing short-term performance demand with long-term equity',
      'Real-world turnaround lessons from leading brand stewards',
    ],
  },
  {
    id: 'conf-sales-summit',
    logoKey: 'sales-summit',
    title: 'Sales Summit',
    categoryLabel: 'Commercial Sales',
    track: 'Commercial & Brand',
    tagline: 'Different Sales Perspectives from industry leaders',
    overview:
      'A practical commercial summit equipping sales leaders with modern channel playbooks, trade negotiation rigor, and frontline team coaching models.',
    audience: 'VP Sales, National Sales Managers, and Trade Marketing Leads',
    highlights: [
      'Multi-channel execution across modern trade, general trade, and digital',
      'Protecting gross margin under promotional pressure',
      'High-accountability sales coaching and territory discipline',
    ],
  },
  {
    id: 'conf-b2b-summit',
    logoKey: 'b2b-summit',
    title: 'Mansmith B2B Summit',
    categoryLabel: 'Enterprise B2B',
    track: 'Commercial & Brand',
    tagline:
      'Strategies and secrets to developing successful B2B marketing and engagements',
    overview:
      'Dedicated exclusively to enterprise-to-enterprise commerce—from complex buying-committee alignment to consultative value propositions and key account expansion.',
    audience: 'B2B Directors, Enterprise Account Executives, and Industrial Marketers',
    highlights: [
      'Mapping multi-stakeholder enterprise procurement journeys',
      'Value-based selling beyond lowest-bid price competition',
      'Long-term client retention and account growth playbooks',
    ],
  },
  {
    id: 'conf-ymma-summit',
    logoKey: 'ymma-summit',
    title: 'Young Market Masters Summit',
    categoryLabel: 'Next-Gen Leaders',
    track: 'Executive & Innovation',
    tagline: 'New Insights from the Young Market Masters Awardees',
    overview:
      'Featuring Mansmith YMMA winners under 35 sharing fresh playbooks on rapid brand turnarounds, digital-native execution, and entrepreneurial leadership.',
    audience: 'Rising Brand Managers, High-Potential Leaders, and Growth Teams',
    highlights: [
      'Playbooks behind award-winning campaigns by leaders aged 35 and under',
      'Agile commercial testing with lean marketing budgets',
      'Career acceleration lessons from recent YMMA recipients',
    ],
  },
  {
    id: 'conf-day8-msme',
    logoKey: 'day8-msme',
    title: 'Day 8 MSME Summit',
    categoryLabel: 'MSMEs & Founders',
    track: 'MSME & Youth',
    tagline: 'Powered by Mansmith for MSMEs & Entrepreneurs',
    overview:
      'Built in partnership with Day 8 Business Academy to give small and medium enterprise owners practical blueprints on cash discipline, differentiation, and sustainable scaling.',
    audience: 'MSME Founders, Family Business Owners, and Growing Entrepreneurs',
    highlights: [
      'Breaking out of price wars through focused differentiation',
      'Structuring lean operations and working-capital discipline',
      'Scaling regional and niche businesses into resilient brands',
    ],
  },
  {
    id: 'conf-senseitional',
    logoKey: 'senseitional',
    title: 'Senseitional Student Summit',
    categoryLabel: 'Youth & Academe',
    track: 'MSME & Youth',
    tagline: 'Powered by Mansmith for HS, College Students, Faculty & Parents',
    overview:
      'An interactive learning conference bridging classroom theory and real business judgment for students, educators, and parents.',
    audience: 'High School & College Students, Business Faculty, and Parents',
    highlights: [
      'Developing entrepreneurial thinking and practical career readiness',
      'Real-world marketing case breakdowns tailored for young learners',
      'Mentorship perspectives from practitioners and educators',
    ],
  },
];

export type CourseDisciplineId =
  | 'marketing'
  | 'sales'
  | 'strategy'
  | 'innovation';

export interface CourseDiscipline {
  id: CourseDisciplineId;
  index: string;
  label: string;
  courseCount: number;
  headline: string;
  summary: string;
  featuredCourses: {
    code: string;
    title: string;
    focus: string;
    format: string;
    linkedProgramId?: string;
  }[];
}

export const COURSE_DISCIPLINES: CourseDiscipline[] = [
  {
    id: 'marketing',
    index: '01',
    label: 'Marketing',
    courseCount: 24,
    headline: 'Brand Architecture, Pricing Power & Demand Creation',
    summary:
      'Rigorous frameworks for category differentiation, consumer insight translation, media ROI, and defending price premiums across consumer and B2B markets.',
    featuredCourses: [
      {
        code: 'MKT-101',
        title: 'Brand Positioning & Portfolio Architecture',
        focus: 'Clarifying flagship, flanker, and value brand roles',
        format: 'Open & In-House',
        linkedProgramId: 'prog-brand-architecture',
      },
      {
        code: 'MKT-204',
        title: 'Value-Driven Pricing & Margin Defense',
        focus: 'Protecting contribution margin without reflexive discounting',
        format: 'Executive Workshop',
      },
      {
        code: 'MKT-308',
        title: 'B2B Marketing & Enterprise Demand Systems',
        focus: 'Multi-stakeholder positioning and technical value proof',
        format: '2-Day Intensive',
      },
      {
        code: 'MKT-412',
        title: 'Consumer Insight & Segmentation Strategy',
        focus: 'Converting behavioral shifts into profitable category segments',
        format: 'Open & In-House',
      },
    ],
  },
  {
    id: 'sales',
    index: '02',
    label: 'Sales',
    courseCount: 18,
    headline: 'Key Account Growth, Negotiation & Channel Mastery',
    summary:
      'Commercial playbooks built for enterprise account directors, trade managers, and frontline leaders winning wallet share without eroding terms.',
    featuredCourses: [
      {
        code: 'SLS-102',
        title: 'Strategic Key Account & B2B Sales Mastery',
        focus: 'Buying committee mapping and multi-year SLA expansion',
        format: 'Live via Zoom',
        linkedProgramId: 'prog-b2b-account-growth',
      },
      {
        code: 'SLS-205',
        title: 'Consultative Negotiation & Trade Terms',
        focus: 'Shifting procurement talks from price cuts to total value',
        format: '2-Half-Day Track',
      },
      {
        code: 'SLS-310',
        title: 'Distribution & Channel Economics',
        focus: 'Balancing modern trade, general trade, and digital channels',
        format: 'Executive Workshop',
      },
      {
        code: 'SLS-404',
        title: 'High-Accountability Sales Coaching',
        focus: 'Territory cadence, pipeline inspection, and rep productivity',
        format: 'In-House Cohort',
      },
    ],
  },
  {
    id: 'strategy',
    index: '03',
    label: 'Strategy',
    courseCount: 16,
    headline: 'Market-Driving Pivots & Competitive Alignment',
    summary:
      'Boardroom decision tools helping CEOs, general managers, and BU heads reshape business models during macro headwinds and industry transitions.',
    featuredCourses: [
      {
        code: 'STR-101',
        title: '2026 Mansmith Prosperity Forum',
        focus: 'Reasoning stack, business model pivot, and trust leadership',
        format: 'Flagship Forum',
        linkedProgramId: 'prog-prosperity-forum',
      },
      {
        code: 'STR-202',
        title: 'Executive Strategy & Pivot Lab',
        focus: '90-day commercial turnaround sprint calibrated to your P&L',
        format: 'Custom In-House',
        linkedProgramId: 'prog-inhouse-strategy',
      },
      {
        code: 'STR-306',
        title: 'Competitive Intelligence & Counter-Moves',
        focus: 'Anticipating category disruptors and defending profit pools',
        format: 'Executive Seminar',
      },
      {
        code: 'STR-409',
        title: 'Capital & Portfolio Resource Allocation',
        focus: 'Focusing executive bandwidth on compounding core bets',
        format: 'Boardroom Briefing',
      },
    ],
  },
  {
    id: 'innovation',
    index: '04',
    label: 'Innovation',
    courseCount: 14,
    headline: 'Value Innovation, New Categories & Commercial Scale',
    summary:
      'Disciplined innovation curricula moving teams beyond brainstorming into validated business model design, non-customer conversion, and launch execution.',
    featuredCourses: [
      {
        code: 'INV-101',
        title: 'Market-Driving Innovation Summit',
        focus: 'Reconstructing value curves when legacy demand plateaus',
        format: 'Annual Summit',
        linkedProgramId: 'prog-market-driving-summit',
      },
      {
        code: 'INV-203',
        title: 'Non-Customer Conversion & Category Creation',
        focus: 'Unlocking uncontested demand outside existing buyer pools',
        format: 'Executive Workshop',
      },
      {
        code: 'INV-307',
        title: 'Service Experience & Journey Redesign',
        focus: 'Eliminating high-friction touchpoints across onboarding and care',
        format: 'Applied Sprint',
      },
      {
        code: 'INV-415',
        title: 'Intrapreneurship & Rapid Venture Validation',
        focus: 'De-risking new revenue lines before full capital rollout',
        format: 'In-House Lab',
      },
    ],
  },
];

export interface PracticeTrack {
  id: string;
  index: string;
  title: string;
  courseCount: number;
  summary: string;
  image: string;
  imageAlt: string;
  keyTopics: string[];
  linkedProgramId: string;
  linkedProgramTitle: string;
}

export const PRACTICE_TRACKS: PracticeTrack[] = [
  {
    id: 'practice-marketing',
    index: '01',
    title: 'Marketing',
    courseCount: 24,
    summary:
      'Brand architecture, category differentiation, consumer insight translation, and defending price premiums across competitive markets.',
    image: '/src/assets/images/track_marketing_studio_1796107698501.jpg',
    imageAlt:
      'Minimalist dark obsidian glass prisms and brushed champagne gold growth bars',
    keyTopics: [
      'Brand Positioning & Portfolio Architecture',
      'Value-Driven Pricing & Margin Defense',
      'Consumer Segmentation Strategy',
    ],
    linkedProgramId: 'prog-brand-architecture',
    linkedProgramTitle: 'Brand Positioning & Portfolio Architecture',
  },
  {
    id: 'practice-innovation',
    index: '02',
    title: 'Innovation',
    courseCount: 14,
    summary:
      'Market-driving value curve reconstruction, non-customer conversion, and disciplined product-to-commercialization scale.',
    image: '/src/assets/images/track_innovation_studio_1796107698505.jpg',
    imageAlt:
      'Warm luminous filament inside a dark smoked glass sphere on basalt stone',
    keyTopics: [
      'Value Curve Reconstruction',
      'Non-Customer Conversion Playbooks',
      'Rapid Venture & Offer Validation',
    ],
    linkedProgramId: 'prog-market-driving-summit',
    linkedProgramTitle: 'Market-Driving Innovation Summit',
  },
  {
    id: 'practice-sales-management',
    index: '03',
    title: 'Sales Management',
    courseCount: 10,
    summary:
      'Territory cadence, trade channel economics, quota architecture, and high-accountability coaching for commercial directors.',
    image: '/src/assets/images/track_sales_management_studio_1796107698780.jpg',
    imageAlt:
      'Brushed brass ascending trajectory sculpture with dark obsidian blocks in a boardroom',
    keyTopics: [
      'Distribution & Channel Economics',
      'High-Accountability Sales Coaching',
      'Trade Margin & Promotion Governance',
    ],
    linkedProgramId: 'prog-b2b-account-growth',
    linkedProgramTitle: 'Strategic Key Account & B2B Sales Mastery',
  },
  {
    id: 'practice-sales',
    index: '04',
    title: 'Sales',
    courseCount: 18,
    summary:
      'Enterprise buying-committee mapping, consultative negotiation, and long-term account expansion beyond price discounting.',
    image: '/src/assets/images/track_sales_studio_1796107699298.jpg',
    imageAlt:
      'Two executives reviewing financial performance charts on a dark walnut table',
    keyTopics: [
      'Buying Committee Alignment',
      'Value-Based B2B Negotiation',
      'Multi-Year Account Expansion',
    ],
    linkedProgramId: 'prog-b2b-account-growth',
    linkedProgramTitle: 'Strategic Key Account & B2B Sales Mastery',
  },
  {
    id: 'practice-strategy',
    index: '05',
    title: 'Strategy',
    courseCount: 16,
    summary:
      'Executive reasoning frameworks, business model pivots, competitive counter-moves, and trust leadership in soft cycles.',
    image: '/src/assets/images/track_strategy_studio_1796107699392.jpg',
    imageAlt:
      'Brushed gold and matte black anodized chess king on a dark slate grid board',
    keyTopics: [
      'The Reasoning Stack',
      'The Business Model Pivot',
      'Capital & Portfolio Focus',
    ],
    linkedProgramId: 'prog-prosperity-forum',
    linkedProgramTitle: '2026 Mansmith Prosperity Forum',
  },
  {
    id: 'practice-entrepreneurship',
    index: '06',
    title: 'Entrepreneurship',
    courseCount: 12,
    summary:
      'Opportunity spotting, resilient business model engineering, and working-capital discipline for founders and MSME leaders.',
    image: '/src/assets/images/track_entrepreneurship_studio_1796107700940.jpg',
    imageAlt:
      'Architectural drafting desk with eyeglasses, matte black pen, and brass compass at dusk',
    keyTopics: [
      'Opportunity Spotting & Validation',
      'Resilient Business Model Design',
      '90-Day Commercial Execution',
    ],
    linkedProgramId: 'prog-inhouse-strategy',
    linkedProgramTitle: 'Executive Strategy & Pivot Lab (In-House)',
  },
];

export function formatPhp(amount: number): string {
  return `₱${amount.toLocaleString('en-PH')}`;
}
