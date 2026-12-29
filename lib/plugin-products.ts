import type { PluginCategory } from '@/lib/plugins';

/**
 * Detail-page content for the BuildForUser plugins, from the product data on buildforuser.com
 * checked against each plugin's own readme. The copy is written for this site on purpose:
 * don't paste buildforuser.com text here, or the two sites compete with duplicate pages.
 * Card copy lives in lib/plugins.ts (it is also loaded in the browser, so this file stays out of it).
 */
export type StepIcon =
  | 'bell' | 'bot' | 'cloud' | 'code' | 'cursor' | 'database' | 'file' | 'globe' | 'inbox'
  | 'key' | 'layers' | 'lock' | 'mail' | 'rocket' | 'search' | 'shield' | 'sparkles' | 'sync' | 'undo' | 'users';

export interface PluginStep {
  icon: StepIcon;
  title: string;
  body: string;
}

export interface PluginScreen {
  src: string;
  width: number;
  height: number;
  title: string;
  body: string;
  points: string[];
  alt: string;
}

export interface PluginProduct {
  slug: string;
  name: string;
  category: PluginCategory;
  titleLines: [string, string];
  lead: string;
  /** Page on buildforuser.com. */
  productUrl: string;
  requirements: string[];
  seo: { title: string; description: string; keywords: string[] };
  howItWorks: { title: string; steps: PluginStep[] };
  screens: PluginScreen[];
  features: { title: string; body: string }[];
  faq: { q: string; a: string }[];
}

const img = (slug: string, file: string, width = 1200, height = 900) => ({
  src: `/images/plugins/buildforuser-${slug}/${file}.jpg`,
  width,
  height,
});

export const PLUGIN_PRODUCTS: PluginProduct[] = [
  {
    slug: 'buildforuser-compose',
    name: 'BuildForUser Compose',
    category: 'Page builder',
    titleLines: ['Build WordPress pages', 'in the native editor.'],
    lead: 'Compose is an AI page builder made of Gutenberg blocks: layouts, headers, footers, pop-ups and site templates, all following one design system.',
    productUrl: 'https://buildforuser.com/products/compose',
    requirements: ['WordPress 6.5+', 'PHP 8.0+', 'Block editor'],
    seo: {
      title: 'BuildForUser Compose: AI Page Builder for WordPress',
      description: 'Compose is a Gutenberg page builder for WordPress with ready-made sections, headers, footers, pop-ups, a shared design system and an AI assistant.',
      keywords: ['WordPress page builder', 'AI page builder WordPress', 'Gutenberg page builder', 'WordPress block plugin'],
    },
    howItWorks: {
      title: 'From blank page to published.',
      steps: [
        { icon: 'layers', title: 'Choose a starting point', body: 'Open the design library and insert a section or a full page template, or start empty.' },
        { icon: 'cursor', title: 'Edit it in place', body: 'Everything is a block in the WordPress editor. Click the text or image and change it.' },
        { icon: 'sparkles', title: 'Ask the AI assistant', body: 'Describe a page or a change. It builds with the same blocks, so you can keep editing the result.' },
        { icon: 'rocket', title: 'Publish', body: 'Your header, footer and design system apply on their own, so the new page matches the site.' },
      ],
    },
    screens: [
      { ...img('compose', 'library', 1440), title: 'A design library, sorted by purpose', body: 'Browse sections for heroes, pricing, testimonials, calls to action, blogs and shops, previewed with your own colours and fonts before you insert them.', points: ['99 sections, plus full page templates', 'Desktop, tablet and phone previews', 'Favourites and recently used'], alt: 'Compose design library showing section templates by category' },
      { ...img('compose', 'ai'), title: 'AI that builds with real blocks', body: 'The assistant sits beside the page in the editor. Give it a brief for a landing, services or about page and it lays out sections you can edit by hand afterwards.', points: ['Starter prompts for common pages', 'Three style directions to pick from', 'Drafts the SEO title and description too'], alt: 'Compose with AI panel open next to a page in the WordPress editor' },
      { ...img('compose', 'design-system', 1440), title: 'One design system for every page', body: 'Colours, type, buttons and layout width are set once. Blocks and templates read from those settings, so a rebrand is one change instead of fifty.', points: ['Heading styles from H1 to H6', 'Button and colour presets', 'Site-wide content width'], alt: 'Compose design system with colours, typography and button styles' },
      { ...img('compose', 'home'), title: 'Site parts and block controls', body: 'Headers, footers, banners and pop-ups are managed in one place. Switch off the blocks a site does not use to keep the editor tidy for the people who work in it.', points: ['Headers, footers, banners and pop-ups', 'Turn individual blocks on or off', 'Shared business details'], alt: 'Compose home screen with site status, quick links and block switches' },
    ],
    features: [
      { title: 'Layout blocks', body: 'Rows, columns, sections, icons and buttons that stay inside the standard editor.' },
      { title: 'Header and footer builder', body: 'Design the parts every page shares without editing theme files.' },
      { title: 'Banners and pop-ups', body: 'Build announcements and offers with the same blocks and choose where they show.' },
      { title: 'Site templates', body: 'Start a new website from a complete design, then make it yours.' },
      { title: 'AI drafting', body: 'Generate page layouts, copy and SEO fields, then review them before publishing.' },
      { title: 'Custom blocks from the theme', body: 'Developers drop a block into the theme’s /blocks folder and it appears in the inserter.' },
    ],
    faq: [
      { q: 'Does Compose replace the WordPress editor?', a: 'No. It adds blocks and tools to the standard WordPress block editor, so there is no separate builder to learn.' },
      { q: 'Will it work with my theme?', a: 'It works with modern block themes and with most classic themes, because pages are built in the block editor.' },
      { q: 'Can developers add their own blocks?', a: 'Yes. Blocks placed in the child or parent theme are loaded automatically, either as PHP blocks with no build step or as React blocks.' },
    ],
  },
  {
    slug: 'buildforuser-leads',
    name: 'BuildForUser Leads',
    category: 'CRM',
    titleLines: ['A lead CRM', 'inside WordPress.'],
    lead: 'Leads turns form entries into a pipeline with a source, an owner and a next step, so enquiries stop getting lost in an inbox.',
    productUrl: 'https://buildforuser.com/products/leads',
    requirements: ['WordPress 6.5+', 'PHP 7.4+', 'GPLv2', 'Needs BuildForUser Dashboard'],
    seo: {
      title: 'BuildForUser Leads: WordPress CRM & Lead Pipeline',
      description: 'A WordPress CRM plugin that turns form entries into leads with their source, a Kanban pipeline, follow-up reminders and AI drafts you approve.',
      keywords: ['WordPress CRM plugin', 'WordPress lead management', 'lead pipeline plugin', 'Contact Form 7 CRM'],
    },
    howItWorks: {
      title: 'From form entry to won deal.',
      steps: [
        { icon: 'file', title: 'A visitor sends a form', body: 'Leads listens to the forms you already use, and can recover half-finished ones.' },
        { icon: 'database', title: 'It becomes a lead', body: 'The entry is saved in your WordPress database with the page and channel it came from.' },
        { icon: 'bell', title: 'The right person is told', body: 'The owner gets an alert, and another if the lead still has no reply after a time you set.' },
        { icon: 'users', title: 'You follow it to a result', body: 'Reply, quote and drag the lead through your stages until it is marked won or lost.' },
      ],
    },
    screens: [
      { ...img('leads', 'inbox'), title: 'One inbox for every enquiry', body: 'New leads, follow-ups due and quotes waiting for an answer sit at the top, with pipeline value and win rate beside them.', points: ['Source shown on every lead', 'Assign to a teammate', 'Search, filter and bulk actions'], alt: 'Leads inbox with pipeline value and a list of enquiries' },
      { ...img('leads', 'lead'), title: 'Everything about a lead on one page', body: 'Reply by email without leaving WordPress, set the next follow-up, record a quote and read the full history of the conversation.', points: ['Email templates and layouts', 'AI first drafts you edit and send', 'Notes, tasks and timeline'], alt: 'A single lead page with email reply, status and follow-up' },
      { ...img('leads', 'pipeline'), title: 'A drag-and-drop pipeline', body: 'Open leads are laid out by stage. Move a card along as the deal progresses and see what each stage is worth.', points: ['Your own stages', 'Value per card and per stage', 'Owner and next step on each card'], alt: 'Leads pipeline board with cards grouped by stage' },
      { ...img('leads', 'emails'), title: 'Email templates with a live preview', body: 'Write the first response and abandoned-form emails once, with the person’s details filled in, and see the branded result as you type.', points: ['First reply and abandoned-form emails', 'Merge fields for names and details', 'Your own layouts'], alt: 'Leads email template editor with live preview' },
    ],
    features: [
      { title: 'Works with your forms', body: 'Contact Form 7, WPForms, Gravity Forms, Kadence and BuildForUser Forms.' },
      { title: 'Source tracking', body: 'See whether a lead came from search, an ad, social or a specific page.' },
      { title: 'Reply alerts', body: 'New leads with no answer are flagged before they go cold.' },
      { title: 'Quotes and outcomes', body: 'Record quoted and won values, and the reason when a deal is lost.' },
      { title: 'Bring your own AI', body: 'Summaries, scoring and drafts through OpenAI, Claude, Gemini, DeepSeek, OpenRouter or a local Ollama model.' },
      { title: 'Your data stays yours', body: 'Leads live in your WordPress database and export to CSV.' },
    ],
    faq: [
      { q: 'Which form plugins does it support?', a: 'Contact Form 7, WPForms, Gravity Forms, Kadence Blocks forms, BuildForUser Forms and generic POST-based forms.' },
      { q: 'Does the AI email people on its own?', a: 'No. AI-written content is a draft. A person reviews it and presses send.' },
      { q: 'Does it need another plugin?', a: 'Yes. Leads uses the shared admin menu and assets from BuildForUser Dashboard, so install and activate that first.' },
    ],
  },
  {
    slug: 'buildforuser-forms',
    name: 'BuildForUser Forms',
    category: 'Forms',
    titleLines: ['WordPress forms', 'people finish.'],
    lead: 'Quotes, bookings, contact and newsletter forms with short steps, conditional questions and analytics that show where people stop.',
    productUrl: 'https://buildforuser.com/products/forms',
    requirements: ['WordPress 6.5+', 'PHP 7.4+', 'GPLv2'],
    seo: {
      title: 'BuildForUser Forms: Multi-Step WordPress Forms',
      description: 'A WordPress form builder with multi-step layouts, conditional fields, save and resume, newsletter sign-ups and analytics that show where people drop off.',
      keywords: ['WordPress form builder', 'multi-step form WordPress', 'conditional forms WordPress', 'form analytics plugin'],
    },
    howItWorks: {
      title: 'From question to clean enquiry.',
      steps: [
        { icon: 'layers', title: 'Build the form', body: 'Choose a layout, add fields and split long forms into steps.' },
        { icon: 'code', title: 'Place it anywhere', body: 'Paste its shortcode into a page, or use the form block with Compose.' },
        { icon: 'mail', title: 'Everyone gets an email', body: 'The visitor sees a thank-you and your team gets the entry, each with its own template.' },
        { icon: 'inbox', title: 'The entry becomes a lead', body: 'With BuildForUser Leads active, each entry arrives in the pipeline with its campaign source.' },
      ],
    },
    screens: [
      { ...img('forms', 'list'), title: 'Every form and its shortcode', body: 'Keep quote requests, bookings and sign-ups in one list. Copy a shortcode, paste it into a page, and the form is live.', points: ['Standard and multi-step forms', 'One-click shortcode copy', 'Import and export between sites'], alt: 'List of WordPress forms with their shortcodes' },
      { ...img('forms', 'analytics'), title: 'See where people drop off', body: 'Compare views, starts and sends for each form, and the step people reached before leaving. Your own visits are not counted.', points: ['Conversion rate per form', 'People who started but left', '7, 30 and 90 day views, or 12 months'], alt: 'Form analytics table with views, starts, sends and conversion' },
      { ...img('forms', 'emails'), title: 'Email templates for each form', body: 'Edit acknowledgements, internal notifications and newsletter confirmations in the block editor instead of raw HTML.', points: ['Visitor acknowledgement', 'Team notification', 'Newsletter confirmation'], alt: 'List of email templates used by the forms' },
    ],
    features: [
      { title: 'Multi-step layouts', body: 'Break a long form into short, less daunting screens.' },
      { title: 'Conditional fields', body: 'Ask a follow-up question only when an earlier answer calls for it.' },
      { title: 'Save and resume', body: 'Visitors can come back to a part-finished form.' },
      { title: 'Newsletter sign-ups', body: 'Collect consented subscribers in WordPress, with optional Mailchimp sync.' },
      { title: 'Webhooks', body: 'Send entries on to another system as JSON.' },
      { title: 'Import and export', body: 'Move a form from staging to live, or reuse it on another site.' },
    ],
    faq: [
      { q: 'How do I add a form to a page?', a: 'Use the [buildforuser_form] shortcode in any editor or template, or the Advanced Form block if you also run Compose.' },
      { q: 'Where are entries stored?', a: 'Entries are emailed and handed to BuildForUser Leads when it is active. Forms does not keep its own archive of general submissions.' },
      { q: 'Do I need Mailchimp for newsletters?', a: 'No. Subscribers are collected in WordPress. Mailchimp sync is optional.' },
    ],
  },
  {
    slug: 'buildforuser-live-chat',
    name: 'BuildForUser Live Chat',
    category: 'AI',
    titleLines: ['AI live chat', 'that knows your site.'],
    lead: 'A WordPress chatbot that answers from your own pages and documents, then hands over to a person when the question needs one.',
    productUrl: 'https://buildforuser.com/products/live-chat',
    requirements: ['WordPress plugin', 'OpenAI or local Ollama'],
    seo: {
      title: 'BuildForUser Live Chat: AI Chatbot for WordPress',
      description: 'An AI chatbot and live chat plugin for WordPress that answers from your own content, hands over to a person and saves conversations as leads.',
      keywords: ['WordPress AI chatbot', 'WordPress live chat plugin', 'RAG chatbot WordPress', 'Ollama WordPress chatbot'],
    },
    howItWorks: {
      title: 'From question to conversation.',
      steps: [
        { icon: 'file', title: 'Add your knowledge', body: 'Import pages, posts, documents and FAQs into the knowledge base.' },
        { icon: 'bot', title: 'The assistant answers', body: 'It looks up the relevant parts of your content and replies from those, day or night.' },
        { icon: 'users', title: 'A person steps in', body: 'When a visitor asks for someone, you get an alert and take over in the same chat.' },
        { icon: 'inbox', title: 'The chat becomes a lead', body: 'Save the contact and transcript to BuildForUser Leads and follow up from there.' },
      ],
    },
    screens: [
      { ...img('live-chat', 'conversation'), title: 'Bot and human in one thread', body: 'Read what the assistant has said so far, take over the conversation, email the visitor back or save them as a lead.', points: ['Replies drawn from your own content', 'Take over at any time', 'Save as a lead in one click'], alt: 'A live chat conversation with visitor details' },
      { ...img('live-chat', 'inbox'), title: 'An inbox for every chat', body: 'Conversations are sorted into waiting, open, missed and closed. Set yourself online, busy or offline so visitors know what to expect.', points: ['Alerts when someone wants a person', 'Search by name, email or phone', 'Online, busy and offline status'], alt: 'Live chat inbox with conversation list and availability status' },
    ],
    features: [
      { title: 'Knowledge base (RAG)', body: 'Answers are grounded in your pages, posts, documents and FAQs.' },
      { title: 'Human hand-over', body: 'Staff pick up the thread with the earlier messages in view.' },
      { title: 'Business hours', body: 'Use different greetings when the team is in and out.' },
      { title: 'Cloud or local AI', body: 'Run it on OpenAI, or on a local Ollama model if data has to stay in-house.' },
    ],
    faq: [
      { q: 'Where do the answers come from?', a: 'From the pages, posts, documents and FAQs you import. The assistant retrieves matching passages and answers from them.' },
      { q: 'Can I take over from the bot?', a: 'Yes. You can join any conversation, and you are alerted when a visitor asks for a person.' },
      { q: 'Can it run without a cloud AI provider?', a: 'Yes. It can use a local Ollama model instead of OpenAI.' },
    ],
  },
  {
    slug: 'buildforuser-cloud',
    name: 'BuildForUser Cloud',
    category: 'Performance',
    titleLines: ['Move WordPress media', 'to cloud storage.'],
    lead: 'Cloud offloads your media library to Cloudflare R2, AWS S3, DigitalOcean Spaces or Google Cloud and serves it from a CDN.',
    productUrl: 'https://buildforuser.com/products/cloud',
    requirements: ['WordPress plugin', 'PHP 8.1+', 'Your own storage bucket'],
    seo: {
      title: 'BuildForUser Cloud: WordPress Media Offload to S3 & R2',
      description: 'Offload the WordPress media library to Cloudflare R2, AWS S3, DigitalOcean Spaces or Google Cloud, existing files included, and serve it from a CDN.',
      keywords: ['WordPress media offload', 'WordPress S3 plugin', 'Cloudflare R2 WordPress', 'WordPress CDN plugin'],
    },
    howItWorks: {
      title: 'From full disk to CDN.',
      steps: [
        { icon: 'key', title: 'Connect a bucket', body: 'Add your storage provider, bucket and access keys once.' },
        { icon: 'cloud', title: 'Offload your media', body: 'New uploads go straight to the bucket. Existing files move over in the background.' },
        { icon: 'globe', title: 'Serve from the edge', body: 'Image and file addresses on your pages point at the CDN, or at your own media domain.' },
        { icon: 'shield', title: 'Check and repair', body: 'Diagnostics compare the library with the bucket, and files can be brought back at any time.' },
      ],
    },
    screens: [
      { ...img('cloud', 'storage', 1180), title: 'Automatic offload for new uploads', body: 'Each upload and its thumbnails are copied to your bucket. Once a file is confirmed there, the local copy can be removed to free disk space.', points: ['R2, S3, Spaces and Google Cloud', 'Thumbnails included', 'Optional local clean-up'], alt: 'Cloud storage settings with offload switches' },
      { ...img('cloud', 'tools', 1180), title: 'Bring the existing library too', body: 'Bulk tools move the media you already have, pull it back if you change your mind, and copy between buckets, all as background jobs.', points: ['No cap on the number of files', 'Download files back to the server', 'Bucket-to-bucket copies'], alt: 'Cloud bulk tools for an existing media library' },
      { ...img('cloud', 'assets', 1180), title: 'Theme and plugin files as well', body: 'Send CSS, JavaScript and fonts through the CDN, with preconnect hints and the cross-origin headers that web fonts need.', points: ['CSS, JS and font delivery', 'Custom media domain', 'Off by default until you enable it'], alt: 'Cloud web asset delivery settings' },
      { ...img('cloud', 'diagnostics', 1180), title: 'Diagnostics you can export', body: 'See the state of storage, PHP, the offload index and the media library on one screen, and copy a report when something needs investigating.', points: ['Storage and PHP checks', 'Library integrity', 'Exportable report'], alt: 'Cloud diagnostics screen with system health checks' },
    ],
    features: [
      { title: 'No offload limits', body: 'There is no per-file tier, however large the library grows.' },
      { title: 'Choice of provider', body: 'Use any of the four supported providers, or other S3-compatible storage.' },
      { title: 'Private files', body: 'Control access to files that should not be public.' },
      { title: 'ACF support', body: 'Images in Advanced Custom Fields are served from the CDN too.' },
      { title: 'Lighter hosting', body: 'Less disk use and bandwidth on the web server.' },
      { title: 'WP-CLI', body: 'Run offload jobs from the command line on large sites.' },
    ],
    faq: [
      { q: 'Which storage providers work?', a: 'Cloudflare R2, AWS S3, DigitalOcean Spaces, Google Cloud Storage and other S3-compatible storage.' },
      { q: 'What happens to images I uploaded before?', a: 'You can offload them in the background, and links on your pages switch to the cloud copies.' },
      { q: 'Can I go back to local files?', a: 'Yes. The bulk tools can download offloaded files to the server again.' },
    ],
  },
  {
    slug: 'buildforuser-sync',
    name: 'BuildForUser Sync',
    category: 'Developer tools',
    titleLines: ['WordPress migrations', 'you can undo.'],
    lead: 'Sync moves WordPress sites between local, staging and live, packages whole sites for backup, and runs find and replace that respects serialized data.',
    productUrl: 'https://buildforuser.com/products/sync',
    requirements: ['WordPress plugin', 'PHP 7.4+', 'GPLv2', 'WP-CLI support'],
    seo: {
      title: 'BuildForUser Sync: WordPress Migration & Staging',
      description: 'Push and pull WordPress sites between local, staging and live, export full site packages, restore selected parts and search and replace safely.',
      keywords: ['WordPress migration plugin', 'WordPress staging to live', 'WordPress push pull', 'serialized search replace WordPress'],
    },
    howItWorks: {
      title: 'From staging to live.',
      steps: [
        { icon: 'key', title: 'Pair the sites', body: 'Connect two installs with a one-time code. No WordPress passwords are shared.' },
        { icon: 'database', title: 'Pick what moves', body: 'Take the whole site, or only the tables and files that changed.' },
        { icon: 'sync', title: 'Push or pull', body: 'Web addresses and file paths are rewritten for the target site on the way.' },
        { icon: 'undo', title: 'Roll back if needed', body: 'A backup taken before the restore lets you return to where you were.' },
      ],
    },
    screens: [
      { ...img('sync', 'transfer', 1180, 790), title: 'Direct site-to-site transfer', body: 'Choose a direction, connect with a key and move the database and files without downloading an archive by hand.', points: ['Pull here or push there', 'Signed requests between sites', 'Database and files'], alt: 'Sync transfer screen with direction and connection key' },
      { ...img('sync', 'snapshots', 1180, 790), title: 'Snapshots and site packages', body: 'Take a quick backup before a risky change, export the site as one file, or import a package and restore only part of it.', points: ['Quick backup and full export', 'Import from a file, the server or a link', 'Selective restore'], alt: 'Sync snapshots and package import options' },
      { ...img('sync', 'search-replace', 1180, 790), title: 'Search and replace for real databases', body: 'Change a domain or path across the tables you select. Serialized and JSON values are rebuilt so widgets and settings keep working.', points: ['Serialized and JSON aware', 'Presets for address, path and HTTPS', 'Preview before you run it'], alt: 'Sync search and replace with table selection' },
      { ...img('sync', 'connected', 1180, 790), title: 'A clear path to production', body: 'Connected sites are shown in order, from local to staging to live, with a log of each transfer. Remote access stays off until you enable it.', points: ['Local, staging and live ladder', 'Separate key per site', 'Activity log'], alt: 'Connected local, staging and live sites in Sync' },
    ],
    features: [
      { title: 'Full site packages', body: 'Export the database and files together and import them on another host.' },
      { title: 'Selective restore', body: 'Recover chosen tables or files instead of the whole site.' },
      { title: 'Push and pull', body: 'Keep local, staging and live copies in step.' },
      { title: 'Safe find and replace', body: 'Update addresses without corrupting stored settings.' },
      { title: 'Rollback', body: 'Return to the backup made before a restore.' },
      { title: 'WP-CLI commands', body: 'Script exports, imports and transfers.' },
    ],
    faq: [
      { q: 'Is Sync a backup plugin?', a: 'It can export and restore whole sites, and it also moves changes between local, staging and live copies of the same site.' },
      { q: 'Does search and replace break serialized data?', a: 'It is built not to. Sync unpacks serialized values, changes them and writes them back with the correct lengths.' },
      { q: 'Is remote access on by default?', a: 'No. A site accepts remote transfers only after you turn that on and pair it.' },
    ],
  },
  {
    slug: 'buildforuser-dashboard',
    name: 'BuildForUser Dashboard',
    category: 'Security',
    titleLines: ['A calmer WordPress admin,', 'a safer login.'],
    lead: 'Dashboard replaces the default admin home with a useful to-do list and adds a private login address, lockouts and two-step sign-in.',
    productUrl: 'https://buildforuser.com/products/dashboard',
    requirements: ['WordPress plugin', 'Shared by the BuildForUser suite'],
    seo: {
      title: 'BuildForUser Dashboard: WordPress Admin, Login & 2FA',
      description: 'A WordPress admin and login security plugin: a clean dashboard with a to-do list, custom login URL, failed sign-in lockouts, CAPTCHA and two-step sign-in.',
      keywords: ['WordPress admin theme plugin', 'custom WordPress login URL', 'WordPress two-factor authentication', 'WordPress login security'],
    },
    howItWorks: {
      title: 'From install to a tidy admin.',
      steps: [
        { icon: 'rocket', title: 'Activate it', body: 'The new home screen and shared BuildForUser menu appear in the admin.' },
        { icon: 'lock', title: 'Lock the front door', body: 'Move the login page to a private address and turn on lockouts and two-step sign-in.' },
        { icon: 'sparkles', title: 'Match your brand', body: 'Pick an admin style and design the login page with your logo and colours.' },
        { icon: 'bell', title: 'Work through the list', body: 'The home screen checks the site and links each problem to the place you fix it.' },
      ],
    },
    screens: [
      { ...img('dashboard', 'home'), title: 'A home screen that tells you what to fix', body: 'HTTPS, search visibility, email sending and AI services are checked for you, with a Fix button beside anything that needs attention.', points: ['Site checks in plain language', 'Shortcuts to Leads and SEO', 'A Fix button on each task'], alt: 'WordPress dashboard home with a to-do list of site checks' },
      { ...img('dashboard', 'appearance'), title: 'An admin people like using', body: 'A sectioned sidebar, simple top bar and cleaner tables, in a light or dark shell. Switch it off and the standard WordPress look returns.', points: ['Light or dark sidebar', 'Four style variants', 'Easy to turn off'], alt: 'Admin appearance settings with style variants' },
      { ...img('dashboard', 'security'), title: 'Login protection in one screen', body: 'Give the login page its own address, slow down password guessing and add a second step, with a preview of the page as you change it.', points: ['Custom login address', 'Lockout after failed attempts', 'CAPTCHA and two-step sign-in'], alt: 'Login security settings with a preview of the login page' },
    ],
    features: [
      { title: 'To-do list', body: 'Common problems are found for you and explained without jargon.' },
      { title: 'Two-step sign-in', body: 'Protect accounts even when a password leaks.' },
      { title: 'Branded login page', body: 'Your logo, colours and background instead of the WordPress default.' },
      { title: 'App connection', body: 'Optionally link the site to the BuildForUser app for updates, health checks and one-click sign-in.' },
    ],
    faq: [
      { q: 'Do the other BuildForUser plugins need it?', a: 'Leads does: it uses the menu, branding and admin assets that Dashboard supplies.' },
      { q: 'Can I keep the normal WordPress admin?', a: 'Yes. The admin theme has its own switch, so you can use the login security without it.' },
      { q: 'Does it need the BuildForUser app?', a: 'The admin and login features run inside WordPress. Connecting the app is optional and adds remote monitoring and sign-in.' },
    ],
  },
];

export function getPluginProduct(slug: string) {
  return PLUGIN_PRODUCTS.find((p) => p.slug === slug) || null;
}

/** "How it works" for BuildForUser SEO, whose page is hand-built. */
export const SEO_HOW_IT_WORKS: PluginProduct['howItWorks'] = {
  title: 'From install to better search listings.',
  steps: [
    { icon: 'sync', title: 'Bring your settings', body: 'Import supported titles, descriptions and settings from Yoast SEO, Rank Math or All in One SEO.' },
    { icon: 'search', title: 'See what needs fixing', body: 'A scan lists missing descriptions, thin pages and broken links, most important first.' },
    { icon: 'cursor', title: 'Fix it in place', body: 'Edit one page with live previews, or many at once in the bulk editor.' },
    { icon: 'globe', title: 'Publish the signals', body: 'Sitemaps, structured data, redirects and llms.txt are generated by the plugin.' },
  ],
};

/** How the plugins hand over to each other (the /plugins overview). */
export const SUITE_HOW_IT_WORKS: { title: string; steps: (PluginStep & { href: string; link: string })[] } = {
  title: 'One suite, from first visit to follow-up.',
  steps: [
    { icon: 'layers', title: 'Build the page', body: 'Compose gives you the sections, header, footer and design system.', href: '/plugins/buildforuser-compose', link: 'Compose page builder' },
    { icon: 'search', title: 'Get it found', body: 'SEO handles titles, sitemaps, redirects and structured data.', href: '/plugins/buildforuser-seo', link: 'SEO plugin' },
    { icon: 'inbox', title: 'Capture the enquiry', body: 'Forms and Live Chat turn a visit into a conversation.', href: '/plugins/buildforuser-forms', link: 'Forms builder' },
    { icon: 'users', title: 'Follow it up', body: 'Leads keeps the source, the next step and the outcome together.', href: '/plugins/buildforuser-leads', link: 'Leads CRM' },
  ],
};
