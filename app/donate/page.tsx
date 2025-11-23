import Hero from '@/components/Hero';
import { Heart, Shield, Target, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface DonationTierProps {
  amount: string;
  title: string;
  description: string;
  impact: string[];
  highlighted?: boolean;
}

const DonationTier = ({ amount, title, description, impact, highlighted = false }: DonationTierProps) => {
  return (
    <Card className={`hover-lift border-0 shadow-lg ${highlighted ? 'ring-2 ring-climate-green bg-climate-green/5' : ''}`}>
      <CardHeader className="text-center pb-4">
        {highlighted && (
          <div className="bg-climate-green text-white px-3 py-1 text-xs font-medium rounded-full mb-2 self-center">
            Most Popular
          </div>
        )}
        <div className="text-3xl font-heading font-bold text-ocean mb-2">{amount}</div>
        <CardTitle className="text-xl font-heading font-bold text-ocean">{title}</CardTitle>
        <p className="text-gray-600">{description}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 mb-6">
          <h4 className="font-heading font-semibold text-ocean text-sm uppercase tracking-wide">
            Your Impact
          </h4>
          {impact.map((item, index) => (
            <div key={index} className="flex items-start text-sm">
              <span className="w-2 h-2 bg-climate-green rounded-full mr-3 mt-1.5 flex-shrink-0"></span>
              <span>{item}</span>
            </div>
          ))}
        </div>
        <Button 
          className={`w-full ${highlighted ? 'bg-climate-green hover:bg-climate-green/90' : 'bg-ocean hover:bg-ocean/90'}`}
        >
          Donate {amount}
        </Button>
      </CardContent>
    </Card>
  );
};

export default function Donate() {
  const donationTiers = [
    {
      amount: '$25',
      title: 'Climate Supporter',
      description: 'Help us reach more communities with climate education',
      impact: [
        'Provide climate education materials to 10 students',
        'Support 1 hour of AI model training',
        'Fund community outreach in rural areas'
      ]
    },
    {
      amount: '$100',
      title: 'Technology Enabler',
      description: 'Power our AI systems and data analysis capabilities',
      impact: [
        'Train AI models for 1 week of forest monitoring',
        'Provide climate-tech workshop for 25 youth',
        'Support satellite data processing for 100 hectares',
        'Fund technical mentorship for emerging leaders'
      ],
      highlighted: true
    },
    {
      amount: '$500',
      title: 'Impact Multiplier',
      description: 'Scale our solutions to reach entire communities',
      impact: [
        'Deploy IoT sensors for 1 community project',
        'Support 1 full climate leadership bootcamp',
        'Fund 6 months of forest monitoring system',
        'Provide climate adaptation planning for 1 village',
        'Train 5 local climate advocates'
      ]
    }
  ];

  const transparencyMetrics = [
    { icon: <Target size={24} />, label: 'Program Efficiency', value: '85%' },
    { icon: <Users size={24} />, label: 'Overhead', value: '15%' },
    { icon: <Heart size={24} />, label: 'Direct Impact', value: '$85 of every $100' },
    { icon: <Shield size={24} />, label: 'Transparency Rating', value: 'Platinum' }
  ];

  return (
    <>
      <Hero
        title="Power Climate Innovation Through Your Support"
        subtitle="Your donation directly funds AI-powered climate solutions, youth leadership programs, and community resilience projects that create lasting environmental impact."
        primaryCta="Donate Now"
        primaryCtaHref="#donation-tiers"
        secondaryCta="Learn About Impact"
        secondaryCtaHref="#transparency"
        backgroundType="gradient"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Choose Your Impact Level
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every contribution powers our mission to build climate resilience through technology and community action
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16" id="donation-tiers">
            {donationTiers.map((tier, index) => (
              <DonationTier
                key={index}
                amount={tier.amount}
                title={tier.title}
                description={tier.description}
                impact={tier.impact}
                highlighted={tier.highlighted}
              />
            ))}
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-ocean mb-4">
              Make a Custom Donation
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Choose your own amount to support specific projects or general operations
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <input
                type="number"
                placeholder="Enter amount"
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-climate-green focus:border-transparent w-full sm:w-48"
              />
              <Button size="lg" className="bg-climate-green hover:bg-climate-green/90 w-full sm:w-auto">
                Donate Custom Amount
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50" id="transparency">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              Financial Transparency
            </h2>
            <p className="text-xl text-gray-600">
              We maintain the highest standards of financial accountability and transparency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {transparencyMetrics.map((metric, index) => (
              <div key={index} className="bg-white rounded-xl p-6 text-center shadow-lg hover-lift">
                <div className="bg-ocean text-white rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  {metric.icon}
                </div>
                <div className="text-2xl font-heading font-bold text-ocean mb-2">
                  {metric.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-heading font-bold text-ocean mb-6">
                  How We Use Your Donation
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Program Implementation</span>
                    <span className="font-bold text-ocean">70%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-climate-green h-2 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Technology Development</span>
                    <span className="font-bold text-ocean">15%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-sky-blue h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Operations & Administration</span>
                    <span className="font-bold text-ocean">15%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gray-400 h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>
              
              <div className="bg-ocean text-white rounded-xl p-8">
                <h4 className="text-xl font-heading font-bold mb-4">Impact Guarantee</h4>
                <p className="text-white/90 leading-relaxed mb-6">
                  We commit that 85¢ of every dollar goes directly to our climate programs and technology development. 
                  We publish quarterly impact reports showing exactly how your donations create measurable environmental outcomes.
                </p>
                <Button variant="secondary" className="bg-white text-ocean hover:bg-white/90">
                  View Impact Reports
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ocean text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Join Our Monthly Giving Community
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Become a monthly donor and receive exclusive updates on the projects your contributions support, 
            plus invitations to virtual impact showcases and climate-tech webinars.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button size="lg" className="bg-climate-green hover:bg-climate-green/90 text-white">
              Start Monthly Giving
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-ocean">
              One-Time Donation
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}