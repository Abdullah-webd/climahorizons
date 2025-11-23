import Hero from '@/components/Hero';
import { Users, Heart, Handshake, GraduationCap, Code, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface OpportunityCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  commitment: string;
  skills: string[];
  impact: string;
  color: 'blue' | 'green' | 'sky';
}

const OpportunityCard = ({ icon, title, description, commitment, skills, impact, color }: OpportunityCardProps) => {
  const colorClasses = {
    blue: 'bg-ocean text-white',
    green: 'bg-climate-green text-white',
    sky: 'bg-sky-blue text-white'
  };

  return (
    <Card className="hover-lift border-0 shadow-lg">
      <CardHeader className="pb-4">
        <div className={`w-16 h-16 rounded-full ${colorClasses[color]} flex items-center justify-center mb-4`}>
          {icon}
        </div>
        <CardTitle className="text-xl font-heading font-bold text-ocean">{title}</CardTitle>
        <p className="text-gray-600">{description}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 mb-6">
          <div>
            <h4 className="font-heading font-semibold text-ocean text-sm uppercase tracking-wide mb-2">
              Time Commitment
            </h4>
            <p className="text-sm text-gray-700">{commitment}</p>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-ocean text-sm uppercase tracking-wide mb-2">
              Skills Needed
            </h4>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-ocean text-sm uppercase tracking-wide mb-2">
              Your Impact
            </h4>
            <p className="text-sm text-gray-700">{impact}</p>
          </div>
        </div>
        
        <Button asChild className="w-full bg-ocean hover:bg-ocean/90">
          <Link href="/volunteer/apply">Apply Now</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

const YouthPrograms = () => {
  const programs = [
    {
      title: 'Youth Leadership Bootcamp',
      description: 'Intensive 6-month program combining climate science, technology skills, and leadership training.',
      duration: '6 months',
      participants: '50 youth leaders',
      outcomes: [
        'Climate-tech certification',
        'Leadership skills development',
        'Community project implementation',
        'Mentorship network access'
      ]
    },
    {
      title: 'Innovation Lab',
      description: 'Incubator for youth-led climate solutions with mentorship, funding, and technical resources.',
      duration: '12 months',
      participants: '30 innovators',
      outcomes: [
        'Prototype development',
        'Business plan creation',
        'Investor pitch training',
        'Launch support'
      ]
    },
    {
      title: 'Campus Climate Movement',
      description: 'University-based program to establish climate action groups and sustainability initiatives.',
      duration: 'Ongoing',
      participants: '500+ students',
      outcomes: [
        'Campus sustainability audits',
        'Policy advocacy training',
        'Peer education programs',
        'Green technology adoption'
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            Youth Climate Leadership Programs
          </h2>
          <p className="text-xl text-gray-600">
            Empowering the next generation of climate leaders with technology skills and advocacy training
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <Card key={index} className="hover-lift border-0 shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-xl font-heading font-bold text-ocean mb-3">
                  {program.title}
                </h3>
                <p className="text-gray-600 mb-6">{program.description}</p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">Duration:</span>
                    <span className="text-ocean font-semibold">{program.duration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-700">Participants:</span>
                    <span className="text-ocean font-semibold">{program.participants}</span>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-heading font-semibold text-ocean mb-3">Program Outcomes:</h4>
                  <ul className="space-y-2">
                    {program.outcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start text-sm">
                        <span className="w-2 h-2 bg-climate-green rounded-full mr-3 mt-1.5 flex-shrink-0"></span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button asChild className="w-full bg-climate-green hover:bg-climate-green/90">
                  <Link href="/youth/apply">Apply for Program</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function GetInvolved() {
  const opportunities = [
    {
      icon: <Users size={24} />,
      title: 'Community Volunteer',
      description: 'Join local climate action projects and help implement technology solutions in your community.',
      commitment: '4-8 hours per month',
      skills: ['Community engagement', 'Basic tech literacy', 'Environmental passion'],
      impact: 'Directly support 50+ families with climate adaptation strategies',
      color: 'blue' as const
    },
    {
      icon: <Code size={24} />,
      title: 'Tech Volunteer',
      description: 'Contribute your technical skills to develop AI models, mobile apps, and data analysis tools.',
      commitment: '10-15 hours per month',
      skills: ['Programming', 'Data science', 'AI/ML', 'Web development'],
      impact: 'Build tools used by 10,000+ climate advocates worldwide',
      color: 'green' as const
    },
    {
      icon: <GraduationCap size={24} />,
      title: 'Education Mentor',
      description: 'Teach climate science and technology skills to youth through our digital education programs.',
      commitment: '6-10 hours per month',
      skills: ['Teaching', 'Climate knowledge', 'Digital literacy', 'Mentorship'],
      impact: 'Educate 100+ young climate leaders annually',
      color: 'sky' as const
    },
    {
      icon: <Globe size={24} />,
      title: 'Research Assistant',
      description: 'Support our climate research by collecting data, analyzing trends, and preparing reports.',
      commitment: '8-12 hours per month',
      skills: ['Research methods', 'Data analysis', 'Scientific writing', 'Attention to detail'],
      impact: 'Contribute to research used by policymakers globally',
      color: 'blue' as const
    },
    {
      icon: <Heart size={24} />,
      title: 'Fundraising Ambassador',
      description: 'Help raise funds and awareness for our climate-tech initiatives through events and campaigns.',
      commitment: '5-10 hours per month',
      skills: ['Communication', 'Event planning', 'Social media', 'Networking'],
      impact: 'Raise $50,000+ annually for climate solutions',
      color: 'green' as const
    },
    {
      icon: <Handshake size={24} />,
      title: 'Partnership Coordinator',
      description: 'Build relationships with organizations, schools, and governments to expand our impact.',
      commitment: '12-20 hours per month',
      skills: ['Relationship building', 'Project management', 'Communication', 'Strategy'],
      impact: 'Establish 20+ new partnerships for climate action',
      color: 'sky' as const
    }
  ];

  return (
    <>
      <Hero
        title="Join the Climate-Tech Movement"
        subtitle="Be part of the solution. Whether you're a tech professional, educator, student, or passionate advocate, there's a place for you in building a climate-resilient future."
        primaryCta="Volunteer Now"
        primaryCtaHref="#volunteer-opportunities"
        secondaryCta="Youth Programs"
        secondaryCtaHref="#youth-programs"
        backgroundType="gradient"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Volunteer Opportunities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Use your skills and passion to create meaningful climate impact through technology and community action
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="volunteer-opportunities">
            {opportunities.map((opportunity, index) => (
              <OpportunityCard
                key={index}
                icon={opportunity.icon}
                title={opportunity.title}
                description={opportunity.description}
                commitment={opportunity.commitment}
                skills={opportunity.skills}
                impact={opportunity.impact}
                color={opportunity.color}
              />
            ))}
          </div>
        </div>
      </section>

      <YouthPrograms />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Other Ways to Get Involved
            </h2>
            <p className="text-xl text-gray-600">
              Multiple pathways to support climate action and technology innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="hover-lift border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Heart className="w-16 h-16 text-climate-green mx-auto mb-4" />
                <h3 className="text-xl font-heading font-bold text-ocean mb-4">
                  Make a Donation
                </h3>
                <p className="text-gray-600 mb-6">
                  Fund AI-powered climate solutions, youth programs, and community projects that create lasting impact.
                </p>
                <Button asChild className="bg-climate-green hover:bg-climate-green/90">
                  <Link href="/donate">Donate Now</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-lift border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Handshake className="w-16 h-16 text-ocean mx-auto mb-4" />
                <h3 className="text-xl font-heading font-bold text-ocean mb-4">
                  Corporate Partnership
                </h3>
                <p className="text-gray-600 mb-6">
                  Partner with us to develop innovative climate-tech solutions and support sustainability initiatives.
                </p>
                <Button asChild variant="outline">
                  <Link href="/partner">Become a Partner</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover-lift border-0 shadow-lg text-center">
              <CardContent className="p-8">
                <Globe className="w-16 h-16 text-sky-blue mx-auto mb-4" />
                <h3 className="text-xl font-heading font-bold text-ocean mb-4">
                  Spread Awareness
                </h3>
                <p className="text-gray-600 mb-6">
                  Share our mission, follow us on social media, and help amplify climate-tech solutions in your network.
                </p>
                <Button asChild variant="outline">
                  <Link href="/contact">Get Resources</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 hero-gradient text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Join thousands of volunteers, donors, and partners who are building a climate-resilient future through technology and community action.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button size="lg" className="bg-climate-green hover:bg-climate-green/90 text-white">
              Start Volunteering Today
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-ocean">
              Schedule a Call
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}