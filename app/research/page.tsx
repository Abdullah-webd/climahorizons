import Hero from '@/components/Hero';
import { TrendingUp, CloudRain, MapPin, TreePine, Thermometer, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface ResearchCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  keyFindings: string[];
  downloadUrl: string;
  publishDate: string;
}

const ResearchCard = ({ icon, title, description, keyFindings, downloadUrl, publishDate }: ResearchCardProps) => {
  return (
    <Card className="hover-lift border-0 shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="bg-ocean text-white rounded-full w-12 h-12 flex items-center justify-center">
            {icon}
          </div>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
            {publishDate}
          </span>
        </div>
        <CardTitle className="text-xl font-heading font-bold text-ocean">{title}</CardTitle>
        <p className="text-gray-600">{description}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-6">
          <h4 className="font-heading font-semibold text-ocean text-sm uppercase tracking-wide">
            Key Findings
          </h4>
          {keyFindings.map((finding, index) => (
            <div key={index} className="flex items-start text-sm">
              <span className="w-2 h-2 bg-climate-green rounded-full mr-3 mt-1.5 flex-shrink-0"></span>
              <span>{finding}</span>
            </div>
          ))}
        </div>
        <Button asChild className="w-full bg-ocean hover:bg-ocean/90">
          <Link href={downloadUrl}>
            <Download className="mr-2 h-4 w-4" />
            Download Report
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
};

const DataVisualization = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            Live Climate Data Dashboard
          </h2>
          <p className="text-xl text-gray-600">
            Real-time insights from our AI-powered monitoring systems
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div className="bg-white rounded-xl p-6 text-center shadow-lg">
            <Thermometer className="w-8 h-8 text-ocean mx-auto mb-3" />
            <div className="text-2xl font-heading font-bold text-ocean mb-1">+1.2°C</div>
            <div className="text-sm text-gray-600">Global Temp Rise</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center shadow-lg">
            <CloudRain className="w-8 h-8 text-sky-blue mx-auto mb-3" />
            <div className="text-2xl font-heading font-bold text-ocean mb-1">-15%</div>
            <div className="text-sm text-gray-600">Rainfall Change</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center shadow-lg">
            <TreePine className="w-8 h-8 text-climate-green mx-auto mb-3" />
            <div className="text-2xl font-heading font-bold text-ocean mb-1">2.3M</div>
            <div className="text-sm text-gray-600">Hectares Monitored</div>
          </div>
          
          <div className="bg-white rounded-xl p-6 text-center shadow-lg">
            <TrendingUp className="w-8 h-8 text-ocean mx-auto mb-3" />
            <div className="text-2xl font-heading font-bold text-ocean mb-1">94%</div>
            <div className="text-sm text-gray-600">Prediction Accuracy</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-heading font-bold text-ocean mb-4">
                AI Climate Modeling Platform
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our advanced machine learning algorithms process over 10TB of climate data daily, 
                providing unprecedented insights into environmental patterns and future projections.
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium">Data Processing Speed</span>
                  <span className="font-bold text-ocean">10TB/day</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Model Accuracy</span>
                  <span className="font-bold text-ocean">94.2%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">Global Coverage</span>
                  <span className="font-bold text-ocean">195 countries</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8728380/pexels-photo-8728380.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Climate data visualization"
                className="rounded-xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean/20 to-transparent rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Research() {
  const researchReports = [
    {
      icon: <TrendingUp size={20} />,
      title: 'Global Temperature Trends 2024',
      description: 'Comprehensive analysis of temperature patterns across 195 countries using AI-powered climate modeling.',
      keyFindings: [
        'Average global temperature increased by 1.2°C since pre-industrial times',
        'Arctic regions showing 3x faster warming rates',
        'Urban heat islands intensifying in 85% of major cities',
        'Ocean temperatures rising at unprecedented rates'
      ],
      downloadUrl: '/reports/temperature-trends-2024.pdf',
      publishDate: 'Nov 2024'
    },
    {
      icon: <CloudRain size={20} />,
      title: 'Rainfall Pattern Analysis',
      description: 'Machine learning insights into changing precipitation patterns and their impact on agriculture and water resources.',
      keyFindings: [
        'Extreme weather events increased by 40% in the last decade',
        'Monsoon patterns shifting across South Asia',
        'Drought conditions affecting 2.3 billion people globally',
        'Flood risk increasing in coastal regions by 25%'
      ],
      downloadUrl: '/reports/rainfall-patterns-2024.pdf',
      publishDate: 'Oct 2024'
    },
    {
      icon: <MapPin size={20} />,
      title: 'Climate Vulnerability Mapping',
      description: 'AI-driven assessment of climate vulnerability across different regions and communities worldwide.',
      keyFindings: [
        'Small island nations face 90% higher vulnerability scores',
        'Sub-Saharan Africa shows increasing climate stress indicators',
        'Coastal cities require immediate adaptation measures',
        'Indigenous communities disproportionately affected'
      ],
      downloadUrl: '/reports/vulnerability-mapping-2024.pdf',
      publishDate: 'Sep 2024'
    },
    {
      icon: <TreePine size={20} />,
      title: 'Forest Monitoring Report',
      description: 'Satellite-based analysis of global deforestation rates and forest health using advanced image recognition.',
      keyFindings: [
        'Global forest loss decreased by 12% due to monitoring efforts',
        'Amazon deforestation reduced by 30% in monitored areas',
        'Reforestation success rate improved to 85%',
        'AI detection prevented 500+ hectares of illegal logging'
      ],
      downloadUrl: '/reports/forest-monitoring-2024.pdf',
      publishDate: 'Aug 2024'
    },
    {
      icon: <Thermometer size={20} />,
      title: 'Urban Heat & Air Quality Study',
      description: 'IoT sensor network data revealing urban climate challenges and pollution patterns in major cities.',
      keyFindings: [
        'Urban heat islands average 5°C warmer than surrounding areas',
        'Air quality improved by 20% with targeted interventions',
        'Green infrastructure reduces local temperatures by 3°C',
        'Traffic patterns directly correlate with pollution spikes'
      ],
      downloadUrl: '/reports/urban-climate-2024.pdf',
      publishDate: 'Jul 2024'
    }
  ];

  return (
    <>
      <Hero
        title="Research & Climate Insights"
        subtitle="Cutting-edge research powered by AI and data science to understand climate patterns, predict environmental changes, and inform evidence-based climate action."
        primaryCta="Explore Research"
        primaryCtaHref="#research-reports"
        secondaryCta="Access Data Platform"
        secondaryCtaHref="#data-dashboard"
        backgroundType="climate-map"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Latest Research Reports
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Evidence-based insights from our AI-powered climate research and monitoring systems
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16" id="research-reports">
            {researchReports.slice(0, 3).map((report, index) => (
              <ResearchCard
                key={index}
                icon={report.icon}
                title={report.title}
                description={report.description}
                keyFindings={report.keyFindings}
                downloadUrl={report.downloadUrl}
                publishDate={report.publishDate}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {researchReports.slice(3).map((report, index) => (
              <ResearchCard
                key={index + 3}
                icon={report.icon}
                title={report.title}
                description={report.description}
                keyFindings={report.keyFindings}
                downloadUrl={report.downloadUrl}
                publishDate={report.publishDate}
              />
            ))}
          </div>
        </div>
      </section>

      <DataVisualization />

      <section className="py-20 bg-ocean text-white" id="data-dashboard">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Access Our Climate Data Platform
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Get access to real-time climate data, AI models, and research tools used by scientists, 
            policymakers, and climate advocates worldwide.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button size="lg" className="bg-climate-green hover:bg-climate-green/90 text-white">
              Request Data Access
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-ocean">
              API Documentation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}