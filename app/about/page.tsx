import Hero from '@/components/Hero';
import { Target, Eye, Award, Users } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const FounderMessage = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            A Message from Our Founder
          </h2>
        </div>
        
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
            <img
              src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300"
              alt="Ezugorie Obel"
              className="w-32 h-32 rounded-full object-cover"
            />
            <div>
              <h3 className="text-2xl font-heading font-bold text-ocean mb-2">Ezugorie Obel</h3>
              <p className="text-gray-600 font-medium">Founder & CEO</p>
            </div>
          </div>
          
          <blockquote className="text-lg leading-relaxed text-gray-700 italic">
            "ClimaHorizon Initiative was born from a simple belief: climate action must evolve. Today's world needs solutions that blend human effort with powerful technology. We can't just plant trees and hope—we need to leverage artificial intelligence, data science, and digital tools to understand our planet better and act more effectively.
            <br /><br />
            What drives me is the potential I see when communities are equipped with both knowledge and technology. When a farmer in Kenya can access AI-powered weather predictions, when youth in Brazil can monitor forest changes through satellite data, when communities everywhere can make informed decisions about their environment—that's when real change happens.
            <br /><br />
            Our mission isn't just about fighting climate change; it's about building a future where technology serves humanity's greatest challenge. We're creating a generation of climate leaders who think beyond traditional approaches and embrace innovation as a force for environmental justice."
          </blockquote>
          
          <div className="mt-8 text-right">
            <cite className="text-ocean font-heading font-semibold text-lg">— Ezugorie Obel</cite>
          </div>
        </div>
      </div>
    </section>
  );
};

const ValuesSection = () => {
  const values = [
    {
      icon: <Target size={32} />,
      title: 'Innovation First',
      description: 'We leverage cutting-edge technology to create scalable, data-driven solutions for climate challenges.'
    },
    {
      icon: <Users size={32} />,
      title: 'Community-Centered',
      description: 'Local communities are at the heart of our work, ensuring solutions are culturally relevant and sustainable.'
    },
    {
      icon: <Eye size={32} />,
      title: 'Transparency',
      description: 'We maintain open data practices and clear impact reporting to build trust and accountability.'
    },
    {
      icon: <Award size={32} />,
      title: 'Evidence-Based',
      description: 'All our programs are grounded in scientific research and measurable outcomes.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            Our Values
          </h2>
          <p className="text-xl text-gray-600">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="border-0 shadow-lg hover-lift">
              <CardContent className="p-6 text-center">
                <div className="bg-ocean text-white rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  {value.icon}
                </div>
                <h3 className="text-lg font-heading font-bold text-ocean mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function About() {
  return (
    <>
      <Hero
        title="Bridging Technology and Climate Action"
        subtitle="We believe that the future of climate resilience lies in the convergence of advanced technology, community wisdom, and youth leadership."
        primaryCta="Our Impact"
        primaryCtaHref="/work"
        secondaryCta="Get Involved"
        secondaryCtaHref="/get-involved"
        backgroundType="climate-map"
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-6">
                Who We Are
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                ClimaHorizon Initiative is a technology-forward nonprofit organization dedicated to building climate resilience through innovative digital solutions and community empowerment.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Founded in 2023, we combine artificial intelligence, satellite technology, and data science with grassroots community organizing to create scalable, measurable impact in the fight against climate change.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-heading font-bold text-ocean mb-2">Our Vision</h3>
                  <p className="text-gray-600 text-sm">
                    A world where every community has the tools, knowledge, and support to build climate resilience through technology.
                  </p>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-ocean mb-2">Our Mission</h3>
                  <p className="text-gray-600 text-sm">
                    To democratize access to climate technology and empower communities with AI-driven solutions for environmental challenges.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/8728380/pexels-photo-8728380.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team working on climate technology"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-climate-green text-white p-6 rounded-xl">
                <div className="text-2xl font-heading font-bold">3+</div>
                <div className="text-sm">Years of Impact</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
              What Makes Us Different
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our unique approach combines advanced technology with deep community engagement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover-lift">
              <div className="text-3xl font-heading font-bold text-ocean mb-4">01</div>
              <h3 className="text-xl font-heading font-bold text-ocean mb-4">
                AI-Powered Insights
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We use machine learning to analyze climate data, predict environmental changes, and optimize resource allocation for maximum impact.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover-lift">
              <div className="text-3xl font-heading font-bold text-climate-green mb-4">02</div>
              <h3 className="text-xl font-heading font-bold text-ocean mb-4">
                Community-First Approach
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Every solution is co-created with local communities, ensuring cultural relevance and long-term sustainability.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover-lift">
              <div className="text-3xl font-heading font-bold text-sky-blue mb-4">03</div>
              <h3 className="text-xl font-heading font-bold text-ocean mb-4">
                Youth Leadership
              </h3>
              <p className="text-gray-600 leading-relaxed">
                We invest in the next generation of climate leaders, providing them with both technical skills and advocacy training.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ValuesSection />
      <FounderMessage />
    </>
  );
}