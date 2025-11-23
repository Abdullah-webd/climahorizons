import Hero from '@/components/Hero';
import { Brain, Satellite, Database, ChartBar as BarChart3, Zap, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface TechCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  applications: string[];
  accuracy?: number;
}

const TechCard = ({ icon, title, description, applications, accuracy }: TechCardProps) => {
  return (
    <Card className="hover-lift border-0 shadow-lg">
      <CardHeader className="pb-4">
        <div className="bg-ocean text-white rounded-full w-12 h-12 flex items-center justify-center mb-4">
          {icon}
        </div>
        <CardTitle className="text-xl font-heading font-bold text-ocean">{title}</CardTitle>
        <p className="text-gray-600">{description}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-4">
          <h4 className="font-heading font-semibold text-ocean text-sm uppercase tracking-wide">
            Applications
          </h4>
          {applications.map((app, index) => (
            <div key={index} className="flex items-center text-sm">
              <span className="w-2 h-2 bg-climate-green rounded-full mr-3"></span>
              {app}
            </div>
          ))}
        </div>
        {accuracy && (
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Accuracy Rate</span>
              <span className="text-sm font-bold text-ocean">{accuracy}%</span>
            </div>
            <Progress value={accuracy} className="h-2" />
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default function ClimateTech() {
  const technologies = [
    {
      icon: <Brain size={20} />,
      title: 'AI & Machine Learning',
      description: 'Advanced algorithms that process climate data to predict patterns and optimize solutions.',
      applications: [
        'Weather pattern prediction',
        'Crop yield optimization',
        'Energy consumption forecasting',
        'Carbon footprint analysis'
      ],
      accuracy: 94
    },
    {
      icon: <Satellite size={20} />,
      title: 'Satellite Imagery Analysis',
      description: 'Real-time monitoring of environmental changes using high-resolution satellite data.',
      applications: [
        'Deforestation tracking',
        'Urban heat island mapping',
        'Flood risk assessment',
        'Agricultural monitoring'
      ],
      accuracy: 97
    },
    {
      icon: <Database size={20} />,
      title: 'Climate Data Platform',
      description: 'Comprehensive database integrating multiple climate data sources for actionable insights.',
      applications: [
        'Temperature trend analysis',
        'Precipitation mapping',
        'Sea level monitoring',
        'Air quality tracking'
      ],
      accuracy: 99
    },
    {
      icon: <BarChart3 size={20} />,
      title: 'Predictive Analytics',
      description: 'Statistical models that forecast climate impacts and recommend adaptive strategies.',
      applications: [
        'Disaster risk modeling',
        'Resource allocation planning',
        'Migration pattern prediction',
        'Economic impact assessment'
      ],
      accuracy: 89
    },
    {
      icon: <Zap size={20} />,
      title: 'IoT Sensor Networks',
      description: 'Distributed sensors collecting real-time environmental data from remote locations.',
      applications: [
        'Soil moisture monitoring',
        'Air quality measurement',
        'Water level tracking',
        'Wildlife movement studies'
      ],
      accuracy: 95
    },
    {
      icon: <Globe size={20} />,
      title: 'Digital Twin Models',
      description: 'Virtual replicas of ecosystems for testing climate interventions before implementation.',
      applications: [
        'Ecosystem modeling',
        'Urban planning simulation',
        'Conservation strategy testing',
        'Climate adaptation planning'
      ],
      accuracy: 92
    }
  ];

  return (
    <>
      <Hero
        title="Cutting-Edge Technology for Climate Action"
        subtitle="Harness the power of artificial intelligence, satellite technology, and data science to build climate resilience and drive environmental innovation."
        primaryCta="Explore Technologies"
        primaryCtaHref="#technologies"
        secondaryCta="Partner with Us"
        secondaryCtaHref="/contact"
        backgroundType="gradient"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Our Technology Stack
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We leverage cutting-edge technologies to create scalable, accurate, and impactful climate solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="technologies">
            {technologies.map((tech, index) => (
              <TechCard
                key={index}
                icon={tech.icon}
                title={tech.title}
                description={tech.description}
                applications={tech.applications}
                accuracy={tech.accuracy}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Technology in Action
            </h2>
            <p className="text-xl text-gray-600">
              Real-world applications of our climate-tech solutions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-heading font-bold text-ocean mb-6">
                Forest Monitoring System
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Our AI-powered forest monitoring system combines satellite imagery, machine learning algorithms, 
                and real-time alerts to protect 50,000+ hectares of critical forest ecosystems.
              </p>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Detection Accuracy</span>
                  <span className="font-bold text-ocean">97%</span>
                </div>
                <Progress value={97} className="h-3" />
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">Response Time</span>
                  <span className="font-bold text-ocean">24 hours</span>
                </div>
                <Progress value={85} className="h-3" />
                
                <div className="flex items-center justify-between">
                  <span className="font-medium">Area Coverage</span>
                  <span className="font-bold text-ocean">50,000+ hectares</span>
                </div>
                <Progress value={100} className="h-3" />
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Forest monitoring technology"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean/20 to-transparent rounded-2xl"></div>
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm rounded-lg p-4">
                <div className="text-sm font-medium text-ocean">Live Monitoring</div>
                <div className="text-xs text-gray-600">Updated every 6 hours</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ocean text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Ready to Innovate Together?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Partner with us to develop next-generation climate technologies that create measurable impact at scale.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-climate-green hover:bg-climate-green/90 text-white px-8 py-4 rounded-lg font-heading font-semibold text-lg transition-colors">
              Start a Tech Partnership
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-ocean px-8 py-4 rounded-lg font-heading font-semibold text-lg transition-colors">
              Download Tech Overview
            </button>
          </div>
        </div>
      </section>
    </>
  );
}