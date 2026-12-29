import {
  IconBrandNextjs,
  IconBrandWordpress,
  IconChartBar,
  IconCode,
  IconFileText,
  IconLayoutGrid,
  IconLayoutKanban,
  IconLock,
  IconMessageChatbot,
  IconPlug,
  IconSearch,
  IconSparkles,
  IconStack2,
} from '@tabler/icons-react';

export interface NavItem {
  href: string;
  label: string;
  description?: string;
  icon?: typeof IconCode;
}

export type MenuItem = Required<NavItem>;

export interface NavGroup {
  label: string;
  items: MenuItem[];
  /** Highlighted card beside the links. */
  aside: { title: string; text: string; cta: NavItem; link: NavItem };
}

/** What I offer: the header "Services" menu, the footer column and the homepage services grid. */
export const SERVICES: MenuItem[] = [
  {
    href: '/work/nextjs',
    icon: IconBrandNextjs,
    label: 'Next.js & React apps',
    description: 'SaaS dashboards, client portals and marketing sites with server rendering and typed data layers.',
  },
  {
    href: '/work/wordpress',
    icon: IconBrandWordpress,
    label: 'Custom WordPress',
    description: 'Hand-coded themes and Gutenberg blocks your team can edit safely, with no page builders.',
  },
  {
    href: '/plugins',
    icon: IconPlug,
    label: 'WordPress plugins',
    description: 'SEO, lead capture, chatbots and admin tools, built and maintained as products.',
  },
  {
    href: '/work/ai',
    icon: IconSparkles,
    label: 'AI & automation',
    description: 'Chatbots grounded in your own content, AI provider integrations and n8n workflows.',
  },
];

export const WORK_LINKS: MenuItem[] = [
  { href: '/mywork', icon: IconLayoutGrid, label: 'All projects', description: 'The full portfolio, searchable.' },
  { href: '/case-studies', icon: IconFileText, label: 'Case studies', description: 'The problem, the build and the outcome.' },
  { href: '/work', icon: IconStack2, label: 'By tech stack', description: 'Projects grouped by technology.' },
  { href: '/results', icon: IconChartBar, label: 'Results', description: 'Headline figures across client work.' },
];

/** Hashes are the card ids on /plugins (`pluginAnchor` in lib/plugins.ts). */
export const PLUGIN_LINKS: MenuItem[] = [
  { href: '/plugins/buildforuser-seo', icon: IconSearch, label: 'BuildForUser SEO', description: 'Search previews, sitemaps and redirects.' },
  { href: '/plugins#buildforuser-leads', icon: IconLayoutKanban, label: 'BuildForUser Leads', description: 'A lead pipeline inside WordPress.' },
  { href: '/plugins#buildforuser-chatbot', icon: IconMessageChatbot, label: 'BuildForUser Chatbot', description: 'AI chat that answers from your content.' },
  { href: '/plugins#buildforuser-schema-ld', icon: IconCode, label: 'BuildForUser Schema LD', description: 'A visual JSON-LD schema builder.' },
  { href: '/plugins#login-customizer', icon: IconLock, label: 'Login Customizer', description: 'Branded login screen and secret login URL.' },
];

export const HEADER_NAV: (NavGroup | NavItem)[] = [
  {
    label: 'Services',
    items: SERVICES,
    aside: {
      title: 'Not sure what you need?',
      text: 'Tell me what you want to build or fix. I look at your current site first, then suggest a plan.',
      cta: { href: '/contact', label: 'Tell me about it' },
      link: { href: '/pricing', label: 'See pricing' },
    },
  },
  {
    label: 'Plugins',
    items: PLUGIN_LINKS,
    aside: {
      title: 'BuildForUser SEO is free',
      text: 'Now on WordPress.org, with search previews, sitemaps, redirects and llms.txt.',
      cta: { href: '/plugins/buildforuser-seo', label: 'View features' },
      link: { href: '/plugins', label: 'All plugins' },
    },
  },
  {
    label: 'Work',
    items: WORK_LINKS,
    aside: {
      title: 'Have something similar in mind?',
      text: 'Pick the type of build and features you need, and get a rough budget and timeline.',
      cta: { href: '/pricing#project-estimator', label: 'Estimate your project' },
      link: { href: '/contact', label: 'Contact me' },
    },
  },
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
