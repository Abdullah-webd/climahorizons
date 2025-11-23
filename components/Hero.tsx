import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  title: string;
  subtitle: string;
  primaryCta?: string;
  primaryCtaHref?: string;
  secondaryCta?: string;
  secondaryCtaHref?: string;
  backgroundType?: 'gradient' | 'climate-map';
  showVideo?: boolean;
}

const Hero = ({
  title,
  subtitle,
  primaryCta = 'Get Started',
  primaryCtaHref = '/get-involved',
  secondaryCta = 'Learn More',
  secondaryCtaHref = '/about',
  backgroundType = 'gradient',
  showVideo = false
}: HeroProps) => {
  return (
    <section className={`relative min-h-screen flex items-center justify-center ${
      backgroundType === 'gradient' ? 'hero-gradient' : 'bg-ocean'
    }`}>
      {/* Background Pattern */}
      {backgroundType === 'climate-map' && (
        <div className="absolute inset-0 climate-grid"></div>
      )}
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-sky-blue/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-climate-green/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white/20 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6 animate-fadeInUp">
            {title}
          </h1>
          <p className="text-xl md:text-2xl leading-relaxed mb-8 opacity-90 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            {subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            <Button
              asChild
              size="lg"
              className="bg-climate-green hover:bg-climate-green/90 text-white font-heading font-semibold px-8 py-4 text-lg"
            >
              <Link href={primaryCtaHref}>
                {primaryCta}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            
            {showVideo ? (
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-ocean font-heading font-semibold px-8 py-4 text-lg"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Video
              </Button>
            ) : (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-ocean font-heading font-semibold px-8 py-4 text-lg"
              >
                <Link href={secondaryCtaHref}>
                  {secondaryCta}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;