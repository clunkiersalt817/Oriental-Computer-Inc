import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Monitor, BookOpen, Server, CheckCircle, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { fetchPublicSheetCsv } from '@/services/google';

interface ClientTestimonial {
  clientName: string;
  role: string;
  feedback: string;
}

const INITIAL_TESTIMONIALS: ClientTestimonial[] = [
  { clientName: 'Dr. R.K. Sharma', role: 'Principal, Govt. Polytechnic College', feedback: 'The NComputing lab setup by Oriental Computer Inc. has significantly reduced our electricity bills. The team was professional, and the migration of our legacy systems was seamless.' },
  { clientName: 'Mrs. Anjali Gupta', role: 'Head Librarian, St. Aloysius School', feedback: 'Digitizing our library seemed like a daunting task, but their team handled the physical register migration perfectly. The LMS is very user-friendly and has modernized our workflow.' },
  { clientName: 'Mr. Vikram Singh', role: 'IT Administrator, City Eye Hospital', feedback: 'Reliable networking is critical for our hospital. Oriental Computer Inc. provided a robust infrastructure that has been running without issues for over two years.' }
];

const HomePage: React.FC = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [testimonials] = useState<ClientTestimonial[]>(INITIAL_TESTIMONIALS);
  const [clientCount, setClientCount] = useState(70);

  useEffect(() => {
    const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL;
    if (sheetUrl) {
      fetchPublicSheetCsv(sheetUrl)
        .then(rows => {
          if (rows.length > 1) setClientCount(rows.length - 1);
        })
        .catch(console.error);
    }
  }, []);

  const nextTestimonial = () => setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-blue-800 dark:text-blue-300 font-medium text-sm mb-8 border-blue-200/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Trusted by {clientCount}+ Leading Institutions
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight mb-8 drop-shadow-sm">
              Modernize Your Institution with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Intelligent IT</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 mb-10 leading-relaxed font-medium">
              Headquartered in Jabalpur, serving MP, CG, UP, and Delhi NCR with cutting-edge NComputing labs and LMS digitization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="glass-button px-8 py-4 rounded-full text-white font-semibold transition-all transform hover:translate-y-[-2px] hover:shadow-lg hover:shadow-blue-500/30 text-center">
                Start Your Project
              </Link>
              <Link to="/industries" className="glass-card px-8 py-4 rounded-full text-gray-700 dark:text-gray-200 font-semibold hover:bg-white/60 dark:hover:bg-slate-700/60 transition-all border-white/60 text-center">
                Browse Client Sectors
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 relative z-10 bg-white/40 dark:bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-orange-600 font-bold tracking-wide uppercase text-sm mb-3">About Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">Pioneering Digital Transformation Since 1998</h3>
              <p className="text-gray-700 dark:text-gray-300 mb-6 font-medium leading-relaxed">
                Oriental Computer Inc. has been at the forefront of providing comprehensive IT infrastructure solutions to educational, healthcare, and governmental institutions. Our mission is to bridge the digital divide by delivering cost-effective, sustainable, and robust computing environments.
              </p>
              <Link to="/about" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">
                Learn more about us →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-6 text-center rounded-3xl border-white/60 dark:border-white/10">
                <h4 className="text-4xl font-black text-blue-600 dark:text-blue-400 mb-2">25+</h4>
                <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">Years Experience</p>
              </div>
              <div className="glass-card p-6 text-center rounded-3xl border-white/60 dark:border-white/10">
                <h4 className="text-4xl font-black text-purple-600 dark:text-purple-400 mb-2">{clientCount}+</h4>
                <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">Institutions Served</p>
              </div>
              <div className="glass-card p-6 text-center rounded-3xl border-white/60 dark:border-white/10">
                <h4 className="text-4xl font-black text-green-600 dark:text-green-400 mb-2">10k+</h4>
                <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">Nodes Deployed</p>
              </div>
              <div className="glass-card p-6 text-center rounded-3xl border-white/60 dark:border-white/10">
                <h4 className="text-4xl font-black text-orange-600 dark:text-orange-400 mb-2">100%</h4>
                <p className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-700 dark:text-blue-400 font-bold tracking-wide uppercase text-sm mb-3">Core Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Comprehensive IT Infrastructure</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "NComputing Lab Setup", icon: <Monitor size={32} />, color: "blue", desc: "Reduce hardware and energy costs by up to 75% with thin-client solutions tailored for schools." },
              { title: "Library Digitization & LMS", icon: <BookOpen size={32} />, color: "green", desc: "Migrate thousands of book records from physical registers to a centralized digital management system." },
              { title: "Institutional IT Setup", icon: <Server size={32} />, color: "purple", desc: "Reliable server rack and LAN/WAN networking for hospitals, colleges, and army establishments." }
            ].map((s, idx) => (
              <div key={idx} className="group p-8 rounded-3xl glass-card transition-all duration-300 hover:-translate-y-2">
                <div className={`h-16 w-16 bg-${s.color}-100 dark:bg-${s.color}-900/40 text-${s.color}-700 dark:text-${s.color}-300 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-${s.color}-600 group-hover:text-white transition-all`}>
                  {s.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{s.title}</h4>
                <p className="text-gray-700 dark:text-gray-300 mb-6 font-medium">{s.desc}</p>
                <Link to="/contact" className={`text-sm font-bold text-${s.color}-600 dark:text-${s.color}-400 hover:underline`}>Get free consultation →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">Success Testimonials</h3>
          <div className="relative max-w-4xl mx-auto glass-card rounded-3xl p-8 md:p-14 border border-white/60 dark:border-white/10 shadow-xl">
            <div className="absolute top-8 left-8 text-blue-200/50 dark:text-blue-900/30"><Quote size={80} /></div>
            <div className="relative z-10 text-center px-4 md:px-12">
              <p className="text-xl md:text-2xl text-gray-800 dark:text-gray-200 italic mb-10 leading-relaxed font-serif">"{testimonials[currentTestimonialIndex].feedback}"</p>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-4 border-2 border-white dark:border-slate-700">
                  {testimonials[currentTestimonialIndex].clientName.charAt(0)}
                </div>
                <h4 className="font-bold text-gray-900 dark:text-white text-lg">{testimonials[currentTestimonialIndex].clientName}</h4>
                <p className="text-blue-600 dark:text-blue-400 font-medium">{testimonials[currentTestimonialIndex].role}</p>
              </div>
            </div>
            <button onClick={prevTestimonial} className="absolute left-4 top-1/2 -translate-y-1/2 glass-card p-3 rounded-full hover:bg-white dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200 transition-all"><ChevronLeft size={24} /></button>
            <button onClick={nextTestimonial} className="absolute right-4 top-1/2 -translate-y-1/2 glass-card p-3 rounded-full hover:bg-white dark:hover:bg-slate-800 text-gray-700 dark:text-gray-200 transition-all"><ChevronRight size={24} /></button>
          </div>
          <div className="mt-12 text-center">
            <Link to="/industries" className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:underline px-6 py-3 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
              View All Partner Institutions <ChevronRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
