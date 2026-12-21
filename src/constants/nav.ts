import { ROUTES } from './routes';

export const NAV_LINKS = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Products', path: ROUTES.PRODUCTS },
  { label: 'Our Process', path: ROUTES.PROCESS },
  { label: 'Quality', path: ROUTES.QUALITY },
  { label: 'About', path: ROUTES.ABOUT },
  { label: 'Contact', path: ROUTES.CONTACT },
];

export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'Home', path: ROUTES.HOME },
    { label: 'Products', path: ROUTES.PRODUCTS },
    { label: 'Our Process', path: ROUTES.PROCESS },
    { label: 'Quality & Certifications', path: ROUTES.QUALITY },
    { label: 'About Us', path: ROUTES.ABOUT },
    { label: 'FAQ', path: ROUTES.FAQ },
    { label: 'Contact Us', path: ROUTES.CONTACT },
  ],
  legal: [
    { label: 'Privacy Policy', path: ROUTES.PRIVACY },
    { label: 'Terms & Conditions', path: ROUTES.TERMS },
  ],
} as const;
