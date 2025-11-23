import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Heart, Users, Handshake } from 'lucide-react';

const CallToAction = () => {
  const actions = [
    {
      icon: <Users size={24} />,
      title: 'Volunteer',
      description: 'Join our community of climate advocates and make a direct impact',
      href: '/volunteer',
      buttonText: 'Start Volunteering'
    },
    {
      icon: <Heart size={24} />,
      title: 'Donate',
      description: 'Support our mission with a contribution that drives real change',
      href: '/donate',
      buttonText: 'Make a Donation'
    },
    {
      icon: <Handshake size={24} />,
      title: 'Partner',
      description: 'Collaborate with us on innovative climate-tech solutions',
      href: '/partner',
      buttonText: 'Become a Partner'
    }
  ];

  return (
    <section className="py-20 hero-gradient relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full animate-float"></div>
        <div className="absolute bottom-20 left-20 w-20 h-20 bg-climate-green/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-sky-blue/20 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Join the Movement
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Be part of the solution. Every action counts in building a climate-resilient future through technology and community engagement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {actions.map((action, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center hover-lift border border-white/20"
            >
              <div className="bg-white rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center text-ocean">
                {action.icon}
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-4">
                {action.title}
              </h3>
              <p className="text-white/80 leading-relaxed mb-6">
                {action.description}
              </p>
              <Button
                asChild
                variant="secondary"
                className="bg-white text-ocean hover:bg-white/90 font-heading font-semibold"
              >
                <Link href={action.href}>
                  {action.buttonText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CallToAction;