export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const supportAreaLinks: NavItem[] = [
  {
    label: "Couples & Parenting",
    href: "/support/couples-parenting",
    description: "Relationship communication, marital preparation and positive parenting.",
  },
  {
    label: "Child Development & Parent Support",
    href: "/support/child-development",
    description: "Parent psychoeducation for developmental, behavioural or emotional concerns.",
  },
  {
    label: "Caregivers & Family Support",
    href: "/support/caregivers-family",
    description: "Dementia caregiver education, emotional support and coping guidance.",
  },
  {
    label: "Professional Stress & Burnout",
    href: "/support/workplace-wellbeing",
    description: "Workplace stress management, boundaries and work-life integration.",
  },
  {
    label: "Individual Wellness",
    href: "/support/individual-wellness",
    description: "Emotional resilience, coping skills and healthy everyday routines.",
  },
];

export const primaryNavigation = {
  beforeDropdown: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],
  supportDropdown: {
    label: "Support Areas",
    overviewHref: "/support",
    overviewLabel: "View all support areas",
    items: supportAreaLinks,
  },
  afterDropdown: [
    { label: "Resources", href: "/resources" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  primaryCta: {
    label: "Make an Enquiry",
    href: "/contact",
  },
  emergencyLink: {
    label: "Need urgent help?",
    footerLabel: "Emergency Support",
    href: "/emergency-support",
  },
} as const;

export const footerNavigation = {
  explore: [
    { label: "Home", href: "/" },
    { label: "About Dr Sumona", href: "/about" },
    { label: "How Online Support Works", href: "/how-online-support-works" },
    { label: "Resources", href: "/resources" },
    { label: "Contact & Enquiries", href: "/contact" },
  ] satisfies NavItem[],
  support: [
    { label: "All Support Areas", href: "/support" },
    ...supportAreaLinks.map(({ label, href }) => ({ label, href })),
  ] satisfies NavItem[],
  legal: [
    { label: "Privacy Notice (Draft)", href: "/privacy" },
    { label: "Website Terms (Draft)", href: "/terms" },
    { label: "Disclaimer (Draft)", href: "/disclaimer" },
    { label: "Emergency Support", href: "/emergency-support" },
  ] satisfies NavItem[],
} as const;
