export interface NavItem {
  href: string;
  label: string;
  description?: string;
}

/** What I offer: the header "Services" menu, the footer column and the homepage services grid. */
export const SERVICES: Required<NavItem>[] = [
  {
    href: '/work/nextjs',
    label: 'Next.js & React apps',
    description: 'SaaS dashboards, client portals and marketing sites with server rendering and typed data layers.',
  },
  {
    href: '/work/wordpress',
    label: 'Custom WordPress',
    description: 'Hand-coded themes and Gutenberg blocks your team can edit safely, with no page builders.',
  },
  {
    href: '/plugins',
    label: 'WordPress plugins',
    description: 'SEO, lead capture, chatbots and admin tools, built and maintained as products.',
  },
  {
    href: '/work/ai',
    label: 'AI & automation',
    description: 'Chatbots grounded in your own content, AI provider integrations and n8n workflows.',
  },
];

export const WORK_LINKS: Required<NavItem>[] = [
  { href: '/mywork', label: 'All projects', description: 'The full portfolio, searchable.' },
  { href: '/case-studies', label: 'Case studies', description: 'The problem, the build and the outcome.' },
  { href: '/work', label: 'By tech stack', description: 'Projects grouped by technology.' },
  { href: '/results', label: 'Results', description: 'Headline figures across client work.' },
];

export const HEADER_NAV: ({ label: string; items: Required<NavItem>[] } | NavItem)[] = [
  { label: 'Services', items: SERVICES },
  { label: 'Work', items: WORK_LINKS },
  { href: '/plugins', label: 'Plugins' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
];

export const FOOTER_NAV: { title: string; links: NavItem[] }[] = [
  {
    title: 'Services',
    links: [
      ...SERVICES,
      { href: '/hire-uk-react-developer', label: 'Hire a Next.js developer' },
      { href: '/hire-uk-wordpress-developer', label: 'Hire a WordPress developer' },
    ],
  },
  { title: 'Work', links: [...WORK_LINKS, { href: '/plugins/buildforuser-seo', label: 'BuildForUser SEO' }] },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
      { href: '/arcade', label: 'Arcade 🎮' },
      { href: '/privacy', label: 'Privacy' },
    ],
  },
];
