import Hero from '@/components/Hero';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ContactInfo = () => {
  const contactDetails = [
    {
      icon: <Mail size={24} />,
      title: 'Email Us',
      details: ['info@climahorizon.org', 'partnerships@climahorizon.org'],
      description: 'Get in touch for general inquiries or partnership opportunities'
    },
    {
      icon: <Phone size={24} />,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 123-4568'],
      description: 'Speak directly with our team during business hours'
    },
    {
      icon: <MapPin size={24} />,
      title: 'Visit Us',
      details: ['123 Climate Tech Avenue', 'San Francisco, CA 94102'],
      description: 'Our headquarters in the heart of the tech district'
    },
    {
      icon: <Clock size={24} />,
      title: 'Office Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM PST', 'Saturday: 10:00 AM - 2:00 PM PST'],
      description: 'We\'re here to help during these hours'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            Get in Touch
          </h2>
          <p className="text-xl text-gray-600">
            We'd love to hear from you. Reach out to discuss partnerships, volunteer opportunities, or climate-tech solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactDetails.map((detail, index) => (
            <Card key={index} className="hover-lift border-0 shadow-lg text-center">
              <CardContent className="p-6">
                <div className="bg-ocean text-white rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  {detail.icon}
                </div>
                <h3 className="text-lg font-heading font-bold text-ocean mb-3">
                  {detail.title}
                </h3>
                <div className="space-y-1 mb-3">
                  {detail.details.map((item, idx) => (
                    <p key={idx} className="text-gray-700 font-medium">
                      {item}
                    </p>
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  {detail.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactForm = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-6">
              Send Us a Message
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Whether you're interested in volunteering, partnerships, research collaboration, or have questions about our climate-tech solutions, we're here to help.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-climate-green text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <MessageSquare size={16} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-ocean mb-2">Quick Response</h3>
                  <p className="text-gray-600 text-sm">We typically respond to all inquiries within 24 hours during business days.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-sky-blue text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <Mail size={16} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-ocean mb-2">Direct Connection</h3>
                  <p className="text-gray-600 text-sm">Your message goes directly to the relevant team member for faster, more personalized assistance.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="bg-ocean text-white rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                  <Send size={16} />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-ocean mb-2">Follow-up Support</h3>
                  <p className="text-gray-600 text-sm">We provide ongoing support and resources to help you get involved in climate action.</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-2xl font-heading font-bold text-ocean">
                Contact Form
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    First Name *
                  </label>
                  <Input placeholder="Enter your first name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Last Name *
                  </label>
                  <Input placeholder="Enter your last name" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <Input type="email" placeholder="your.email@example.com" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <Input type="tel" placeholder="+1 (555) 123-4567" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Organization (Optional)
                </label>
                <Input placeholder="Your organization or company" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Inquiry Type *
                </label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select inquiry type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="volunteer">Volunteer Opportunities</SelectItem>
                    <SelectItem value="partnership">Partnership Inquiry</SelectItem>
                    <SelectItem value="research">Research Collaboration</SelectItem>
                    <SelectItem value="youth">Youth Programs</SelectItem>
                    <SelectItem value="donation">Donation Questions</SelectItem>
                    <SelectItem value="media">Media & Press</SelectItem>
                    <SelectItem value="general">General Inquiry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <Textarea 
                  placeholder="Tell us about your interest in climate action, how you'd like to get involved, or any questions you have about our work..."
                  rows={5}
                />
              </div>

              <div className="flex items-start space-x-3">
                <input type="checkbox" id="newsletter" className="mt-1" />
                <label htmlFor="newsletter" className="text-sm text-gray-600">
                  I'd like to receive updates about ClimaHorizon Initiative's projects, research, and volunteer opportunities.
                </label>
              </div>

              <Button className="w-full bg-ocean hover:bg-ocean/90 text-white font-heading font-semibold py-3">
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>

              <p className="text-xs text-gray-500 text-center">
                By submitting this form, you agree to our Privacy Policy and Terms of Service.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

const LocationMap = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-ocean mb-4">
            Visit Our Office
          </h2>
          <p className="text-xl text-gray-600">
            Located in San Francisco's tech district, our office is open for meetings, tours, and collaboration sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-heading font-bold text-ocean mb-6">
              ClimaHorizon Initiative Headquarters
            </h3>
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-ocean mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">123 Climate Tech Avenue</p>
                  <p className="text-gray-600">San Francisco, CA 94102</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-ocean mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Office Hours</p>
                  <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM PST</p>
                  <p className="text-gray-600">Saturday: 10:00 AM - 2:00 PM PST</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-ocean mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <h4 className="font-heading font-semibold text-ocean mb-3">Getting Here</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• BART: Montgomery St Station (2 blocks away)</li>
                <li>• Muni: Multiple bus lines stop nearby</li>
                <li>• Parking: Street parking and nearby garages available</li>
                <li>• Bike: Bike racks available in front of building</li>
              </ul>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-ocean mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Interactive Map</p>
                <p className="text-sm text-gray-500">123 Climate Tech Avenue, San Francisco</p>
              </div>
            </div>
            <div className="absolute top-4 right-4 bg-white rounded-lg p-3 shadow-lg">
              <Button size="sm" variant="outline">
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function Contact() {
  return (
    <>
      <Hero
        title="Connect with ClimaHorizon Initiative"
        subtitle="Ready to join the climate-tech movement? Whether you're interested in volunteering, partnerships, or learning more about our work, we'd love to hear from you."
        primaryCta="Send Message"
        primaryCtaHref="#contact-form"
        secondaryCta="Schedule Call"
        secondaryCtaHref="/schedule"
        backgroundType="gradient"
      />

      <ContactInfo />
      <ContactForm />
      <LocationMap />

      <section className="py-20 bg-ocean text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Join Our Community
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Stay connected with our latest climate-tech innovations, research insights, and opportunities to make a difference.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button size="lg" className="bg-climate-green hover:bg-climate-green/90 text-white">
              Subscribe to Newsletter
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-ocean">
              Follow on Social Media
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}