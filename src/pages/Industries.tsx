import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowLeft, Building2, School, Plus, ShieldCheck, HardHat, GraduationCap, TrainFront, ExternalLink, ArrowRight, CheckCircle, MapPin } from 'lucide-react';
import { fetchPublicSheetCsv } from '@/services/google';

interface ClientEntry {
  name: string;
  category: string;
  type: string;
}

const IndustriesPage: React.FC = () => {
  const [allClients, setAllClients] = useState<ClientEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(10);

  useEffect(() => {
    const sheetUrl = import.meta.env.VITE_GOOGLE_SHEET_URL;
    if (sheetUrl) {
      fetchPublicSheetCsv(sheetUrl)
        .then(rows => {
          if (rows.length > 1) {
            const header = rows[0].map(h => h.replace(/"/g, '').trim().toLowerCase());
            const nameIdx = header.indexOf('name');
            const catIdx = header.indexOf('category');
            const typeIdx = header.indexOf('type');
            const clients = rows.slice(1)
              .filter(row => row.length > Math.max(nameIdx, catIdx, typeIdx))
              .map(row => ({
                name: row[nameIdx]?.replace(/"/g, '').trim() || '',
                category: row[catIdx]?.replace(/"/g, '').trim() || '',
                type: row[typeIdx]?.replace(/"/g, '').trim() || 'govt',
              }))
              .filter(c => c.name);
            setAllClients(clients);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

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

  const isDetailView = selectedCategory || searchQuery;
  const handleLoadMore = () => setVisibleCount(prev => prev + 10);

  if (loading) {
    return (
      <section className="pt-32 pb-24 relative z-10 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-500 dark:text-gray-400 font-medium">Loading client data from Google Sheets...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-24 relative z-10 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          {selectedCategory ? (
            <button
              onClick={() => { setSelectedCategory(null); setSearchQuery(''); }}
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 font-bold transition-colors group"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              Back to Sectors
            </button>
          ) : (
            <Link to="/" className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 font-bold transition-colors group">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
          )}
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
              placeholder={`Search across all ${allClients.length}+ institutions...`}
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
          /* Category Tier */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryCards.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => { setSelectedCategory(cat.name); setVisibleCount(10); }}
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
          /* Detail Tier */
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
                    <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${(visibleCount / filteredClients.length) * 100}%` }}></div>
                  </div>
                  <p className="text-sm text-gray-500 font-bold uppercase tracking-tighter">
                    Showing {Math.min(visibleCount, filteredClients.length)} of {filteredClients.length} in this view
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

export default IndustriesPage;
