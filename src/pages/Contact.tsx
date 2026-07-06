import React from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <section className="pt-32 pb-24 relative z-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 dark:text-blue-400 font-bold tracking-wide uppercase text-sm mb-3">Get In Touch</h2>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
            Contact Us
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Headquartered in Jabalpur with active service operations across Central India and North India.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* Contact Form */}
          <div className="glass-card p-8 rounded-3xl shadow-2xl border border-white/60 dark:border-white/10 order-1 lg:order-2">
            <h3 className="text-2xl font-black mb-6 text-gray-900 dark:text-white">Request a Detailed Quote</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-tighter">Full Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 outline-none dark:text-white font-medium focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Contact Person" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-tighter">Phone Number</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 outline-none dark:text-white font-medium focus:ring-2 focus:ring-blue-500 transition-all" placeholder="+91..." />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-tighter">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 outline-none dark:text-white font-medium focus:ring-2 focus:ring-blue-500 transition-all" placeholder="your@email.com" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-tighter">Institution Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 outline-none dark:text-white font-medium focus:ring-2 focus:ring-blue-500 transition-all" placeholder="School / Hospital / Office" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-tighter">Project Requirements</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-white/60 dark:border-white/10 outline-none dark:text-white font-medium focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Tell us about your NComputing lab or LMS digitization needs..."></textarea>
              </div>
              <button className="glass-button w-full text-white font-black py-5 rounded-2xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/30 transform active:scale-95 text-lg uppercase tracking-widest">Send Inquiry</button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="order-2 lg:order-1">
            <h3 className="text-2xl font-black mb-8 text-gray-900 dark:text-white">Quick Contact</h3>
            <div className="space-y-4 mb-12">
              <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border-white/40 dark:border-white/5 shadow-md">
                <div className="bg-blue-100 dark:bg-blue-900/40 p-3 rounded-xl text-blue-600 dark:text-blue-300 shadow-inner"><Mail size={24} /></div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-bold uppercase">Email</p>
                  <p className="text-gray-900 dark:text-white font-medium">orientalcomputer@gmail.com</p>
                </div>
              </div>
              <div className="glass-card p-5 rounded-2xl flex items-center gap-4 border-white/40 dark:border-white/5 shadow-md">
                <div className="bg-green-100 dark:bg-green-900/40 p-3 rounded-xl text-green-600 dark:text-green-300 shadow-inner"><Phone size={24} /></div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-bold uppercase">Phone</p>
                  <p className="text-gray-900 dark:text-white font-medium">+91 9425159663, 7999960066</p>
                </div>
              </div>
            </div>
          </div>
        </div>


      </div>
    </section>
  );
};

export default ContactPage;
