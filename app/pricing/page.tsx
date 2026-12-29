import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { EngagementModels } from "@/components/homepage/engagement-models";
import { ProcessSteps } from "@/components/homepage/process-steps";
import { ProjectEstimator } from "@/components/homepage/project-estimator";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing & Project Estimator",
  description:
    "Three ways to work together: a fixed-scope build, a fractional senior developer or a speed and security audit. Estimate your project scope online.",
  keywords: ["freelance developer pricing", "Next.js developer cost", "WordPress developer cost", "fractional developer retainer"],
});

export default function PricingPage() {
  return (
    <div className="bg-brand-bg">
      <PageHero
        label="Pricing"
        titleLines={["Clear scope,", "clear price."]}
        accentLine={1}
        lead="Choose how you want to work together, or use the estimator to size up your project before we talk."
      />
      <div className="pt-20 lg:pt-28">
        <EngagementModels />
      </div>
      <ProcessSteps />
      <div id="project-estimator" className="scroll-mt-16 pt-20 lg:pt-28">
        <ProjectEstimator />
      </div>
    </div>
  );
}
