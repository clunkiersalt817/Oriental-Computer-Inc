import React from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Cpu, Wifi, HardDrive, MapPin } from 'lucide-react';

const ShopPage: React.FC = () => {
  const products = [
    { name: "NComputing L-Series", icon: <Monitor size={36} />, desc: "Thin client terminals for multi-user computing. Ideal for educational labs.", color: "blue" },
    { name: "Networking Hardware", icon: <Wifi size={36} />, desc: "Enterprise-grade switches, routers, and access points for institutional networks.", color: "green" },
    { name: "Server Solutions", icon: <HardDrive size={36} />, desc: "Rack-mounted and tower servers for centralized computing and data management.", color: "purple" },
    { name: "Computing Accessories", icon: <Cpu size={36} />, desc: "Keyboards, mice, monitors, UPS systems, and other essential peripherals.", color: "orange" },
  ];

  return (
    <section className="pt-32 pb-24 relative z-10 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mb-6">
            <Monitor size={36} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">
            Our Shop
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4 max-w-2xl mx-auto font-medium">
            Explore our curated selection of NComputing devices, thin clients, networking hardware, and accessories.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 font-bold text-sm border border-orange-200/50 dark:border-orange-700/30">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
            </span>
            Full online catalog coming soon
          </div>
        </div>

        {/* Product Categories */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {products.map((product, idx) => (
            <div key={idx} className="group p-8 rounded-3xl glass-card transition-all duration-300 hover:-translate-y-2 border-white/60 dark:border-white/10">
              <div className={`h-16 w-16 bg-${product.color}-100 dark:bg-${product.color}-900/40 text-${product.color}-700 dark:text-${product.color}-300 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-${product.color}-600 group-hover:text-white transition-all`}>
                {product.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{product.name}</h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium">{product.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center glass-card p-12 rounded-3xl border-white/60 dark:border-white/10 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Need a Custom Quote?</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-8 font-medium">
            We provide volume pricing for institutions and government orders. Contact us for a detailed quotation tailored to your requirements.
          </p>
          <Link
            to="/contact"
            className="glass-button px-8 py-4 rounded-full text-white font-bold bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg inline-block"
          >
            Inquire About Products
          </Link>
        </div>

        {/* Regional Presence */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h2 className="text-orange-600 font-bold tracking-wide uppercase text-sm mb-3">Our Offices</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Regional Presence</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { region: "Madhya Pradesh (HQ)", addr: "2436/1, Gandhi Nagar, NKP, Adhartal, JABALPUR- 482004", phone: "9425159663, 7999960066", color: "blue" },
              { region: "Chhattisgarh Office", addr: "Plot No.- 26, Avanti Udyan Road, Maitri Kunj, Risali Bhillai, DURG- 490006", phone: "9300677547, 9993409163", color: "green" },
              { region: "Uttar Pradesh Office", addr: "208/85 Muirabad, Allahabad, UP - 211002", phone: "9300677547", color: "purple" }
            ].map((off, idx) => (
              <div key={idx} className="glass-card p-8 rounded-3xl border-white/60 dark:border-white/10 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all shadow-lg">
                <div className={`bg-${off.color}-100 dark:bg-${off.color}-900/40 p-4 rounded-2xl text-${off.color}-600 dark:text-${off.color}-300 shadow-inner w-fit mb-6`}>
                  <MapPin size={28} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{off.region}</h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-3">{off.addr}</p>
                <p className={`text-sm font-black text-${off.color}-600 dark:text-${off.color}-400`}>Mob: {off.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopPage;
