'use client';

import { useEffect, useState } from 'react';
import { Users, MapPin, GraduationCap, Database } from 'lucide-react';

interface MetricProps {
  icon: React.ReactNode;
  value: number;
  label: string;
  suffix?: string;
}

const Metric = ({ icon, value, label, suffix = '' }: MetricProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      const increment = value / 50;
      const interval = setInterval(() => {
        setCount(prev => {
          if (prev >= value) {
            clearInterval(interval);
            return value;
          }
          return Math.min(prev + increment, value);
        });
      }, 30);
      return () => clearInterval(interval);
    }, 200);

    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div className="text-center group">
      <div className="bg-white rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center text-ocean group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-2">
        {Math.floor(count).toLocaleString()}{suffix}
      </div>
      <div className="text-gray-600 font-medium">{label}</div>
    </div>
  );
};

const ImpactMetrics = () => {
  const metrics = [
    {
      icon: <Users size={32} />,
      value: 15000,
      label: 'Communities Reached',
      suffix: '+'
    },
    {
      icon: <MapPin size={32} />,
      value: 250,
      label: 'Projects Monitored',
      suffix: '+'
    },
    {
      icon: <GraduationCap size={32} />,
      value: 5000,
      label: 'Youth Trained',
      suffix: '+'
    },
    {
      icon: <Database size={32} />,
      value: 50,
      label: 'Climate Data Tools',
      suffix: '+'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            Our Global Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Measuring the difference we're making in building climate resilience through technology and community action
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((metric, index) => (
            <Metric
              key={index}
              icon={metric.icon}
              value={metric.value}
              label={metric.label}
              suffix={metric.suffix}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImpactMetrics;