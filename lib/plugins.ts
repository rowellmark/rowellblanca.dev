import type { PortfolioProject } from '@/components/ui/portfolio-card';
import { SEO_WORDPRESS_URL } from '@/lib/seo-plugin';

export type PluginCategory = 'Page builder' | 'SEO' | 'AI' | 'CRM' | 'Forms' | 'Performance' | 'Security' | 'Developer tools';
export type PluginPreview = 'serp' | 'login' | 'chat' | 'kanban' | 'schema';

export interface PluginEntry {
  key: string;
  name: string;
  tagline: string;
  category: PluginCategory;
  /** Animated UI mockup, or a real screenshot in `image`. */
  preview?: PluginPreview;
  image?: string;
  features: string[];
  /** Detail page: a dedicated plugin page or the project's case study. */
  href: string;
  /** Project page, when the plugin has both. */
  caseStudy?: string;
  meta?: string;
  wordpressUrl?: string;
}

/**
 * Cards for the BuildForUser plugins, each with its own page. `key` is the page slug.
 * Page content is in lib/plugin-products.ts (BuildForUser SEO has a hand-built page).
 */
export const PLUGIN_CARDS: PluginEntry[] = [
  {
    key: 'buildforuser-compose',
    name: 'BuildForUser Compose',
    tagline: 'An AI page builder made of native Gutenberg blocks, with headers, footers, pop-ups and one design system.',
    category: 'Page builder',
    image: '/images/plugins/buildforuser-compose/library.jpg',
    href: '/plugins/buildforuser-compose',
    meta: 'WordPress 6.5+ · PHP 8.0+',
    features: [
      'Ready-made sections and full page templates',
      'Header, footer, banner and pop-up builder',
      'AI assistant that lays out editable blocks',
      'Custom blocks loaded from your theme',
    ],
  },
  {
    key: 'buildforuser-seo',
    name: 'BuildForUser SEO',
    tagline: 'Free WordPress SEO tools for metadata, search previews, content checks, XML sitemaps, redirects, schema and llms.txt. Optional AI uses your own provider key.',
    category: 'SEO',
    preview: 'serp',
    href: '/plugins/buildforuser-seo',
    meta: 'On WordPress.org · Free plugin',
    wordpressUrl: SEO_WORDPRESS_URL,
    features: [
      'Live Google, Facebook & X previews with a pixel-width meter',
      'Bulk editing for titles, descriptions and keywords',
      'XML sitemaps, 301/410 redirects and CSV import',
      'Built-in structured data and llms.txt',
    ],
  },
  {
    key: 'buildforuser-leads',
    name: 'BuildForUser Leads',
    tagline: 'A CRM inside WordPress: captures form leads into a Kanban pipeline and drafts AI follow-ups for you to approve.',
    category: 'CRM',
    preview: 'kanban',
    href: '/plugins/buildforuser-leads',
    meta: 'WordPress 6.5+ · GPLv2',
    features: [
      'Works with Contact Form 7, WPForms, Gravity Forms and Kadence',
      'Source, owner and next step on every lead',
      'Alerts for leads nobody has answered',
      'AI summaries, scoring and email drafts',
    ],
  },
  {
    key: 'buildforuser-forms',
    name: 'BuildForUser Forms',
    tagline: 'Multi-step and conditional WordPress forms, with analytics that show where people give up.',
    category: 'Forms',
    image: '/images/plugins/buildforuser-forms/list.jpg',
    href: '/plugins/buildforuser-forms',
    meta: 'WordPress 6.5+ · GPLv2',
    features: [
      'Multi-step layouts with save and resume',
      'Conditional fields and webhooks',
      'Newsletter sign-ups, with optional Mailchimp sync',
      'Entries passed straight to Leads',
    ],
  },
  {
    key: 'buildforuser-live-chat',
    name: 'BuildForUser Live Chat',
    tagline: 'An AI chatbot that answers from your own pages and documents, and hands over to a person when needed.',
    category: 'AI',
    preview: 'chat',
    href: '/plugins/buildforuser-live-chat',
    meta: 'WordPress plugin',
    features: [
      'Knowledge base from pages, posts, documents and FAQs',
      'Staff can take over any conversation',
      'OpenAI or local Ollama models',
      'Chats saved as leads with the transcript',
    ],
  },
  {
    key: 'buildforuser-cloud',
    name: 'BuildForUser Cloud',
    tagline: 'Offloads the WordPress media library to R2, S3, Spaces or Google Cloud and serves it from a CDN.',
    category: 'Performance',
    image: '/images/plugins/buildforuser-cloud/storage.jpg',
    href: '/plugins/buildforuser-cloud',
    meta: 'WordPress plugin · PHP 8.1+',
    features: [
      'New uploads and your existing library',
      'No limit on the number of files',
      'CSS, JavaScript and fonts from the edge',
      'Diagnostics and repair tools',
    ],
  },
  {
    key: 'buildforuser-sync',
    name: 'BuildForUser Sync',
    tagline: 'Moves WordPress sites between local, staging and live, with full packages, selective restore and rollback.',
    category: 'Developer tools',
    image: '/images/plugins/buildforuser-sync/transfer.jpg',
    href: '/plugins/buildforuser-sync',
    meta: 'GPLv2 · PHP 7.4+',
    features: [
      'Push and pull between paired sites',
      'Whole-site export in one package',
      'Find and replace that handles serialized data',
      'WP-CLI commands',
    ],
  },
  {
    key: 'buildforuser-dashboard',
    name: 'BuildForUser Dashboard',
    tagline: 'A cleaner WordPress admin with a to-do list, a private login address, lockouts and two-step sign-in.',
    category: 'Security',
    image: '/images/plugins/buildforuser-dashboard/home.jpg',
    href: '/plugins/buildforuser-dashboard',
    meta: 'WordPress plugin',
    features: [
      'Site checks with a Fix button on each',
      'Custom login address and CAPTCHA',
      'Two-step sign-in',
      'Light and dark admin styles',
    ],
  },
];

/** BuildForUser SEO has no project row, so project listings add its card themselves. */
export const SEO_PLUGIN_CARD = PLUGIN_CARDS.find((p) => p.key === 'buildforuser-seo')!;

/** Plugin folder in a project's `url` (wp-content/plugins/<folder>) to the card above it belongs to. */
const CARD_FOR_FOLDER: Record<string, string> = {
  'buildforuser-leads': 'buildforuser-leads',
  'buildforuser-chatbox': 'buildforuser-live-chat',
};

/**
 * Card copy for plugins that only have a project (case study), keyed by plugin folder so it
 * survives permalink changes in the admin. A plugin project without an entry here still gets
 * a card, built from its description.
 */
const PLUGIN_META: Record<string, Partial<PluginEntry>> = {
  'buildforuser-schema-ld-generator': {
    name: 'BuildForUser Schema LD',
    tagline: 'A visual JSON-LD builder that merges site-wide and per-post schema into one valid graph.',
    category: 'SEO',
    preview: 'schema',
    meta: 'Now part of BuildForUser SEO',
    features: [
      'Visual schema blocks in the editor and admin',
      'Deduplicated @graph output from a PSR-4 PHP pipeline',
      'Live AJAX preview of the exact JSON-LD',
      'Works alongside Yoast SEO and All in One SEO',
    ],
  },
  'buildforuser-login-customizer': {
    name: 'Login Customizer',
    tagline: 'A branded split-panel login screen and a secret login URL that hides wp-login.php from bots.',
    category: 'Security',
    preview: 'login',
    features: [
      'Branded split-panel login replacing wp-login.php',
      'Live logo, background, colour and tagline settings',
      'Custom login slug; /wp-login.php returns a 404',
      'Shares the BuildForUser Dashboard admin shell',
    ],
  },
};

/** Plugin names for CTAs that list them without loading projects. */
export const PLUGIN_NAMES = PLUGIN_CARDS.map((p) => p.name);

/** Card id on /plugins, so menus can link straight to a plugin. */
export function pluginAnchor(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function isPluginProject(p: Pick<PortfolioProject, 'url' | 'permalink' | 'technologies'>) {
  return (
    Boolean(p.url?.startsWith('wp-content')) ||
    Boolean(p.permalink?.includes('plugin')) ||
    Boolean(p.technologies?.some((t) => t.toLowerCase().includes('plugin')))
  );
}

function guessCategory(text: string): PluginCategory {
  if (/\bai\b|chat|rag|gpt|llm/i.test(text)) return 'AI';
  if (/seo|schema|sitemap/i.test(text)) return 'SEO';
  if (/crm|lead/i.test(text)) return 'CRM';
  if (/security|login|firewall/i.test(text)) return 'Security';
  return 'Developer tools';
}

const PREVIEW_FOR: Partial<Record<PluginCategory, PluginPreview>> = {
  SEO: 'serp',
  AI: 'chat',
  CRM: 'kanban',
  Security: 'login',
  'Developer tools': 'schema',
};

/** "1. Title: detail" lines from a description's HOW IT WORKS list. */
function featuresFrom(description = '') {
  return description
    .split('\n')
    .map((line) => line.match(/^\s*\d+\.\s*([^:]+):/)?.[1]?.trim())
    .filter((f): f is string => Boolean(f))
    .slice(0, 4);
}

export function pluginFromProject(project: PortfolioProject): PluginEntry {
  const folder = project.url?.match(/wp-content\/plugins\/([^/]+)/)?.[1] || '';
  const card = PLUGIN_CARDS.find((c) => c.key === CARD_FOR_FOLDER[folder]);
  if (card) return { ...card, caseStudy: `/mywork/${project.permalink}` };

  const meta = PLUGIN_META[folder] || {};
  const text = `${project.sitename} ${(project.technologies || []).join(' ')}`;
  const category = meta.category || guessCategory(text);
  const firstSentence = (project.description || '').split('\n')[0].split(/(?<=\.)\s/)[0];
  return {
    key: project.permalink,
    name: meta.name || project.sitename.split(' — ')[0],
    tagline: meta.tagline || firstSentence,
    category,
    preview: meta.preview || PREVIEW_FOR[category],
    features: meta.features || featuresFrom(project.description),
    href: `/mywork/${project.permalink}`,
    meta: meta.meta || 'WordPress plugin',
  };
}

/** Every plugin: the ones with their own page first, then plugins that only have a project. */
export function pluginsFromProjects(projects: PortfolioProject[]): PluginEntry[] {
  const fromProjects = projects.filter(isPluginProject).map(pluginFromProject);
  const cards = PLUGIN_CARDS.map((card) => fromProjects.find((p) => p.key === card.key) || card);
  return [...cards, ...fromProjects.filter((p) => !PLUGIN_CARDS.some((c) => c.key === p.key))];
}
