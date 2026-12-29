import {
  IconBrandNextjs,
  IconBrandWordpress,
  IconChartBar,
  IconCode,
  IconFileText,
  IconCloudUpload,
  IconForms,
  IconLayoutGrid,
  IconLayoutGridAdd,
  IconLayoutKanban,
  IconLock,
  IconMessageChatbot,
  IconPlug,
  IconRefresh,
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
    href: '/hire-uk-react-developer',
    icon: IconBrandNextjs,
    label: 'React & Next.js development',
    description: 'SaaS dashboards, client portals and marketing sites with server rendering and typed data layers.',
  },
  {
    href: '/hire-uk-wordpress-developer',
    icon: IconBrandWordpress,
    label: 'WordPress development',
    description: 'Hand-coded themes and Gutenberg blocks your team can edit safely.',
  },
  {
    href: '/plugins',
    icon: IconPlug,
    label: 'WordPress plugins',
    description: 'SEO, forms, lead capture, live chat and admin tools, built and maintained as products.',
  },
  {
    href: '/work/ai',
    icon: IconSparkles,
    label: 'AI integration & automation',
    description: 'Chatbots grounded in your own content, AI provider integrations and n8n workflows.',
  },
];

export const WORK_LINKS: MenuItem[] = [
  { href: '/mywork', icon: IconLayoutGrid, label: 'All projects', description: 'The full portfolio, searchable.' },
  { href: '/case-studies', icon: IconFileText, label: 'Case studies', description: 'The problem, the build and the outcome.' },
  { href: '/work/nextjs', icon: IconBrandNextjs, label: 'Next.js projects', description: 'Web apps, portals and headless builds.' },
  { href: '/work/wordpress', icon: IconBrandWordpress, label: 'WordPress projects', description: 'Custom themes, blocks and business sites.' },
  { href: '/work', icon: IconStack2, label: 'Work by tech stack', description: 'Projects grouped by technology.' },
  { href: '/results', icon: IconChartBar, label: 'Results', description: 'Headline figures across client work.' },
];

/** Plugin pages, labelled by what they do. The pages themselves come from lib/plugins.ts. */
export const PLUGIN_LINKS: MenuItem[] = [
  { href: '/plugins/buildforuser-seo', icon: IconSearch, label: 'SEO plugin', description: 'Search previews, sitemaps, schema and redirects.' },
  { href: '/plugins/buildforuser-compose', icon: IconLayoutGridAdd, label: 'Compose page builder', description: 'AI page building with native blocks.' },
  { href: '/plugins/buildforuser-leads', icon: IconLayoutKanban, label: 'Leads CRM', description: 'A lead pipeline inside WordPress.' },
  { href: '/plugins/buildforuser-forms', icon: IconForms, label: 'Forms builder', description: 'Multi-step forms with analytics.' },
  { href: '/plugins/buildforuser-live-chat', icon: IconMessageChatbot, label: 'AI live chat', description: 'A chatbot that answers from your content.' },
  { href: '/plugins/buildforuser-cloud', icon: IconCloudUpload, label: 'Cloud media offload', description: 'Media on S3 or R2, served from a CDN.' },
  { href: '/plugins/buildforuser-sync', icon: IconRefresh, label: 'Sync & migration', description: 'Move sites between local, staging and live.' },
  { href: '/plugins/buildforuser-dashboard', icon: IconLock, label: 'Dashboard & login security', description: 'A cleaner admin with two-step sign-in.' },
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
      text: 'Now on WordPress.org, with search previews, sitemaps, redirects, schema and llms.txt.',
      cta: { href: '/plugins/buildforuser-seo', label: 'View features' },
      link: { href: '/plugins', label: 'All WordPress plugins' },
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
  { title: 'Services', links: [...SERVICES.filter((s) => s.href !== '/plugins'), { href: '/pricing', label: 'Pricing' }] },
  { title: 'WordPress plugins', links: [{ href: '/plugins', label: 'All WordPress plugins' }, ...PLUGIN_LINKS] },
  { title: 'Work', links: WORK_LINKS },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/blog', label: 'Blog' },
      { href: '/contact', label: 'Contact' },
      { href: '/arcade', label: 'Arcade 🎮' },
      { href: '/privacy', label: 'Privacy' },
      { href: '/sitemap', label: 'Sitemap' },
    ],
  },
];
