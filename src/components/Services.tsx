import React from 'react';
import { Palette, Target, Package, Monitor, FileText, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Brand Identity Design',
      description: 'Complete visual identity systems including logos, color palettes, typography, and brand guidelines that establish strong market presence.',
      features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Assets']
    },
    {
      icon: Target,
      title: 'Brand Strategy',
      description: 'Strategic brand positioning and messaging that connects with your target audience and differentiates you in the marketplace.',
      features: ['Brand Positioning', 'Message Strategy', 'Competitor Analysis', 'Brand Architecture']
    },
    {
      icon: Package,
      title: 'Package Design',
      description: 'Eye-catching packaging solutions that communicate brand values and drive purchase decisions on shelf and online.',
      features: ['Product Packaging', 'Label Design', 'Structural Design', 'Sustainability Focus']
    },
    {
      icon: Monitor,
      title: 'Digital Brand Design',
      description: 'Cohesive digital brand experiences across websites, apps, and social media platforms that engage modern consumers.',
      features: ['Web Design', 'Social Media Assets', 'Digital Marketing', 'UI/UX Design']
    },
    {
      icon: FileText,
      title: 'Print & Editorial',
      description: 'Professional print materials and editorial design that maintain brand consistency across all traditional touchpoints.',
      features: ['Brochures & Catalogs', 'Magazine Layout', 'Annual Reports', 'Marketing Materials']
    },
    {
      icon: Zap,
      title: 'Brand Consultation',
      description: 'Strategic guidance and expert advice to help you make informed decisions about your brand direction and growth.',
      features: ['Brand Audits', 'Design Reviews', 'Strategic Planning', 'Creative Direction']
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Services & Expertise
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive design solutions that transform your brand vision into compelling 
            visual experiences that resonate with your audience and drive business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-gray-700 rounded-2xl p-8 hover:bg-gray-600 transition-all duration-300 group hover:transform hover:-translate-y-2 border border-gray-600"
            >
              <div className="w-16 h-16 bg-purple-600/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600/30 transition-colors">
                <service.icon className="w-8 h-8 text-purple-400" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-400 transition-colors">
                {service.title}
              </h3>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-400">
                    <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;