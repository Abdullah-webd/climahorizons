import Hero from '@/components/Hero';
import FeatureCards from '@/components/FeatureCards';
import ImpactMetrics from '@/components/ImpactMetrics';
import FeaturedProject from '@/components/FeaturedProject';
import NewsInsights from '@/components/NewsInsights';
import CallToAction from '@/components/CallToAction';

export default function Home() {
  return (
    <>
      <Hero
        title="Building a climate-resilient future through technology, innovation, and community action"
        subtitle="Empowering communities with AI-driven climate solutions, youth leadership programs, and cutting-edge environmental technology to create lasting positive change."
        primaryCta="Join the Movement"
        primaryCtaHref="/get-involved"
        secondaryCta="Our Projects"
        secondaryCtaHref="/work"
        backgroundType="gradient"
        showVideo={true}
      />
      <FeatureCards />
      <ImpactMetrics />
      <FeaturedProject />
      <NewsInsights />
      <CallToAction />
    </>
  );
}