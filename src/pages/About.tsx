import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, BookOpen, Server, Users, Award, Shield, Zap } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <section className="pt-32 pb-24 relative z-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-orange-600 font-bold tracking-wide uppercase text-sm mb-3">About Us</h2>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
            Pioneering Digital Transformation Since 1998
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
            Oriental Computer Inc. has been at the forefront of providing comprehensive IT infrastructure solutions to educational, healthcare, and governmental institutions across Central and North India.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <div className="glass-card p-10 rounded-3xl border-white/60 dark:border-white/10">
            <div className="h-14 w-14 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6">
              <Shield size={28} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Mission</h3>
            <p className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
              To bridge the digital divide by delivering cost-effective, sustainable, and robust computing environments. We believe every institution — from a rural polytechnic to an army establishment — deserves access to modern IT infrastructure.
            </p>
          </div>
          <div className="glass-card p-10 rounded-3xl border-white/60 dark:border-white/10">
            <div className="h-14 w-14 bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 rounded-2xl flex items-center justify-center mb-6">
              <Zap size={28} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Vision</h3>
            <p className="text-gray-700 dark:text-gray-300 font-medium leading-relaxed">
              To be the most trusted IT infrastructure partner for institutions across India, pioneering green computing solutions that reduce carbon footprints while maximizing digital accessibility and educational outcomes.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {[
            { value: "25+", label: "Years Experience", color: "blue" },
            { value: "70+", label: "Institutions Served", color: "purple" },
            { value: "10k+", label: "Nodes Deployed", color: "green" },
            { value: "100%", label: "Client Satisfaction", color: "orange" }
          ].map((stat, idx) => (
            <div key={idx} className="glass-card p-8 text-center rounded-3xl border-white/60 dark:border-white/10">
              <h4 className={`text-4xl md:text-5xl font-black text-${stat.color}-600 dark:text-${stat.color}-400 mb-2`}>{stat.value}</h4>
              <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">{stat.label}</p>
            </div>
          ))}
        </div>



        {/* Why Choose Us */}
        <div className="text-center mb-16">
          <h2 className="text-orange-600 font-bold tracking-wide uppercase text-sm mb-3">Why Choose Us</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12">What Sets Us Apart</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: <Users size={28} />, title: "Government Approved", desc: "Registered vendor for defense, railways, and education departments." },
              { icon: <Award size={28} />, title: "NComputing Certified", desc: "Authorized partner with certified engineers for thin-client deployments." },
              { icon: <Shield size={28} />, title: "End-to-End Support", desc: "From consultation through installation to ongoing maintenance and AMC." }
            ].map((item, idx) => (
              <div key={idx} className="glass-card p-8 rounded-3xl border-white/60 dark:border-white/10 text-center">
                <div className="h-14 w-14 bg-orange-100 dark:bg-orange-900/40 text-orange-600 dark:text-orange-400 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  {item.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{item.title}</h4>
                <p className="text-gray-600 dark:text-gray-400 font-medium">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link to="/contact" className="glass-button px-10 py-5 rounded-full text-white font-bold text-lg transition-all transform hover:translate-y-[-2px] hover:shadow-lg hover:shadow-blue-500/30">
            Get In Touch →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
