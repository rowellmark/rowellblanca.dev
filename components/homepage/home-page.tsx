import { Hero } from "@/components/homepage/hero";
import { SeoPluginAnnouncement } from "@/components/homepage/seo-plugin-announcement";
import { StackMarquee } from "@/components/homepage/stack-marquee";
import { ServicesGrid } from "@/components/homepage/services-grid";
import { PluginsShowcase } from "@/components/homepage/plugins-showcase";
import { ProcessSteps } from "@/components/homepage/process-steps";
import { AboutIntro } from "@/components/homepage/about-intro";
import { SelectedWork } from "@/components/homepage/selected-work";
import { TestimonialsSection } from "@/components/homepage/testimonials";
import { EngagementModels } from "@/components/homepage/engagement-models";
import { LatestArticles } from "@/components/homepage/latest-articles";
import { getActiveProjects, isPluginProject } from "@/lib/projects";
import { getPublishedPosts } from "@/lib/blog";

const WORK_COUNT = 6;

// What I do -> proof -> price -> reading. The footer closes with the "Let's build" CTA.
export default async function Home() {
  const [projects, posts] = await Promise.all([getActiveProjects(), getPublishedPosts()]);
  const sites = projects.filter((p) => !isPluginProject(p));
  const work = [...sites.filter((p) => p.featured), ...sites.filter((p) => !p.featured)].slice(0, WORK_COUNT);

  return (
    <>
      <Hero />
      <SeoPluginAnnouncement />
      <StackMarquee />
      <ServicesGrid />
      <PluginsShowcase />
      <ProcessSteps />
      <AboutIntro />
      <SelectedWork projects={work} />
      <TestimonialsSection badge="Client feedback" title="Trusted by the teams I build with." />
      <EngagementModels pricingLink />
      <LatestArticles posts={posts.slice(0, 3)} />
    </>
  );
}
