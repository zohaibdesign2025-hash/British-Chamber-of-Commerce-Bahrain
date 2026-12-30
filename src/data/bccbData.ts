export enum NavRoute {
  Home = 'home',
  Events = 'events',
  Members = 'members',
  Groups = 'groups',
  Contact = 'contact',
  More = 'more',
  About = 'about',
  WhoWeAre = 'who-we-are',
  Team = 'team',
  Mission = 'mission',
  Vision = 'vision',
  Role = 'role',
  FoundingPartners = 'founding-partners',
  Insights = 'insights',
  Membership = 'membership',
  Affiliates = 'affiliates',
  Benefits = 'benefits',
  Privacy = 'privacy',
  Profile = 'profile',
}

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  ctaRoute: NavRoute;
}

export interface BCCBEvent {
  id: string;
  title: string;
  venue: string;
  placeLabel: string;
  dateLabel: string;
  dateSubLabel: string;
  description: string;
  image: string;
  mapQuery: string;
}

export interface NewsItem {
  id: string;
  postedOn: string;
  title: string;
  author: string;
  excerpt: string;
  image: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  subName?: string;
  mark: string;
  color: string;
  url: string;
}

export interface NewMemberItem {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
}

export interface DrawerMenuItem {
  route: NavRoute;
  label: string;
  iconKey:
    | 'home'
    | 'building'
    | 'users'
    | 'grid'
    | 'calendar'
    | 'newspaper'
    | 'badge'
    | 'gift'
    | 'globe'
    | 'mail'
    | 'shield'
    | 'user';
  children?: { route: NavRoute; label: string }[];
}

export interface PhasePreviewData {
  route: NavRoute;
  title: string;
  summary: string;
  plannedSections: string[];
}

export const ORIGINAL_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: 'Connect. Collaborate. Grow.',
    title: "Welcome to Bahrain's Business Hub",
    subtitle: 'Connecting Bahrain & UK Businesses.',
    image: '/src/assets/images/hero_uk_bahrain_partnership_1798637419847.jpg',
    ctaRoute: NavRoute.About,
  },
  {
    id: 'slide-2',
    eyebrow: 'Connect. Collaborate. Grow.',
    title: "Welcome to Bahrain’s Premier Business Network",
    subtitle: 'Empowering business links between Bahrain and the UK.',
    image: '/src/assets/images/hero_manama_skyline_1798637419140.jpg',
    ctaRoute: NavRoute.Membership,
  },
  {
    id: 'slide-3',
    eyebrow: 'Connect. Collaborate. Grow.',
    title: 'British Chamber of Commerce Bahrain',
    subtitle: 'Events, briefings and trade delegations.',
    image: '/src/assets/images/event_networking_lunch_1798637419228.jpg',
    ctaRoute: NavRoute.Events,
  },
  {
    id: 'slide-4',
    eyebrow: 'Connect. Collaborate. Grow.',
    title: 'Join Our Growing Network',
    subtitle: 'Exclusive opportunities for members.',
    image: '/src/assets/images/event_trade_mission_1798637420281.jpg',
    ctaRoute: NavRoute.Membership,
  },
];

export const ORIGINAL_NEXT_EVENTS: BCCBEvent[] = [
  {
    id: 'evt-1',
    title: 'BCCB Networking Lunch – UK Trade Mission',
    venue: 'InterContinental Bahrain',
    placeLabel: 'MEETING PLACE',
    dateLabel: 'Thursday 13th November 2025',
    dateSubLabel: 'EVENT DATE',
    description:
      'Monthly BCCB networking lunch bringing together members, guests, and the visiting UK Trade Mission.',
    image: '/src/assets/images/event_networking_lunch_1798637419228.jpg',
    mapQuery: 'https://maps.google.com/?q=InterContinental+Bahrain+Manama',
  },
  {
    id: 'evt-2',
    title: 'BCCB Networking Lunch – UK Trade Mission',
    venue: 'InterContinental Bahrain',
    placeLabel: 'MEETING PLACE',
    dateLabel: 'Thursday 13th November 2025',
    dateSubLabel: 'EVENT DATE',
    description:
      'Monthly BCCB networking lunch bringing together members, guests, and the visiting UK Trade Mission.',
    image: '/src/assets/images/event_trade_mission_1798637420281.jpg',
    mapQuery: 'https://maps.google.com/?q=InterContinental+Bahrain+Manama',
  },
  {
    id: 'evt-3',
    title: 'BCCB Networking Lunch – UK Trade Mission',
    venue: 'InterContinental Bahrain',
    placeLabel: 'MEETING PLACE',
    dateLabel: 'Thursday 13th November 2025',
    dateSubLabel: 'EVENT DATE',
    description:
      'Monthly BCCB networking lunch bringing together members, guests, and the visiting UK Trade Mission.',
    image: '/src/assets/images/news_bccb_summit_1798637420393.jpg',
    mapQuery: 'https://maps.google.com/?q=InterContinental+Bahrain+Manama',
  },
  {
    id: 'evt-4',
    title: 'BCCB Networking Lunch – UK Trade Mission',
    venue: 'InterContinental Bahrain',
    placeLabel: 'MEETING PLACE',
    dateLabel: 'Thursday 13th November 2025',
    dateSubLabel: 'EVENT DATE',
    description:
      'Monthly BCCB networking lunch bringing together members, guests, and the visiting UK Trade Mission.',
    image: '/src/assets/images/hero_uk_bahrain_partnership_1798637419847.jpg',
    mapQuery: 'https://maps.google.com/?q=InterContinental+Bahrain+Manama',
  },
];

export const ORIGINAL_POPULAR_EVENTS: BCCBEvent[] = [
  {
    id: 'pop-1',
    title: 'The weeknd Tour',
    venue: 'NYC Arena, NY',
    placeLabel: 'MEETING PLACE',
    dateLabel: '04 December 2025',
    dateSubLabel: 'EVENT DATE',
    description: 'Featured event in Bahrain.',
    image: '/src/assets/images/event_networking_lunch_1798637419228.jpg',
    mapQuery: 'https://maps.google.com/?q=Manama+Bahrain',
  },
  {
    id: 'pop-2',
    title: 'The weeknd Tour',
    venue: 'NYC Arena, NY',
    placeLabel: 'MEETING PLACE',
    dateLabel: '04 December 2025',
    dateSubLabel: 'EVENT DATE',
    description: 'Featured event in Bahrain.',
    image: '/src/assets/images/event_trade_mission_1798637420281.jpg',
    mapQuery: 'https://maps.google.com/?q=Manama+Bahrain',
  },
  {
    id: 'pop-3',
    title: 'The weeknd Tour',
    venue: 'NYC Arena, NY',
    placeLabel: 'MEETING PLACE',
    dateLabel: '04 December 2025',
    dateSubLabel: 'EVENT DATE',
    description: 'Featured event in Bahrain.',
    image: '/src/assets/images/news_bccb_summit_1798637420393.jpg',
    mapQuery: 'https://maps.google.com/?q=Manama+Bahrain',
  },
];

export const ORIGINAL_LATEST_NEWS: NewsItem[] = [
  {
    id: 'news-1',
    postedOn: 'Posted on 20/09/2024',
    title: 'BCCB Newsletter – Sept 2024',
    author: 'Dena Wales',
    excerpt: 'Welcome to our monthly digital newsletter!',
    image: '/src/assets/images/news_bccb_summit_1798637420393.jpg',
  },
  {
    id: 'news-2',
    postedOn: 'Posted on 20/09/2024',
    title: 'BCCB Newsletter – Aug 2024',
    author: 'Dena Wales',
    excerpt: 'Welcome to our monthly digital newsletter!',
    image: '/src/assets/images/event_trade_mission_1798637420281.jpg',
  },
];

export const ORIGINAL_SPONSORS: SponsorItem[] = [
  {
    id: 'gulf-air',
    name: 'GULF AIR',
    subName: 'طيران الخليج',
    mark: 'GA',
    color: '#8B6F2E',
    url: 'https://www.gulfair.com',
  },
  {
    id: 'bfh',
    name: 'Bahrain Financial Harbour',
    mark: 'BFH',
    color: '#1E8A8A',
    url: 'https://www.bfharbour.com',
  },
  {
    id: 'gbi',
    name: 'GULF BRANDS',
    subName: 'INTERNATIONAL',
    mark: 'GBI',
    color: '#15803D',
    url: 'https://www.gulfbrandsinternational.com',
  },
  {
    id: 'obg',
    name: 'OXFORD BUSINESS GROUP',
    mark: 'OBG',
    color: '#EAB308',
    url: 'https://oxfordbusinessgroup.com',
  },
];

export const ORIGINAL_NEW_MEMBERS: NewMemberItem[] = [
  {
    id: 'mem-1',
    name: 'Mehdi Hanayen',
    role: 'General Manager',
    company: 'Sofitel Bahrain Zallaq Thalassa Sea & Spa',
    initials: 'MH',
    avatarBg: '#FCEEF1',
    avatarText: '#E01A3B',
  },
  {
    id: 'mem-2',
    name: 'Munira Fahoum',
    role: 'Managing Director',
    company: 'PRIME Instant Offices & Business Centre',
    initials: 'MF',
    avatarBg: '#EEF2FF',
    avatarText: '#1E3A8A',
  },
  {
    id: 'mem-3',
    name: 'Chandu Kiran (CK) Chaganti',
    role: 'Director of Sales & Marketing',
    company: 'Mohammed Jalal Contracting Co. W.L.L.',
    initials: 'CK',
    avatarBg: '#ECFDF5',
    avatarText: '#065F46',
  },
];

export const DRAWER_MENU_ITEMS: DrawerMenuItem[] = [
  {
    route: NavRoute.Home,
    label: 'Home',
    iconKey: 'home',
  },
  {
    route: NavRoute.About,
    label: 'About the BCCB',
    iconKey: 'building',
    children: [
      { route: NavRoute.WhoWeAre, label: 'Who We Are' },
      { route: NavRoute.Team, label: 'Meet the Team' },
      { route: NavRoute.Mission, label: 'What’s Our Mission' },
      { route: NavRoute.Vision, label: 'Our Vision' },
      { route: NavRoute.Role, label: 'Our Role' },
      { route: NavRoute.FoundingPartners, label: 'Our Founding Partners' },
    ],
  },
  {
    route: NavRoute.Members,
    label: 'BCCB Members',
    iconKey: 'grid',
  },
  {
    route: NavRoute.Events,
    label: 'Upcoming Events & Previous Events',
    iconKey: 'calendar',
  },
  {
    route: NavRoute.Insights,
    label: 'News, Insights & Thought Leadership',
    iconKey: 'newspaper',
  },
  {
    route: NavRoute.Membership,
    label: 'BCCB Membership',
    iconKey: 'badge',
  },
  {
    route: NavRoute.Contact,
    label: 'Contact BCCB',
    iconKey: 'mail',
  },
  {
    route: NavRoute.Affiliates,
    label: 'Affiliates & Other Networks',
    iconKey: 'globe',
  },
  {
    route: NavRoute.Benefits,
    label: 'Membership Benefits',
    iconKey: 'gift',
  },
  {
    route: NavRoute.Privacy,
    label: 'Privacy Policy',
    iconKey: 'shield',
  },
  {
    route: NavRoute.Profile,
    label: 'My Account / Profile',
    iconKey: 'user',
  },
];

export const PHASE_PREVIEWS: Record<Exclude<NavRoute, NavRoute.Home>, PhasePreviewData> = {
  [NavRoute.About]: {
    route: NavRoute.About,
    title: 'About the BCCB',
    summary: 'Learn more about the British Chamber of Commerce Bahrain.',
    plannedSections: [
      'Who We Are',
      'Meet the Team',
      'What’s Our Mission',
      'Our Vision',
      'Our Role',
      'Our Founding Partners',
    ],
  },
  [NavRoute.WhoWeAre]: {
    route: NavRoute.WhoWeAre,
    title: 'Who We Are',
    summary: 'Our history and community in the Kingdom of Bahrain.',
    plannedSections: ['Who We Are'],
  },
  [NavRoute.Team]: {
    route: NavRoute.Team,
    title: 'Meet the Team',
    summary: 'Executive Board, Committee Members, and Operations Team.',
    plannedSections: ['Meet the Team'],
  },
  [NavRoute.Mission]: {
    route: NavRoute.Mission,
    title: 'What’s Our Mission',
    summary: 'Our purpose supporting UK–Bahrain trade and investment.',
    plannedSections: ['Our Mission'],
  },
  [NavRoute.Vision]: {
    route: NavRoute.Vision,
    title: 'Our Vision',
    summary: 'Our ambition for Bahrain as a leading regional business hub.',
    plannedSections: ['Our Vision'],
  },
  [NavRoute.Role]: {
    route: NavRoute.Role,
    title: 'Our Role',
    summary: 'How we advocate, connect, and support our members.',
    plannedSections: ['Our Role'],
  },
  [NavRoute.FoundingPartners]: {
    route: NavRoute.FoundingPartners,
    title: 'Our Founding Partners',
    summary: 'Partner organisations supporting the chamber.',
    plannedSections: ['Our Founding Partners'],
  },
  [NavRoute.Affiliates]: {
    route: NavRoute.Affiliates,
    title: 'Affiliates & Other Networks',
    summary: 'Government bodies, trade agencies, and partner chambers across the region.',
    plannedSections: [
      'British Embassy Manama',
      'Bahrain EDB, MOIC, BCCI, IISS & Tamkeen',
      'British Chambers across the Middle East',
    ],
  },
  [NavRoute.Membership]: {
    route: NavRoute.Membership,
    title: 'BCCB Membership',
    summary: 'Explore Individual, Enterprise, and Corporate membership packages.',
    plannedSections: [
      'Individual Membership',
      'Enterprise Membership',
      'Corporate Membership',
    ],
  },
  [NavRoute.Members]: {
    route: NavRoute.Members,
    title: 'Directory',
    summary: 'Browse BCCB member organisations and visit their websites.',
    plannedSections: ['Member Organisations'],
  },
  [NavRoute.Events]: {
    route: NavRoute.Events,
    title: 'Events',
    summary: 'Upcoming networking lunches, briefings, and previous events gallery.',
    plannedSections: ['Upcoming Events', 'Previous Events Gallery'],
  },
  [NavRoute.Insights]: {
    route: NavRoute.Insights,
    title: 'News & Insights',
    summary: 'Member newsletters and thought leadership submissions.',
    plannedSections: ['Newsletter Archive', 'Thought Leadership'],
  },
  [NavRoute.Contact]: {
    route: NavRoute.Contact,
    title: 'Contact Us',
    summary: 'Get in touch with the BCCB Executive Office and Board.',
    plannedSections: ['Enquiry Form', 'Contact Information', 'Stay Connected'],
  },
  [NavRoute.Privacy]: {
    route: NavRoute.Privacy,
    title: 'Privacy Policy',
    summary: 'How we protect and handle your personal information.',
    plannedSections: ['Privacy Policy'],
  },
  [NavRoute.Groups]: {
    route: NavRoute.Groups,
    title: 'Groups',
    summary: 'Special Interest Groups connecting members across key sectors.',
    plannedSections: ['Sector Forums & Special Interest Groups'],
  },
  [NavRoute.Benefits]: {
    route: NavRoute.Benefits,
    title: 'Membership Benefits',
    summary: 'Exclusive discounts and offers available to BCCB members.',
    plannedSections: [
      'Europcar',
      'Bahrain Public Transport Company',
      'Bateel',
      'Beckett McInroy',
    ],
  },
  [NavRoute.Profile]: {
    route: NavRoute.Profile,
    title: 'Profile',
    summary: 'Manage your BCCB account preferences and membership details.',
    plannedSections: [
      'Edit Profile',
      'Manage Address',
      'Settings',
      'Membership Status',
      'Notifications',
    ],
  },
  [NavRoute.More]: {
    route: NavRoute.More,
    title: 'More',
    summary: 'Explore British Chamber of Commerce Bahrain sections and services.',
    plannedSections: ['All Sections'],
  },
};
