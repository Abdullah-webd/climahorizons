import Hero from '@/components/Hero';
import { Monitor, TreePine, Wheat, School, Trash2, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface ProjectCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  impact: string;
  status: string;
  category: string;
}

const ProjectCard = ({ icon, title, description, impact, status, category }: ProjectCardProps) => {
  const statusColors = {
    'Active': 'bg-climate-green text-white',
    'Pilot': 'bg-sky-blue text-white',
    'Completed': 'bg-gray-500 text-white'
  };

  return (
    <Card className="hover-lift border-0 shadow-lg overflow-hidden">
      <CardContent className="p-0">
        <div className="bg-ocean text-white p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="bg-white/10 rounded-full p-3">
              {icon}
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status as keyof typeof statusColors]}`}>
              {status}
            </span>
          </div>
          <h3 className="text-xl font-heading font-bold mb-2">{title}</h3>
          <p className="text-sm text-gray-300 uppercase tracking-wide">{category}</p>
        </div>
        
        <div className="p-6">
          <p className="text-gray-600 leading-relaxed mb-4">{description}</p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h4 className="font-heading font-semibold text-ocean mb-2">Impact Achieved:</h4>
            <p className="text-sm text-gray-700">{impact}</p>
          </div>
          <Button asChild variant="outline" className="w-full">
            <Link href="/work/project-details">Learn More</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default function Work() {
  const projects = [
    {
      icon: <Monitor size={24} />,
      title: 'AI Forest Monitoring',
      description: 'Real-time satellite analysis using machine learning to detect deforestation and illegal logging activities across protected areas.',
      impact: '50,000 hectares monitored, 95% accuracy in threat detection, partnerships with 15 conservation organizations.',
      status: 'Active',
      category: 'Climate Monitoring'
    },
    {
      icon: <TreePine size={24} />,
      title: 'Smart Reforestation',
      description: 'Data-driven reforestation projects that use soil analysis, climate modeling, and species optimization for maximum carbon capture.',
      impact: '25,000 trees planted, 85% survival rate, 500 tons CO2 sequestered annually.',
      status: 'Active',
      category: 'Restoration'
    },
    {
      icon: <Wheat size={24} />,
      title: 'Climate-Smart Agriculture',
      description: 'AI-powered crop planning and irrigation systems that help farmers adapt to changing climate conditions while increasing yields.',
      impact: '200 farms supported, 30% water savings, 40% increase in climate resilient crop yields.',
      status: 'Active',
      category: 'Agriculture'
    },
    {
      icon: <School size={24} />,
      title: 'Digital Climate Education',
      description: 'Interactive online platforms and mobile apps that teach climate science and sustainability to students and communities.',
      impact: '15,000 students reached, 500 educators trained, curriculum adopted by 50 schools.',
      status: 'Active',
      category: 'Education'
    },
    {
      icon: <Trash2 size={24} />,
      title: 'Community Clean-Up Networks',
      description: 'Technology-enabled waste management and community organizing for large-scale environmental cleanup initiatives.',
      impact: '100 communities engaged, 500 tons of waste removed, 25 local cleanup groups established.',
      status: 'Active',
      category: 'Community Action'
    },
    {
      icon: <Lightbulb size={24} />,
      title: 'Innovation Lab',
      description: 'Incubator program for youth-led climate-tech solutions, providing mentorship, funding, and technical resources.',
      impact: '30 projects incubated, 12 solutions launched, $2M in follow-on funding secured.',
      status: 'Pilot',
      category: 'Innovation'
    }
  ];

  return (
    <>
      <Hero
        title="Innovative Climate Solutions in Action"
        subtitle="Discover how we're using technology, data science, and community engagement to create measurable environmental impact across the globe."
        primaryCta="View Projects"
        primaryCtaHref="#projects"
        secondaryCta="Join Our Work"
        secondaryCtaHref="/get-involved"
        backgroundType="climate-map"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Our Project Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We focus on six key areas where technology can create the greatest climate impact
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20" id="projects">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                icon={project.icon}
                title={project.title}
                description={project.description}
                impact={project.impact}
                status={project.status}
                category={project.category}
              />
            ))}
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-ocean mb-4">
              Have a Project Idea?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              We're always looking for new opportunities to apply technology for climate solutions. 
              Let's collaborate on your next innovative project.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button asChild size="lg" className="bg-climate-green hover:bg-climate-green/90">
                <Link href="/contact">Propose a Project</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/partner">Become a Partner</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}