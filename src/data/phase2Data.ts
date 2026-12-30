export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: 'Leadership' | 'Executive Committee' | 'Operations';
  initials: string;
  avatarBg: string;
  avatarText: string;
  note?: string;
}

export interface SupportingPartner {
  id: string;
  name: string;
  url: string;
  pendingConfirm?: boolean;
  note?: string;
}

export interface AffiliateItem {
  id: string;
  title: string;
  subtitle: string;
  url?: string;
  note?: string;
}

export interface RegionalChamber {
  id: string;
  region: string;
  name: string;
}

export const WHO_WE_ARE_PARAGRAPHS: string[] = [
  'Founded in 1995 as the Bahrain British Business Forum (BBBF) we are the oldest established business group operating in the Middle East.',
  'Over the last 30 years we have become the central hub for British and Bahraini businesses, executives, professionals and trade delegations.',
  'In 2023 BBBF became BCCB with the aim of capturing global network access for our members through the Global British Chambers Network and to drive Bahrain as a central regional business hub supporting market entry and diversification to other GCC markets.',
];

export const OUR_MISSION_ITEMS: string[] = [
  'Supporting UK and Bahraini businesses for growth, connectivity & leadership through trade, market intelligence and facilitation.',
  'Strengthening the long-standing economic relationship between the United Kingdom and Bahrain through support for businesses by way of collaboration, sector knowledge, and professional networking.',
  'Creating an environment where business owners and organisations can build meaningful partnerships and resilience, share expertise and contribute to continuing economic growth.',
  'Flying the flag for “Business Friendly Bahrain”.',
];

export const OUR_VISION_ITEMS: string[] = [
  'To be the most respected British Business Chamber in the Middle East, working actively with our Chamber partners in Qatar, UAE, Oman and Kuwait.',
  'A modern, dynamic and collaborative organisation shaping the future of Bahrain-UK trade and investment while remaining rooted in community, access and excellence.',
  'We have the advantage of Bahrain as a central gateway to the GCC, backed by 10 free trade agreements and 100% foreign ownership in many activity categories alongside a strong regulatory and legal framework for business.',
];

export const OUR_ROLE_ITEMS: string[] = [
  'We understand the importance of BCCB operating at an intersection of geopolitics, trade and investment.',
  'We work closely with our partners at the British Embassy, local government stakeholders and business leaders.',
  'We offer a trusted network helping businesses to access sector decision makers, build partnerships and explore opportunities both in Bahrain, the UK and across the region.',
  'Connecting local and international businesses while supporting Bahrain’s long-term vision for growth of bilateral trade is key.',
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'khalid',
    name: 'Khalid',
    role: 'Chairman',
    group: 'Leadership',
    initials: 'KH',
    avatarBg: '#FCEEF1',
    avatarText: '#E01A3B',
  },
  {
    id: 'paula',
    name: 'Paula',
    role: 'Vice Chair',
    group: 'Leadership',
    initials: 'PA',
    avatarBg: '#FCEEF1',
    avatarText: '#E01A3B',
  },
  {
    id: 'nasser',
    name: 'Nasser',
    role: 'Hon Secretary',
    group: 'Leadership',
    initials: 'NA',
    avatarBg: '#EEF2FF',
    avatarText: '#0A2540',
  },
  {
    id: 'philip',
    name: 'Philip',
    role: 'Treasurer',
    group: 'Leadership',
    initials: 'PH',
    avatarBg: '#EEF2FF',
    avatarText: '#0A2540',
  },
  {
    id: 'ava',
    name: 'Ava',
    role: 'Executive',
    group: 'Executive Committee',
    initials: 'AV',
    avatarBg: '#F1F5F9',
    avatarText: '#334155',
  },
  {
    id: 'mark',
    name: 'Mark',
    role: 'Executive',
    group: 'Executive Committee',
    initials: 'MK',
    avatarBg: '#F1F5F9',
    avatarText: '#334155',
  },
  {
    id: 'omar',
    name: 'Omar',
    role: 'Executive',
    group: 'Executive Committee',
    initials: 'OM',
    avatarBg: '#F1F5F9',
    avatarText: '#334155',
  },
  {
    id: 'john',
    name: 'John',
    role: 'Executive',
    group: 'Executive Committee',
    initials: 'JN',
    avatarBg: '#F1F5F9',
    avatarText: '#334155',
  },
  {
    id: 'mazen',
    name: 'Mazen',
    role: 'Executive',
    group: 'Executive Committee',
    initials: 'MZ',
    avatarBg: '#F1F5F9',
    avatarText: '#334155',
  },
  {
    id: 'yara',
    name: 'Yara',
    role: 'DBT Representative',
    group: 'Executive Committee',
    initials: 'YR',
    avatarBg: '#ECFDF5',
    avatarText: '#065F46',
  },
  {
    id: 'amanda',
    name: 'Amanda',
    role: 'Executive Manager & Operations',
    group: 'Operations',
    initials: 'AM',
    avatarBg: '#FEF3C7',
    avatarText: '#92400E',
  },
  {
    id: 'marie',
    name: 'Marie',
    role: 'Events Officer',
    group: 'Operations',
    initials: 'MR',
    avatarBg: '#FEF3C7',
    avatarText: '#92400E',
  },
  {
    id: 'michaela',
    name: 'Michaela',
    role: 'Membership Officer',
    group: 'Operations',
    initials: 'MC',
    avatarBg: '#FEF3C7',
    avatarText: '#92400E',
  },
  {
    id: 'emilia',
    name: 'Emilia',
    role: 'Business Development Officer',
    group: 'Operations',
    initials: 'EM',
    avatarBg: '#F1F5F9',
    avatarText: '#475569',
  },
];

export const SUPPORTING_PARTNERS: SupportingPartner[] = [
  {
    id: 'crs',
    name: 'Charles Russell Speechlys',
    url: 'https://www.charlesrussellspeechlys.com',
  },
  {
    id: 'al-zayani',
    name: 'Al Zayani Investments',
    url: 'https://www.alzayani.com',
  },
  {
    id: 'al-arayedh',
    name: 'Al Arayedh Holding',
    url: 'https://www.alarayedhgroup.com',
  },
  {
    id: 'bjc',
    name: 'Bahrain Jewellery Center',
    url: 'https://www.bjc.com.bh',
  },
  {
    id: 'bbk',
    name: 'BBK',
    url: 'https://www.bbkonline.com',
    pendingConfirm: true,
    note: 'To be confirmed',
  },
  {
    id: 'al-hilal',
    name: 'Al Hilal Enterprises',
    url: 'https://www.alhilalgroup.com',
    pendingConfirm: true,
    note: 'To be confirmed',
  },
  {
    id: 'cebarco',
    name: 'Cebarco',
    url: 'https://www.cebarco.com',
  },
  {
    id: 'aecom',
    name: 'AECOM',
    url: 'https://www.aecom.com',
    pendingConfirm: true,
    note: 'To be confirmed',
  },
  {
    id: 'nass',
    name: 'Nass',
    url: 'https://www.nassgroup.com',
  },
  {
    id: 'howden',
    name: 'Howden',
    url: 'https://www.howdengroup.com',
  },
  {
    id: 'kpmg-deloitte',
    name: 'KPMG or Deloitte',
    url: 'https://kpmg.com/bh',
    pendingConfirm: true,
    note: 'Confirm which partner',
  },
  {
    id: 'bapco',
    name: 'Bapco',
    url: 'https://www.bapcoenergies.com',
    pendingConfirm: true,
    note: 'To be confirmed',
  },
  {
    id: 'gulf-air',
    name: 'Gulf Air',
    url: 'https://www.gulfair.com',
    pendingConfirm: true,
    note: 'To be confirmed',
  },
];

export const AFFILIATES_LIST: AffiliateItem[] = [
  {
    id: 'embassy',
    title: 'British Embassy Manama',
    subtitle: 'GOV.UK',
    url: 'https://www.gov.uk/world/organisations/british-embassy-manama',
  },
  {
    id: 'edb',
    title: 'Invest in Bahrain: Your Gateway to the Gulf',
    subtitle: 'BAHRAIN EDB',
    url: 'https://www.bahrainedb.com',
  },
  {
    id: 'dbt',
    title: 'DBT / DBIST',
    subtitle: 'DEPARTMENT FOR BUSINESS & TRADE',
  },
  {
    id: 'moic',
    title: 'Ministry of Industry and Commerce',
    subtitle: 'KINGDOM OF BAHRAIN',
    url: 'https://www.moic.gov.bh',
  },
  {
    id: 'bcci',
    title: 'Bahrain Chamber of Commerce and Industry',
    subtitle: 'KINGDOM OF BAHRAIN',
    url: 'https://www.bahrainchamber.bh',
  },
  {
    id: 'iiss',
    title: 'IISS – Middle East',
    subtitle: 'INTERNATIONAL INSTITUTE FOR STRATEGIC STUDIES',
    url: 'https://www.iiss.org/en/middle-east',
  },
  {
    id: 'tamkeen',
    title: 'Tamkeen',
    subtitle: 'LABOUR FUND BAHRAIN',
    url: 'https://www.tamkeen.bh',
  },
  {
    id: 'bcc-global',
    title: 'British Chambers of Commerce',
    subtitle: 'GLOBAL NETWORK',
    url: 'https://www.britishchambers.org.uk',
  },
];

export const OTHER_ME_CHAMBERS: RegionalChamber[] = [
  { id: 'saudi', region: 'Saudi Arabia', name: 'Saudi British Business Council' },
  { id: 'qatar', region: 'Qatar', name: 'British Chamber of Commerce Qatar' },
  { id: 'abu-dhabi', region: 'Abu Dhabi', name: 'British Business Group Abu Dhabi' },
  { id: 'dubai', region: 'Dubai', name: 'British Chamber of Commerce Dubai' },
  { id: 'oman', region: 'Oman', name: 'British Business Forum Oman' },
  { id: 'kuwait', region: 'Kuwait', name: 'British Business Forum Kuwait' },
];

export interface MemberLogoItem {
  id: string;
  name: string;
  url: string;
  brandKey:
    | 'pwc'
    | 'savills'
    | 'alzayani'
    | 'crs'
    | 'howden'
    | 'europcar'
    | 'keypoint'
    | 'alarayedh'
    | 'mace'
    | 'kanoo';
}

export const BCCB_MEMBER_LOGOS: MemberLogoItem[] = [
  {
    id: 'pwc',
    name: 'PwC',
    url: 'https://www.pwc.com/m1/en/countries/bahrain.html',
    brandKey: 'pwc',
  },
  {
    id: 'savills',
    name: 'Savills',
    url: 'https://www.savills.com.bh',
    brandKey: 'savills',
  },
  {
    id: 'alzayani',
    name: 'Al Zayani Investments',
    url: 'https://www.alzayani.com',
    brandKey: 'alzayani',
  },
  {
    id: 'crs',
    name: 'Charles Russell Speechlys',
    url: 'https://www.charlesrussellspeechlys.com',
    brandKey: 'crs',
  },
  {
    id: 'howden',
    name: 'Howden',
    url: 'https://www.howdengroup.com',
    brandKey: 'howden',
  },
  {
    id: 'europcar',
    name: 'Europcar',
    url: 'https://www.europcar.com.bh',
    brandKey: 'europcar',
  },
  {
    id: 'keypoint',
    name: 'Keypoint',
    url: 'https://www.keypoint.com',
    brandKey: 'keypoint',
  },
  {
    id: 'alarayedh',
    name: 'Al Arayedh Group Holding',
    url: 'https://www.alarayedhgroup.com',
    brandKey: 'alarayedh',
  },
  {
    id: 'mace',
    name: 'Mace',
    url: 'https://www.macegroup.com',
    brandKey: 'mace',
  },
  {
    id: 'kanoo',
    name: 'Kanoo Performance',
    url: 'https://www.kanoo.com',
    brandKey: 'kanoo',
  },
];

export const UPCOMING_EVENTS_INTRO: string[] = [
  'BCCB hosts a diverse sector driven programme of events designed to connect members and their guests to the UK-Bahrain business community. These events bring together industry leaders, entrepreneurs and professionals to share insight, build relationships and explore opportunities in the UK, Bahrain and beyond. Our upcoming events include networking opportunities, fireside chats, industry discussions and collaborative partner events.',
  'Each event is geared towards facilitating member opportunities to engage with other members of the Bahrain-UK business community and to stay on top of business and industry developments across Bahrain and the UK.',
];

export interface UpcomingEventOutline {
  id: string;
  monthYear: string;
  dayShort: string;
  title: string;
  dateTime: string;
  venue: string;
  description: string;
  image: string;
  mapUrl: string;
  featured?: boolean;
}

export const UPCOMING_EVENTS_LIST: UpcomingEventOutline[] = [
  {
    id: 'christmas-lunch-2026',
    monthYear: 'December 2026',
    dayShort: 'Thu 3',
    title: 'BCCB Annual Christmas Lunch',
    dateTime: 'December 3 @ 12:00 pm',
    venue: 'InterContinental Bahrain, Al Riffa Ballroom',
    description:
      'Join members and guests for our flagship festive networking lunch in Manama, bringing together the UK-Bahrain business community.',
    image: '/src/assets/images/event_networking_lunch_1798637419228.jpg',
    mapUrl: 'https://maps.google.com/?q=InterContinental+Bahrain+Al+Riffa+Ballroom+Manama',
    featured: true,
  },
  {
    id: 'uk-trade-mission-2026',
    monthYear: 'October 2026',
    dayShort: 'Tue 13',
    title: 'BCCB Networking & Trade Briefing',
    dateTime: 'Date & time to be announced',
    venue: 'Manama, Bahrain',
    description:
      'Sector-driven fireside chat and industry discussion connecting Bahraini and UK business leaders.',
    image: '/src/assets/images/event_trade_mission_1798637420281.jpg',
    mapUrl: 'https://maps.google.com/?q=Manama+Bahrain',
  },
  {
    id: 'business-summit-2026',
    monthYear: 'November 2026',
    dayShort: 'Wed 18',
    title: 'UK–Bahrain Collaborative Partner Event',
    dateTime: 'Date & time to be announced',
    venue: 'Manama, Bahrain',
    description:
      'Collaborative partner session exploring bilateral trade, market entry, and investment opportunities across the GCC.',
    image: '/src/assets/images/news_bccb_summit_1798637420393.jpg',
    mapUrl: 'https://maps.google.com/?q=Bahrain+Financial+Harbour+Manama',
  },
];

export const PREVIOUS_EVENTS_GALLERY = [
  {
    id: 'gal-1',
    title: 'BCCB Networking Lunch',
    image: '/src/assets/images/event_networking_lunch_1798637419228.jpg',
  },
  {
    id: 'gal-2',
    title: 'UK Trade Mission',
    image: '/src/assets/images/event_trade_mission_1798637420281.jpg',
  },
  {
    id: 'gal-3',
    title: 'Bahrain–UK Summit',
    image: '/src/assets/images/news_bccb_summit_1798637420393.jpg',
  },
  {
    id: 'gal-4',
    title: 'Manama Business Hub',
    image: '/src/assets/images/hero_manama_skyline_1798637419140.jpg',
  },
  {
    id: 'gal-5',
    title: 'UK–Bahrain Partnership',
    image: '/src/assets/images/hero_uk_bahrain_partnership_1798637419847.jpg',
  },
  {
    id: 'gal-6',
    title: 'Members Evening Reception',
    image: '/src/assets/images/event_networking_lunch_1798637419228.jpg',
  },
  {
    id: 'gal-7',
    title: 'Delegation Briefing',
    image: '/src/assets/images/event_trade_mission_1798637420281.jpg',
  },
  {
    id: 'gal-8',
    title: 'Annual Forum Keynote',
    image: '/src/assets/images/news_bccb_summit_1798637420393.jpg',
  },
  {
    id: 'gal-9',
    title: 'Bahrain Skyline Reception',
    image: '/src/assets/images/hero_manama_skyline_1798637419140.jpg',
  },
];

export type MembershipTierKey = 'individual' | 'enterprise' | 'corporate';

export const MEMBERSHIP_INTRO =
  'Our membership packages are designed to support all businesses at different stages of operational growth while providing access to valuable connections, opportunities and visibility within the Bahrain-UK business community.';

export const MEMBERSHIP_JOINING_FEES = {
  note: 'A one off fee for the entirety of the membership period',
  items: [
    { tier: 'Individual', fee: 'BHD 45 + VAT' },
    { tier: 'Enterprise', fee: 'BHD 75 + VAT' },
    { tier: 'Corporate', fee: 'BHD 115 + VAT' },
  ],
};

export interface MembershipSummaryTier {
  key: MembershipTierKey;
  name: string;
  maxMembers: string;
  fte: string;
  summary: string;
  annualFee: string;
  joiningFee: string;
  hasDetailSlide: boolean;
}

export const MEMBERSHIP_TIERS: MembershipSummaryTier[] = [
  {
    key: 'individual',
    name: 'Individual',
    maxMembers: '1 Member only',
    fte: 'FTE between 1-10',
    summary:
      'For individuals, consultants, or smaller companies seeking valuable access and affiliation. For businesses with FTE between 1-10.',
    annualFee: 'BHD 125 + VAT',
    joiningFee: 'BHD 45 + VAT',
    hasDetailSlide: true,
  },
  {
    key: 'enterprise',
    name: 'Enterprise',
    maxMembers: 'Max Members: 3',
    fte: 'FTE between 11-250',
    summary:
      'Ideal for growing teams SMEs entrepreneurs, and mid-size businesses looking to expand their network and visibility. For businesses with FTE between 11-250.',
    annualFee: 'BHD 340 + VAT',
    joiningFee: 'BHD 75 + VAT',
    hasDetailSlide: true,
  },
  {
    key: 'corporate',
    name: 'Corporate',
    maxMembers: 'Max Members: 5',
    fte: 'FTE 250+',
    summary:
      'Designed for organisations seeking leadership presence, Embassy visibility, and strategic engagement. For businesses with FTE 250+.',
    annualFee: 'BHD 525 + VAT',
    joiningFee: 'BHD 115 + VAT',
    hasDetailSlide: true,
  },
];

export interface MembershipTierDetail {
  key: MembershipTierKey;
  title: string;
  subtitle?: string;
  idealFor: string;
  fte: string;
  accessLine: string;
  plusHeader?: string;
  benefits: string[];
  annualFee: string;
  joiningFee: string;
  note?: string;
}

export const MEMBERSHIP_TIER_DETAILS: Record<
  MembershipTierKey,
  MembershipTierDetail
> = {
  individual: {
    key: 'individual',
    title: 'Individual Membership',
    idealFor:
      'Ideal for individuals, consultants, or smaller companies seeking valuable access and affiliation.',
    fte: 'For businesses with FTE between 1-10.',
    accessLine: 'Access for 1 member only.',
    benefits: [
      'Discounted access to exclusive BCCB networking events',
      'Personal and Company Listing in the BCCB Membership Digital Directory',
      'Access to member news & updates including provision of your organization’s news, promotions',
      'Opportunity to access and offer ‘Member Only’ exclusive discounts',
      'Use of ‘Member of BCCB’ logo on your website, marketing & promotional materials',
    ],
    annualFee: 'BHD 125 + VAT',
    joiningFee: 'BHD 45 + VAT',
  },
  enterprise: {
    key: 'enterprise',
    title: 'Enterprise Membership',
    subtitle: 'Max Members: 2/3',
    idealFor:
      'Ideal for growing teams, entrepreneurs, and mid-size businesses looking to expand their network and visibility.',
    fte: 'For businesses with FTE between 11-250.',
    accessLine: 'Access for up to 2/3 members.',
    plusHeader: 'All Associate benefits, plus:',
    benefits: [
      'Collaboration opportunities on BCCB digital and events platform',
      'Access to member news & updates including provision of your organization’s news, promotions',
      'Guest article and thought leadership opportunities',
      'Priority invites for working groups and specialist sessions',
      'Opportunity to contribute content to BCCB online Business resources',
    ],
    annualFee: 'BHD 340 + VAT',
    joiningFee: 'BHD 75 + VAT',
    note: 'Client check: this slide states “Max Members: 2/3” (comparison table states “Max Members: 3”) and “All Associate benefits” (confirm whether this should read “All Individual benefits”).',
  },
  corporate: {
    key: 'corporate',
    title: 'Corporate Membership',
    subtitle: 'Max Members: 5',
    idealFor:
      'Designed for organisations seeking leadership presence, British Embassy visibility, and strategic engagement.',
    fte: 'Ideal for businesses with FTE 250+',
    accessLine: 'Max Members: 5',
    plusHeader: 'All Enterprise benefits, plus:',
    benefits: [
      'Eligibility to join BCCB working groups & committees',
      'Opportunities to host or speak at BCCB digital & live events',
      'Priority access to BCCB Sponsorship opportunities',
      'Dedicated BCCB relationship manager',
      'Optional staff swaps / +1 access to events (guest fees apply)',
    ],
    annualFee: 'BHD 525 + VAT',
    joiningFee: 'BHD 115 + VAT',
  },
};


