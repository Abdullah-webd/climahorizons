import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Calendar } from 'lucide-react';

const FeaturedProject = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            Featured Project
          </h2>
          <p className="text-xl text-gray-600">
            Spotlight on our latest climate-tech initiative
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden hover-lift">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image */}
            <div className="relative h-64 lg:h-96">
              <img
                src="https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="AI-Powered Forest Monitoring"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ocean/20 to-transparent"></div>
            </div>

            {/* Content */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <MapPin size={16} className="mr-1" />
                  Amazon Rainforest
                </div>
                <div className="flex items-center">
                  <Calendar size={16} className="mr-1" />
                  Ongoing
                </div>
              </div>

              <h3 className="text-2xl lg:text-3xl font-heading font-bold text-ocean mb-4">
                AI-Powered Forest Monitoring System
              </h3>

              <p className="text-gray-600 leading-relaxed mb-6">
                Our cutting-edge satellite imagery analysis and machine learning algorithms monitor deforestation in real-time, 
                enabling rapid response to illegal logging activities and supporting conservation efforts across 50,000 hectares 
                of critical rainforest ecosystem.
              </p>

              <div className="space-y-2 mb-8">
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-climate-green rounded-full mr-2"></span>
                  <span>95% accuracy in deforestation detection</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-sky-blue rounded-full mr-2"></span>
                  <span>Real-time alerts to local authorities</span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="w-2 h-2 bg-ocean rounded-full mr-2"></span>
                  <span>Partnership with 15 conservation organizations</span>
                </div>
              </div>

              <Button asChild className="bg-ocean hover:bg-ocean/90 w-fit">
                <Link href="/work/forest-monitoring">
                  View Project Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProject;