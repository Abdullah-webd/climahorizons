import { Brain, Users, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: 'blue' | 'green' | 'sky';
}

const FeatureCard = ({ icon, title, description, color }: FeatureCardProps) => {
  const colorClasses = {
    blue: 'bg-ocean text-white',
    green: 'bg-climate-green text-white',
    sky: 'bg-sky-blue text-white'
  };

  return (
    <Card className="hover-lift border-0 shadow-lg">
      <CardContent className="p-8">
        <div className={`w-16 h-16 rounded-full ${colorClasses[color]} flex items-center justify-center mb-6`}>
          {icon}
        </div>
        <h3 className="text-xl font-heading font-bold text-ocean mb-4">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
};

const FeatureCards = () => {
  const features = [
    {
      icon: <Brain size={32} />,
      title: 'Climate + AI Solutions',
      description: 'Advanced machine learning models predict climate patterns, optimize resource allocation, and provide data-driven insights for sustainable decision-making.',
      color: 'blue' as const
    },
    {
      icon: <Users size={32} />,
      title: 'Community Climate Action',
      description: 'Grassroots environmental projects that empower local communities to implement sustainable practices and build climate resilience.',
      color: 'green' as const
    },
    {
      icon: <Zap size={32} />,
      title: 'Youth Climate Leadership',
      description: 'Innovative programs that develop the next generation of climate leaders through hands-on technology training and environmental advocacy.',
      color: 'sky' as const
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            Technology-Driven Climate Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We combine cutting-edge AI technology with grassroots community action to create scalable, impactful climate solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              color={feature.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;