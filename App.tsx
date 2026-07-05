import React, { useState, useEffect, useMemo } from 'react';
import { Monitor, BookOpen, Server, MapPin, Mail, Phone, Menu, X, Users, CheckCircle, ChevronLeft, ChevronRight, Quote, Sun, Moon, Search, ArrowLeft, Building2, School, Plus, ShieldCheck, HardHat, GraduationCap, TrainFront, ExternalLink, ArrowRight } from 'lucide-react';
import { LocationType, ClientTestimonial } from './types';
import { INITIAL_CLIENTS, INITIAL_TESTIMONIALS, ClientEntry } from './data';
import { fetchData } from './services/sheets';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'clients'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pagination State for when search is active or category is selected
  const [visibleCount, setVisibleCount] = useState(10);

  const [driveImages, setDriveImages] = useState<any[]>([]);
  const driveFolderId = import.meta.env.VITE_DRIVE_FOLDER_ID;
  const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

  const [allClients, setAllClients] = useState<ClientEntry[]>(INITIAL_CLIENTS);
  const [testimonials, setTestimonials] = useState<ClientTestimonial[]>(INITIAL_TESTIMONIALS);
  const [spreadsheetId] = useState<string | null>(import.meta.env.VITE_SPREADSHEET_ID || localStorage.getItem('spreadsheetId'));
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    if (driveFolderId && apiKey) {
      fetch(`https://www.googleapis.com/drive/v3/files?q='${driveFolderId}'+in+parents+and+mimeType+contains+'image/'&key=${apiKey}`)
        .then(res => res.json())
        .then(data => {
          if (data.files) setDriveImages(data.files);
        })
        .catch(console.error);
    }
  }, [driveFolderId, apiKey]);

  useEffect(() => {
    if (spreadsheetId) {
      setFetchError(null);
      fetchData(spreadsheetId, apiKey).then(data => {
        if (data.clients.length > 0) setAllClients(data.clients);
        if (data.testimonials.length > 0) setTestimonials(data.testimonials);
      }).catch(err => {
        console.error("Failed to fetch from sheet", err);
        setFetchError(err.message);
      });
    }
  }, [spreadsheetId, apiKey]);

  // Derived Category List for the Grid
  const categoryCards = useMemo(() => {
    const cats = Array.from(new Set(allClients.map(c => c.category)));
    return cats.map(name => ({
      name,
      count: allClients.filter(c => c.category === name).length,
      type: allClients.find(c => c.category === name)?.type || 'govt',
      description: name === "Army & Defense" ? "Strategic infrastructure for signals and depots." :
                   name === "Schools & KVs" ? "Digital transformation for government schools." :
                   name === "Technical & Polytechnic" ? "Advanced NComputing labs for engineering." :
                   name === "Private Schools" ? "Premium IT solutions for international schools." :
                   name === "Railways & Public Works" ? "Networking solutions for public services." :
                   "Scaleable IT for corporate and higher education."
    }));
  }, [allClients]);

  const filteredClients = useMemo(() => {
    let result = allClients;
    if (searchQuery) {
      result = result.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        c.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    } else if (selectedCategory) {
      result = result.filter(c => c.category === selectedCategory);
    }
    return result;
  }, [searchQuery, selectedCategory, allClients]);

  const displayedClients = useMemo(() => 
    filteredClients.slice(0, visibleCount), [filteredClients, visibleCount]);

  const nextTestimonial = () => setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const scrollToSection = (id: string) => {
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleLoadMore = () => setVisibleCount(prev => prev + 10);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Army & Defense": return <ShieldCheck size={24} className="text-red-500" />;
      case "Schools & KVs": return <School size={24} className="text-blue-500" />;
      case "Technical & Polytechnic": return <GraduationCap size={24} className="text-purple-500" />;
      case "Railways & Public Works": return <TrainFront size={24} className="text-orange-500" />;
      case "Industries & Universities": return <HardHat size={24} className="text-green-500" />;
      case "Private Schools": return <School size={24} className="text-teal-500" />;
      default: return <Building2 size={24} className="text-gray-500" />;
    }
  };

  const renderHome = () => (
    <>
      <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-blue-800 font-medium text-sm mb-8 border-blue-200/50">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Trusted by 70+ Leading Institutions
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-8 drop-shadow-sm">
              Modernize Your Institution with <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Intelligent IT</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-10 leading-relaxed font-medium">
              Headquartered in Jabalpur, serving MP, CG, UP, and Delhi NCR with cutting-edge NComputing labs and LMS digitization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => scrollToSection('contact')} className="glass-button px-8 py-4 rounded-full text-white font-semibold transition-all transform hover:translate-y-[-2px] hover:shadow-lg hover:shadow-blue-500/30">
                Start Your Project
              </button>
              <button onClick={() => setView('clients')} className="glass-card px-8 py-4 rounded-full text-gray-700 font-semibold hover:bg-white/60 transition-all border-white/60">
                Browse Client Sectors
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 relative z-10 bg-white/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-orange-600 font-bold tracking-wide uppercase text-sm mb-3">About Us</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Pioneering Digital Transformation Since 1998</h3>
              <p className="text-gray-700 mb-6 font-medium leading-relaxed">
                Oriental Computer Inc. has been at the forefront of providing comprehensive IT infrastructure solutions to educational, healthcare, and governmental institutions. Our mission is to bridge the digital divide by delivering cost-effective, sustainable, and robust computing environments.
              </p>
              <p className="text-gray-700 font-medium leading-relaxed">
                From pioneering NComputing thin-client labs that drastically reduce power consumption, to seamless physical-to-digital library migrations, we bring expertise and reliability to every project we undertake.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="glass-card p-6 text-center rounded-3xl border-white/60">
                 <h4 className="text-4xl font-black text-blue-600 mb-2">25+</h4>
                 <p className="text-sm font-bold text-gray-500 uppercase">Years Experience</p>
               </div>
               <div className="glass-card p-6 text-center rounded-3xl border-white/60">
                 <h4 className="text-4xl font-black text-purple-600 mb-2">70+</h4>
                 <p className="text-sm font-bold text-gray-500 uppercase">Institutions Served</p>
               </div>
               <div className="glass-card p-6 text-center rounded-3xl border-white/60">
                 <h4 className="text-4xl font-black text-green-600 mb-2">10k+</h4>
                 <p className="text-sm font-bold text-gray-500 uppercase">Nodes Deployed</p>
               </div>
               <div className="glass-card p-6 text-center rounded-3xl border-white/60">
                 <h4 className="text-4xl font-black text-orange-600 mb-2">100%</h4>
                 <p className="text-sm font-bold text-gray-500 uppercase">Client Satisfaction</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-blue-700 font-bold tracking-wide uppercase text-sm mb-3">Core Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Comprehensive IT Infrastructure</h3>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "NComputing Lab Setup", icon: <Monitor size={32} />, color: "blue", desc: "Reduce hardware and energy costs by up to 75% with thin-client solutions tailored for schools." },
              { title: "Library Digitization & LMS", icon: <BookOpen size={32} />, color: "green", desc: "Migrate thousands of book records from physical registers to a centralized digital management system." },
              { title: "Institutional IT Setup", icon: <Server size={32} />, color: "purple", desc: "Reliable server rack and LAN/WAN networking for hospitals, colleges, and army establishments." }
            ].map((s, idx) => (
              <div key={idx} className="group p-8 rounded-3xl glass-card transition-all duration-300 hover:-translate-y-2">
                <div className={`h-16 w-16 bg-${s.color}-100 text-${s.color}-700 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:bg-${s.color}-600 group-hover:text-white transition-all`}>
                  {s.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4">{s.title}</h4>
                <p className="text-gray-700 mb-6 font-medium">{s.desc}</p>
                <button onClick={() => scrollToSection('contact')} className={`text-sm font-bold text-${s.color}-600 hover:underline`}>Get free consultation →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="trending-labs" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-orange-600 font-bold tracking-wide uppercase text-sm mb-3">Gallery</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Trending Labs Setup</h3>
          </div>
          
          {!driveFolderId ? (
             <div className="glass-card p-12 text-center rounded-3xl border-dashed border-2 border-orange-200">
               <Monitor size={48} className="mx-auto text-orange-400 mb-4" />
               <h4 className="text-xl font-bold text-gray-900 mb-2">Connect Google Drive</h4>
               <p className="text-gray-600 mb-6 max-w-xl mx-auto">
                 To display your lab setup photos here automatically, create a folder named "photos" in your Google Drive, make it public ("Anyone with the link can view"), and add your images.
               </p>
               <div className="bg-white/50 p-4 rounded-xl inline-block text-left text-sm font-mono text-gray-700">
                 1. Add <span className="font-bold">VITE_DRIVE_FOLDER_ID=your_folder_id</span> to .env<br/>
                 2. Add <span className="font-bold">VITE_GOOGLE_API_KEY=your_api_key</span> to .env
               </div>
             </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {driveImages.length > 0 ? driveImages.map(img => (
                <div key={img.id} className="rounded-2xl overflow-hidden glass-card shadow-lg aspect-video">
                  <img 
                    src={`https://drive.google.com/uc?id=${img.id}`} 
                    alt={img.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" 
                  />
                </div>
              )) : (
                <div className="col-span-3 text-center py-12 text-gray-500 font-medium">Loading photos from Drive...</div>
              )}
            </div>
          )}
        </div>
      </section>

      <section id="shop" className="py-24 relative z-10 bg-white/40 border-y border-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-blue-100 text-blue-600 mb-6">
            <Monitor size={36} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Shop</h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto font-medium">
            Explore our curated selection of NComputing devices, thin clients, networking hardware, and accessories. Coming soon.
          </p>
          <button onClick={() => scrollToSection('contact')} className="glass-button px-8 py-4 rounded-full text-white font-bold bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg">
            Inquire About Products
          </button>
        </div>
      </section>

      <section id="clients-preview" className="py-24 relative z-10">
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
              <button onClick={() => setView('clients')} className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold hover:underline px-6 py-3 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all">
                View All 70+ Partner Institutions <ChevronRight size={20} />
              </button>
            </div>
        </div>
      </section>
    </>
  );

  const renderClients = () => {
    // Determine which "tier" to show
    const isDetailView = selectedCategory || searchQuery;

    return (
      <section className="pt-32 pb-24 relative z-10 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <button 
              onClick={() => {
                if (selectedCategory) setSelectedCategory(null);
                else setView('home');
                setSearchQuery('');
              }} 
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 font-bold transition-colors group"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
              {selectedCategory ? 'Back to Sectors' : 'Back to Home'}
            </button>
            <div className="text-sm font-bold text-gray-400 uppercase tracking-widest bg-white/40 dark:bg-black/20 px-4 py-2 rounded-full border border-white/40 dark:border-white/5">
              {selectedCategory ? selectedCategory : 'Industry Sectors'}
            </div>
          </div>

          {!isDetailView && (
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4 tracking-tight">Our Operational Network</h1>
              <p className="text-gray-600 dark:text-gray-400 text-lg">Select a sector to view our active institutional partners.</p>
            </div>
          )}

          {/* Search Bar */}
          <div className="mb-16 max-w-2xl mx-auto">
            <div className="relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={24} />
              <input 
                type="text" 
                placeholder="Search across all 70+ institutions..." 
                className="w-full pl-16 pr-6 py-5 rounded-3xl glass-card bg-white/50 dark:bg-slate-900/50 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all dark:text-white font-semibold text-lg shadow-2xl border-white/60 dark:border-white/10"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedCategory(null);
                  setVisibleCount(10); 
                }}
              />
            </div>
          </div>

          {!isDetailView ? (
            /* Category Tier: Sector Cards */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categoryCards.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedCategory(cat.name);
                    setVisibleCount(10);
                  }}
                  className="group relative p-8 glass-card rounded-[2.5rem] border-white/60 dark:border-white/10 hover:bg-white/90 dark:hover:bg-slate-800/90 transition-all hover:-translate-y-2 hover:shadow-2xl text-left flex flex-col items-start overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 dark:bg-blue-400/5 rounded-bl-[5rem] group-hover:bg-blue-500/10 transition-colors"></div>
                  
                  <div className="p-4 rounded-2xl bg-white dark:bg-slate-700 shadow-lg border border-gray-100 dark:border-slate-600 mb-6 group-hover:scale-110 transition-transform">
                    {getCategoryIcon(cat.name)}
                  </div>
                  
                  <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3 tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {cat.name}
                  </h3>
                  
                  <p className="text-gray-500 dark:text-gray-400 font-medium mb-8 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="mt-auto w-full flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-3xl font-black text-blue-600 dark:text-blue-400">{cat.count}</span>
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none">Institutional<br/>Partners</span>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/30 p-2 rounded-full text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            /* Detail Tier: Institutional Partner Cards */
            <div className="animate-fade-in">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                  {searchQuery ? `Search Results (${filteredClients.length})` : selectedCategory}
                </h2>
                {selectedCategory && (
                  <div className="p-2 px-4 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 font-black text-xs uppercase tracking-widest border border-blue-200/50 dark:border-blue-700/30">
                    Active Sector
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedClients.length > 0 ? displayedClients.map((client, i) => (
                  <div key={i} className="group p-6 glass-card rounded-3xl border-white/60 dark:border-white/10 hover:bg-white/90 dark:hover:bg-slate-800/90 transition-all hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between min-h-[160px]">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full ${client.type === 'govt' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300' : 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300'}`}>
                          {client.type === 'govt' ? 'Government' : 'Private'}
                        </div>
                        <CheckCircle size={16} className="text-green-500/50 group-hover:text-green-500 transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {client.name}
                      </h3>
                      {searchQuery && (
                        <p className="text-[10px] text-gray-400 font-bold uppercase mt-2 tracking-widest">{client.category}</p>
                      )}
                    </div>
                    <div className="mt-6 flex items-center justify-between border-t border-gray-100 dark:border-white/5 pt-4">
                       <span className="text-[10px] text-gray-400 font-bold flex items-center gap-1">
                         <MapPin size={10} /> OCI Infrastructure
                       </span>
                       <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                         <ExternalLink size={14} className="text-blue-500" />
                       </div>
                    </div>
                  </div>
                )) : (
                  <div className="col-span-full text-center py-32 glass-card rounded-3xl border-dashed border-2 border-gray-200 dark:border-slate-700">
                    <Search size={64} className="mx-auto text-gray-300 dark:text-slate-700 mb-6" />
                    <p className="text-xl font-bold text-gray-500 dark:text-slate-400">No matching institutions found.</p>
                    <button onClick={() => {setSearchQuery(''); setSelectedCategory(null);}} className="mt-6 px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-colors shadow-lg">Clear All Filters</button>
                  </div>
                )}
              </div>

              {/* Load More Button inside Detail Tier */}
              {filteredClients.length > visibleCount && (
                <div className="mt-20 text-center">
                  <button 
                    onClick={handleLoadMore}
                    className="group relative inline-flex items-center gap-3 px-12 py-5 rounded-full glass-card bg-blue-600/10 dark:bg-blue-900/20 border-blue-200/50 dark:border-blue-700/30 text-blue-700 dark:text-blue-400 font-black hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all transform active:scale-95 shadow-2xl text-lg"
                  >
                    <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" /> 
                    Show {Math.min(10, filteredClients.length - visibleCount)} More Partners
                  </button>
                  <div className="mt-6 flex flex-col items-center gap-2">
                    <div className="w-48 h-1 bg-gray-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-500 transition-all duration-500" 
                        style={{ width: `${(visibleCount / filteredClients.length) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-500 font-bold uppercase tracking-tighter">
                      Showing {visibleCount} of {filteredClients.length} in this view
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    );
  };

  return (
    <div className="relative min-h-screen text-gray-800 font-sans overflow-x-hidden bg-slate-50 transition-colors duration-300">
      
      {/* Liquid Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="liquid-blob top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-400 rounded-full animate-blob opacity-30"></div>
        <div className="liquid-blob top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-400 rounded-full animate-blob animation-delay-2000 opacity-30"></div>
        <div className="liquid-blob bottom-[-20%] left-[20%] w-[600px] h-[600px] bg-indigo-300 rounded-full animate-blob animation-delay-4000 opacity-30"></div>
        <div className="liquid-blob top-[40%] right-[20%] w-[400px] h-[400px] bg-teal-300 rounded-full animate-blob animation-delay-1000 opacity-30"></div>
      </div>

      {fetchError && (
        <div className="bg-red-500 text-white text-center py-2 px-4 fixed w-full z-50 top-0 font-medium shadow-md">
          <span className="font-bold">Google Sheets Error:</span> {fetchError}
          <button onClick={() => setFetchError(null)} className="ml-4 underline opacity-80 hover:opacity-100">Dismiss</button>
        </div>
      )}

      {/* Navigation */}
      <nav className={`fixed w-full z-40 transition-all duration-300 glass-panel border-b-0 shadow-lg ${fetchError ? 'top-10' : 'top-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center relative">
            {/* Mobile menu button (left) */}
            <div className="md:hidden flex items-center gap-4 absolute left-0 z-10">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gray-700">{isMobileMenuOpen ? <X /> : <Menu />}</button>
            </div>
            
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer mx-auto md:mx-0" onClick={() => setView('home')}>
              <div className="glass-button p-2 rounded-xl bg-blue-600/90 text-white shadow-lg shadow-blue-500/20 hidden sm:block">
                <Monitor className="h-6 w-6" />
              </div>
              <span className="font-bold text-lg sm:text-xl tracking-tight text-gray-900">Oriental Computer <span className="text-blue-700">Inc.</span></span>
            </div>
            
            <div className="hidden md:flex space-x-6 items-center uppercase text-sm font-semibold tracking-wider">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-700 transition-colors">HOME</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-700 transition-colors">ABOUT US</button>
              <button onClick={() => {setView('clients'); setSelectedCategory(null);}} className={`transition-colors ${view === 'clients' ? 'text-orange-600' : 'text-gray-700 hover:text-orange-600'}`}>INDUSTRIES</button>
              <button onClick={() => scrollToSection('trending-labs')} className="text-gray-700 hover:text-blue-700 transition-colors">TRENDING LABS</button>
              <button onClick={() => scrollToSection('shop')} className="text-gray-700 hover:text-blue-700 transition-colors">OUR SHOP</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-700 transition-colors">CONTACT US</button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden glass-panel border-t border-white/30 absolute w-full shadow-2xl">
            <div className="px-4 pt-2 pb-6 space-y-2 uppercase text-sm font-bold tracking-wider">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-3 text-gray-700 hover:bg-white/40 rounded-lg">HOME</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-3 text-gray-700 hover:bg-white/40 rounded-lg">ABOUT US</button>
              <button onClick={() => {setView('clients'); setSelectedCategory(null); setIsMobileMenuOpen(false);}} className={`block w-full text-left px-3 py-3 rounded-lg ${view === 'clients' ? 'text-orange-600 bg-orange-50/50' : 'text-gray-700 hover:bg-white/40 hover:text-orange-600'}`}>INDUSTRIES</button>
              <button onClick={() => scrollToSection('trending-labs')} className="block w-full text-left px-3 py-3 text-gray-700 hover:bg-white/40 rounded-lg">TRENDING LABS</button>
              <button onClick={() => scrollToSection('shop')} className="block w-full text-left px-3 py-3 text-gray-700 hover:bg-white/40 rounded-lg">OUR SHOP</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-3 text-blue-700 bg-blue-50/50 rounded-lg">CONTACT US</button>
            </div>
          </div>
        )}
      </nav>

      <main className="min-h-screen">
        {view === 'home' ? renderHome() : renderClients()}
      </main>

      {/* Enhanced Contact Section */}
      <section id="contact" className="py-24 relative z-10 border-t border-gray-100 dark:border-white/10 bg-white/10 dark:bg-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">Regional Presence</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-8 font-medium">Headquartered in Jabalpur with active service operations across Central India and North India.</p>
              <div className="space-y-6">
                {[
                  { region: "Madhya Pradesh (HQ)", addr: "2436/1, Gandhi Nagar, NKP, Adhartal, JABALPUR- 482004", phone: "9425159663, 7999960066", color: "blue" },
                  { region: "Chhattisgarh Office", addr: "Plot No.- 26, Avanti Udyan Road, Maitri Kunj, Risali Bhillai, DURG- 490006", phone: "9300677547, 9993409163", color: "green" },
                  { region: "Uttar Pradesh Office", addr: "208/85 Muirabad, Allahabad, UP - 211002", phone: "9300677547", color: "purple" }
                ].map((off, idx) => (
                  <div key={idx} className="glass-card p-5 rounded-2xl flex items-start gap-4 hover:bg-white/60 dark:hover:bg-slate-800/60 transition-all border-white/40 dark:border-white/5 shadow-md">
                    <div className={`bg-${off.color}-100 dark:bg-${off.color}-900/40 p-3 rounded-xl text-${off.color}-600 dark:text-${off.color}-300 shadow-inner`}><MapPin size={24} /></div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-1">{off.region}</h4>
                      <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-1">{off.addr}</p>
                      <p className={`text-sm font-black text-${off.color}-600 dark:text-${off.color}-400`}>Mob: {off.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-card p-8 rounded-3xl shadow-2xl border border-white/60 dark:border-white/10">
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
          </div>
        </div>
      </section>

      <footer className="glass-dark text-gray-400 py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <span className="text-2xl font-bold text-white tracking-tight">Oriental Computer <span className="text-blue-500">Inc.</span></span>
              <p className="mt-2 text-sm max-w-sm text-gray-500">Green Computing & Digital Library Solutions for Educational and Healthcare Excellence.</p>
            </div>
            <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 text-sm font-medium">
              <div className="flex flex-col gap-2">
                <span className="text-white font-bold mb-2">Quick Links</span>
                <button onClick={() => setView('home')} className="hover:text-white text-left transition-colors">Home</button>
                <button onClick={() => setView('clients')} className="hover:text-white text-left transition-colors">Client Directory</button>
              </div>
              <div className="flex flex-col gap-2 text-left">
                <span className="text-white font-bold mb-2">Contact Info</span>
                <p>orientalcomputer@gmail.com</p>
                <p>Tel: +91 9425159663</p>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-gray-600 flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} Oriental Computer Inc. All rights reserved.</p>
            <div className="flex gap-6">
                <a href="#" className="hover:text-gray-400">Privacy Policy</a>
                <a href="http://www.orientalcomputer.in" className="hover:text-gray-400">Official Website</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;