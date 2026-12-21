import type { Certification, TeamMember, JobOpening } from '@/types';

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'c1',
    title: 'BIS IS:14543',
    issuer: 'Bureau of Indian Standards',
    code: 'CM/L-84001928',
    validUntil: '2028-03-31',
    description: 'Packaged Drinking Water quality & safety compliance.',
    image: '/images/products/bottle-1l.svg',
  },
  {
    id: 'c2',
    title: 'ISO 22000:2018',
    issuer: 'International Organization for Standardization',
    code: 'FSMS-99210',
    validUntil: '2027-12-31',
    description: 'Food Safety Management System certification.',
    image: '/images/products/bottle-500ml.svg',
  },
  {
    id: 'c3',
    title: 'FSSAI Central License',
    issuer: 'Food Safety & Standards Authority',
    code: '10021043000912',
    validUntil: '2028-06-30',
    description: 'Approved hygienic manufacturing & bottling.',
    image: '/images/products/bottle-20l.svg',
  },
];

export const TEAM: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Aarav Kulkarni',
    role: 'Founder & CEO',
    bio: 'Hydrologist & clean-water advocate with 15 years in sustainable beverage engineering.',
    image: '/images/hero/sip-wave-bottle.webp',
  },
  {
    id: 'tm2',
    name: 'Dr. Meera Iyer',
    role: 'Head of Quality & Lab',
    bio: 'PhD in Environmental Microbiology leading our 140-point daily testing protocol.',
    image: '/images/hero/sip-wave-bottle.webp',
  },
  {
    id: 'tm3',
    name: 'Siddharth Verma',
    role: 'VP Supply Chain',
    bio: 'Architect of our UV-shielded fleet and 20L circular jar network.',
    image: '/images/hero/sip-wave-bottle.webp',
  },
];

export const JOBS: JobOpening[] = [
  {
    id: 'j1',
    title: 'Quality Assurance Microbiologist',
    department: 'Quality Lab',
    location: 'Bengaluru',
    type: 'Full-time',
    description: 'Lead daily microbiological & TDS/pH batch testing in our NABL-aligned lab.',
  },
  {
    id: 'j2',
    title: 'Regional Distribution Manager',
    department: 'Operations',
    location: 'Mumbai',
    type: 'Full-time',
    description: 'Expand our 20L jar and retail hub network across Mumbai & Pune.',
  },
  {
    id: 'j3',
    title: 'B2B Corporate Accounts Lead',
    department: 'Sales',
    location: 'Gurugram',
    type: 'Full-time',
    description: 'Partner with tech parks, hotels, and event agencies for bulk hydration.',
  },
];
