import React from 'react';
import { Award, Users, Coffee, Lightbulb } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Award, number: '50+', label: 'Projects Completed' },
    { icon: Users, number: '35+', label: 'Happy Clients' },
    { icon: Coffee, number: '1000+', label: 'Cups of Coffee' },
    { icon: Lightbulb, number: '5+', label: 'Years Experience' }
  ];

  const skills = [
    { name: 'Brand Strategy', level: 95 },
    { name: 'Logo Design', level: 98 },
    { name: 'Typography', level: 92 },
    { name: 'Color Theory', level: 94 },
    { name: 'Package Design', level: 88 },
    { name: 'Digital Design', level: 90 }
  ];

  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Passionate About
              <span className="text-purple-400"> Creative Excellence</span>
            </h2>
            
            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
              I’m Daniel Adetula, a Brand Designer and Strategist passionate about helping businesses move from just existing to becoming the go-to choice in their industries.
              I specialize in blending strategy and design to create brands that are not only visually compelling, but also strategically positioned for growth. From shaping brand identity to clarifying positioning, and even optimizing your LinkedIn presence, my focus is on building systems that attract the right audience and convert attention into results.

            </p>
<p className='text-lg text-gray-300 mb-8 leading-relaxed'>
                At the core, my mission is simple:
To design brands that speak clearly, connect deeply, and perform consistently.
            
  </p>
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              I believe that great design is more than aesthetics—it's about understanding 
              your audience, solving problems, and creating meaningful connections between 
              brands and people.
            </p>

            <p className="text-lg text-gray-300 italic mb-8 leading-relaxed">
            “Great brands aren’t discovered by chance  they’re built with clarity and intention.”
            </p>
            {/* Skills */}
            <div className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-white">{skill.name}</span>
                    <span className="text-gray-300">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content */}
          <div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Designer workspace"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-white">Award Winner</p>
                    <p className="text-sm text-gray-300">Design Excellence 2024</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-16">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-6 bg-gray-800 rounded-xl border border-gray-700">
                  <stat.icon className="w-8 h-8 text-purple-400 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-white mb-1">
                    {stat.number}
                  </div>
                  <div className="text-gray-300 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;