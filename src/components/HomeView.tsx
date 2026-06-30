/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowRight, Sparkles, Droplet, ShieldCheck, Zap, BarChart, 
  ChevronRight, Users, Trophy, Layers, Calculator, MapPin, 
  Star, Quote, Heart, CheckCircle2 
} from 'lucide-react';
import { productsList, colorFamiliesList, blogPostsList } from '../data/paintsData';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onSelectProduct: (productId: string) => void;
  onRequestQuote: () => void;
}

export default function HomeView({ onNavigate, onSelectProduct, onRequestQuote }: HomeViewProps) {
  // Mini Estimator State
  const [calcWidth, setCalcWidth] = useState('');
  const [calcLength, setCalcLength] = useState('');
  const [calcResult, setCalcResult] = useState<number | null>(null);

  const calculateQuickEstimate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(calcWidth);
    const l = parseFloat(calcLength);
    if (w > 0 && l > 0) {
      // Assuming 10ft height, 4 walls, minus ~10% for doors/windows, 2 coats.
      const perimeter = (w + l) * 2;
      const totalWallArea = perimeter * 10;
      const paintableArea = totalWallArea * 0.9;
      const liters = paintableArea / 130; // 130 sqft per liter coverage
      setCalcResult(Math.ceil(liters * 10) / 10);
    }
  };

  const trendingColors = Object.values(colorFamiliesList)
    .flat()
    .filter(c => c.isTrending)
    .slice(0, 6);

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-[#0A3D91] to-slate-950 text-white py-24 px-4 sm:px-6 lg:px-8">
        {/* Subtle geometric overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#42A5F5]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#FF7A00]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-semibold uppercase tracking-wider text-[#42A5F5]">
              <Sparkles className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>Next-Gen Smart Nano-Coatings</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Coloring Tomorrow <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#42A5F5] via-[#FF7A00] to-yellow-300">
                with Pure Innovation
              </span>
            </h1>

            <p className="text-lg text-slate-300 max-w-xl leading-relaxed">
              Industrial-grade resins, ultra-washable interior emulsions, and self-cleaning exterior shields. Engineered to survive harsh conditions while elevating design aesthetics.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                id="hero-explore-catalog"
                onClick={() => onNavigate('products')}
                className="bg-gradient-to-r from-[#FF7A00] to-amber-500 hover:scale-[1.02] transition-transform text-white px-7 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wide shadow-lg shadow-[#FF7A00]/20 flex items-center space-x-2 cursor-pointer"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                id="hero-go-studio"
                onClick={() => onNavigate('color-studio')}
                className="bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/25 px-7 py-3.5 rounded-xl font-bold text-sm uppercase tracking-wide transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>AI Color Studio</span>
                <Droplet className="w-4 h-4 text-[#42A5F5]" />
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-white/10 max-w-md">
              <div>
                <span className="block text-2xl font-extrabold text-white">100%</span>
                <span className="text-xs text-slate-400 font-medium">Eco-friendly VOCs</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-white">10+</span>
                <span className="text-xs text-slate-400 font-medium">Years Warranty</span>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-white">1,200+</span>
                <span className="text-xs text-slate-400 font-medium">Dealers Global</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Block */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10 rotate-1 transform hover:rotate-0 transition-transform duration-500">
              <img 
                src="https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=700&q=80" 
                alt="Premium Painting Architectural Space" 
                className="w-full h-[450px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="text-[#FF7A00] text-xs font-bold uppercase tracking-widest">
                  Featured Project
                </span>
                <h4 className="text-white text-lg font-bold">
                  The Azure Villa Living Room
                </h4>
                <p className="text-slate-300 text-xs mt-1">
                  Coated exclusively in Sparktich Alabaster White &amp; Symphony Sky Emulsion
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CORPORATE CORE VALUE BENTO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-[#0A3D91] text-xs font-extrabold uppercase tracking-widest block">
            Why Architects Prefer Sparktich
          </span>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight sm:text-4xl">
            Engineering Chemical Excellence in Coatings
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Our polymers are constructed with molecular cross-linking matrices, delivering unparalleled wear barriers and ecological footprint standards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Advanced Stain Guard */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all relative group overflow-hidden">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-[#0A3D91] mb-6 group-hover:scale-110 transition-transform">
              <Droplet className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Teflon® Stain Barrier</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Provides superior washability. Active stain-guard prevents common liquid dyes (coffee, wine, crayon) from bonding, keeping your partitions pristine.
            </p>
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#0A3D91]/5 rounded-tl-full" />
          </div>

          {/* Card 2: Maximum Bio-Shield */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all relative group overflow-hidden">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-700 mb-6 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Anti-Bacterial Active Guard</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Inhibits 99.9% of bacteria, mold, and pathogens on contact. Ideal for hospitals, dining halls, and bedrooms, securing ultimate indoor safety.
            </p>
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-green-700/5 rounded-tl-full" />
          </div>

          {/* Card 3: Zero-VOC Breathability */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all relative group overflow-hidden">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-[#FF7A00] mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-3">Green VOC Certification</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Virtually odorless, non-toxic, and free of heavy metals. Meets stringent US Green Building Council and LEED certification baselines.
            </p>
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-[#FF7A00]/5 rounded-tl-full" />
          </div>

        </div>
      </section>

      {/* 3. QUICK AREA PAINT ESTIMATOR */}
      <section className="bg-slate-50 border-y border-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-1.5 bg-blue-100 text-[#0A3D91] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              <span>Smart Planning</span>
            </div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              Instantly Estimate Your Project Paint Needs
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Unsure how many cans of paint your master remodel or corporate build needs? Enter your primary wall parameters. Our system factors in standard 2-coat paint film densities and returns an estimated requirement.
            </p>
            <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-start space-x-3.5 max-w-md">
              <div className="text-[#FF7A00] font-bold text-base mt-0.5">ℹ</div>
              <p className="text-xs text-slate-500 leading-normal">
                Need specialized assistance regarding exterior crack-bridging putty or heavy automotive finishes? Jump to our AI Color Studio for a deep technical breakdown of coverage densities.
              </p>
            </div>
          </div>

          {/* Calculator widget */}
          <div className="lg:col-span-6">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-xl max-w-md mx-auto">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center space-x-2">
                <span>Room Volume Advisor</span>
              </h3>
              
              <form onSubmit={calculateQuickEstimate} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                      Room Width (ft)
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="e.g. 15"
                      value={calcWidth}
                      onChange={(e) => setCalcWidth(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-[#0A3D91]/20 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
                      Room Length (ft)
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      placeholder="e.g. 20"
                      value={calcLength}
                      onChange={(e) => setCalcLength(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:bg-white focus:ring-2 focus:ring-[#0A3D91]/20 focus:outline-none"
                    />
                  </div>
                </div>
                
                <button
                  type="submit"
                  id="btn-quick-estimate"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Calculate Cans Needed
                </button>
              </form>

              {calcResult !== null && (
                <div className="mt-6 p-4 bg-blue-50/70 border border-blue-100 rounded-xl text-center space-y-2 animate-in fade-in duration-200">
                  <span className="text-xs text-[#0A3D91] font-bold uppercase tracking-wider">
                    Recommended Volume (2 Coats)
                  </span>
                  <div className="text-4xl font-black text-[#0A3D91]">
                    {calcResult} <span className="text-lg font-normal text-slate-500">Liters</span>
                  </div>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto leading-normal">
                    Equivalent to about <strong>{Math.ceil(calcResult / 4)} standard 4-Liter buckets</strong> of Sparktich Royale luxury emulsion.
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* 4. FEATURED PRODUCTS COLLECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
          <div className="space-y-2">
            <span className="text-[#FF7A00] text-xs font-extrabold uppercase tracking-widest block">
              The Sparktich Lab Collection
            </span>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">
              Best-Selling Protective Architectural Solutions
            </h2>
          </div>
          <button
            onClick={() => onNavigate('products')}
            className="text-xs font-bold text-[#0A3D91] flex items-center space-x-1 hover:underline"
          >
            <span>View Full Product Directory</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {productsList.slice(0, 3).map((prod) => (
            <div 
              key={prod.id} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-blue-100 shadow-md hover:shadow-xl transition-all flex flex-col cursor-pointer group"
              onClick={() => onSelectProduct(prod.id)}
            >
              <div className="relative h-52 overflow-hidden bg-gray-100">
                <img 
                  src={prod.imageUrl} 
                  alt={prod.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#0A3D91] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border border-gray-200">
                  {prod.category}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-[#0A3D91] transition-colors">
                    {prod.name}
                  </h3>
                  <span className="text-xs font-medium text-slate-500 italic block mb-3">
                    {prod.tagline}
                  </span>
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
                    {prod.description}
                  </p>
                </div>
                
                <div className="border-t border-gray-50 pt-4 mt-4 flex justify-between items-center text-xs font-bold text-[#0A3D91]">
                  <span>Technical details</span>
                  <div className="flex items-center space-x-1">
                    <span>Explore Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE TRENDING COLOR FAMILY BENTO */}
      <section className="bg-slate-900 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-[#FF7A00] text-xs font-bold uppercase tracking-widest block">
                Seasonal Inspiration
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Curated Color Trends for Summer 2026
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed max-w-lg">
                Explore our handpicked palette recommendations, calculated by our creative interior consultants to create open, elegant, light-optimised spaces.
              </p>
            </div>
            
            <div className="flex justify-start lg:justify-end">
              <button
                onClick={() => onNavigate('color-studio')}
                className="bg-white text-slate-900 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Launch Live Color Studio
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {trendingColors.map((color) => (
              <div 
                key={color.code} 
                className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700/60 p-3 hover:translate-y-[-4px] transition-transform cursor-pointer"
                onClick={() => onNavigate('color-studio')}
              >
                <div 
                  className="w-full h-24 rounded-lg shadow-inner mb-3"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="space-y-1">
                  <span className="block text-xs font-bold text-white truncate">{color.name}</span>
                  <div className="flex justify-between items-center text-[10px] text-slate-400">
                    <span>{color.code}</span>
                    <span className="text-[#FF7A00] font-bold">★</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. PARTNER SIGN-UP / CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-tr from-[#0A3D91] to-[#42A5F5] rounded-3xl p-10 sm:p-16 relative overflow-hidden text-white shadow-xl shadow-[#0A3D91]/10">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-2xl space-y-6">
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
              Scale Your Paint Business <br />
              Become an Authorized Sparktich Partner
            </h2>
            <p className="text-slate-150 text-sm sm:text-base leading-relaxed">
              Unlock exclusive trade pricing tiers, real-time inventory synchronization tools, express shipping lanes, and premium physical color catalogs. Join a fast-growing network of over 1,200 suppliers.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                id="cta-join-dealer"
                onClick={() => onNavigate('portal-dealer')}
                className="bg-[#FF7A00] hover:bg-[#FF7A00]/90 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-orange-600/20 cursor-pointer"
              >
                Become a Sparktich Dealer
              </button>
              
              <button
                id="cta-contact-sales"
                onClick={() => onNavigate('contact')}
                className="bg-white/10 hover:bg-white/20 border border-white/25 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Contact Sales Support
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
