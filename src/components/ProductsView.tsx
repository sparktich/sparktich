/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Search, SlidersHorizontal, Droplets, Check, Download, ShoppingBag, 
  ChevronRight, Calendar, Ruler, FileText, ArrowLeft, Heart, Sparkles 
} from 'lucide-react';
import { Product } from '../types';
import { productsList } from '../data/paintsData';

interface ProductsViewProps {
  selectedProductId: string | null;
  onSelectProduct: (productId: string | null) => void;
  onAddToWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
}

export default function ProductsView({ 
  selectedProductId, 
  onSelectProduct, 
  onAddToWishlist,
  isInWishlist
}: ProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(productsList);

  // Detail View Calculator State
  const [calcSqft, setCalcSqft] = useState('500');
  const [calcCoats, setCalcCoats] = useState(2);
  const [calcResultLiters, setCalcResultLiters] = useState(0);
  const [calcResultCost, setCalcResultCost] = useState(0);

  const categories = ['All', 'Interior Paints', 'Exterior Paints', 'Waterproofing', 'Floor Coatings', 'Wood Finishes'];

  // Sync products list with filters
  useEffect(() => {
    let result = productsList;
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.tagline.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );
    }
    setFilteredProducts(result);
  }, [selectedCategory, searchQuery]);

  // Recalculate detail paint requirement when inputs or selected product change
  const activeProduct = productsList.find(p => p.id === selectedProductId) || null;

  useEffect(() => {
    if (activeProduct) {
      const sqft = parseFloat(calcSqft) || 0;
      // standard coverage parsing (e.g. "140-160 sq.ft per litre for 2 coats")
      // We will assume 130 sq.ft/L for 2 coats as benchmark, divided/multiplied properly
      let coveragePerLiterOneCoat = 260; // default standard
      if (activeProduct.id.includes('waterproof')) {
        coveragePerLiterOneCoat = 30; // low coverage rubber membrane
      } else if (activeProduct.id.includes('epoxy')) {
        coveragePerLiterOneCoat = 90;
      } else if (activeProduct.id.includes('wood')) {
        coveragePerLiterOneCoat = 130;
      }
      
      const litersNeeded = (sqft / coveragePerLiterOneCoat) * calcCoats;
      const roundedLiters = Math.ceil(litersNeeded * 10) / 10;
      setCalcResultLiters(roundedLiters);
      setCalcResultCost(Math.round(roundedLiters * activeProduct.pricePerLiter * 100) / 100);
    }
  }, [calcSqft, calcCoats, activeProduct]);

  const [downloadSuccessMsg, setDownloadSuccessMsg] = useState('');
  const handleDownload = (type: string, name: string) => {
    setDownloadSuccessMsg(`✓ Initiated secure download of ${name} ${type}.`);
    setTimeout(() => setDownloadSuccessMsg(''), 4000);
  };

  const handleApplyQuoteRequest = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for requesting an enterprise quote for ${activeProduct?.name}. A Sparco industrial representative will contact you in under 4 business hours.`);
  };

  // ----------------------------------------------------
  // RENDER PRODUCT DETAIL OVERLAY
  // ----------------------------------------------------
  if (activeProduct) {
    const favorite = isInWishlist(activeProduct.id);
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 animate-in fade-in duration-350">
        
        {/* Back button */}
        <button 
          onClick={() => onSelectProduct(null)}
          className="inline-flex items-center space-x-2 text-sm font-bold text-[#0A3D91] hover:underline mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Product Directory</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Gallery Block (Left Column) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-lg bg-gray-50">
              <img 
                src={activeProduct.imageUrl} 
                alt={activeProduct.name} 
                className="w-full h-96 object-cover"
                referrerPolicy="no-referrer"
              />
              <button 
                onClick={() => onAddToWishlist(activeProduct.id)}
                className={`absolute top-4 right-4 p-3 rounded-full shadow-md backdrop-blur-sm border transition-colors cursor-pointer ${
                  favorite ? 'bg-red-50 border-red-100 text-red-600' : 'bg-white/80 border-gray-150 text-gray-500 hover:text-red-500'
                }`}
                title="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${favorite ? 'fill-red-600' : ''}`} />
              </button>
            </div>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                <span className="block text-[10px] uppercase font-extrabold text-slate-400">Drying profile</span>
                <span className="block text-xs font-bold text-slate-800 mt-1">{activeProduct.dryingTime}</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                <span className="block text-[10px] uppercase font-extrabold text-slate-400">Yield benchmark</span>
                <span className="block text-xs font-bold text-slate-800 mt-1">{activeProduct.coverage}</span>
              </div>
            </div>

            {/* Downloads bar */}
            <div className="bg-slate-900 text-white p-6 rounded-2xl space-y-4">
              <h4 className="text-sm font-bold tracking-wider uppercase text-slate-300">Technical Datasheets</h4>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => handleDownload('TDS', activeProduct.name)}
                  className="bg-slate-850 hover:bg-slate-800 text-xs py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 font-semibold text-slate-250 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download TDS</span>
                </button>
                <button 
                  onClick={() => handleDownload('SDS', activeProduct.name)}
                  className="bg-slate-850 hover:bg-slate-800 text-xs py-2 px-3 rounded-lg flex items-center justify-center space-x-1.5 font-semibold text-slate-250 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download SDS</span>
                </button>
              </div>
              {downloadSuccessMsg && (
                <div className="bg-green-950/40 text-green-300 text-xs p-2 rounded border border-green-800 text-center animate-in fade-in duration-200">
                  {downloadSuccessMsg}
                </div>
              )}
            </div>
          </div>

          {/* Description & Interactive Calculator (Right Column) */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <span className="text-[#0A3D91] text-xs font-bold uppercase tracking-widest bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">
                {activeProduct.category}
              </span>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-3">{activeProduct.name}</h1>
              <p className="text-base font-medium text-slate-500 italic mt-1">{activeProduct.tagline}</p>
              <p className="text-slate-650 text-sm leading-relaxed mt-4">{activeProduct.description}</p>
            </div>

            {/* Features & Benefits Tabs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-widest">Key Features</h4>
                <ul className="space-y-1.5">
                  {activeProduct.features.map((f, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-slate-700">
                      <span className="text-blue-600 font-bold shrink-0 mt-0.5">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-widest">Primary Benefits</h4>
                <ul className="space-y-1.5">
                  {activeProduct.benefits.map((b, i) => (
                    <li key={i} className="flex items-start space-x-2 text-xs text-slate-700">
                      <span className="text-green-600 font-bold shrink-0 mt-0.5">★</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* INTERACTIVE COVERAGE CALCULATOR */}
            <div className="bg-[#0A3D91]/5 border border-[#0A3D91]/15 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center space-x-2 text-[#0A3D91]">
                <Ruler className="w-5 h-5 text-[#FF7A00]" />
                <h3 className="text-base font-black">Interactive Yield &amp; Budget Calculator</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                    Enter Total Surface Area (Sq.Ft)
                  </label>
                  <input
                    type="number"
                    value={calcSqft}
                    onChange={(e) => setCalcSqft(e.target.value)}
                    className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2">
                    Select Target Coats
                  </label>
                  <div className="flex space-x-2 bg-white p-1 rounded-xl border border-gray-200">
                    <button
                      onClick={() => setCalcCoats(1)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        calcCoats === 1 ? 'bg-[#0A3D91] text-white' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      1 Coat
                    </button>
                    <button
                      onClick={() => setCalcCoats(2)}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        calcCoats === 2 ? 'bg-[#0A3D91] text-white' : 'text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      2 Coats
                    </button>
                  </div>
                </div>
              </div>

              {/* Estimate results */}
              <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-150 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Estimated Paint Required
                  </span>
                  <div className="text-3xl font-black text-[#0A3D91] mt-0.5">
                    {calcResultLiters} <span className="text-sm font-medium text-slate-500">Liters</span>
                  </div>
                </div>
                <div className="h-px w-full sm:h-10 sm:w-px bg-gray-200" />
                <div className="text-center sm:text-right">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Approximate Retail Value
                  </span>
                  <div className="text-3xl font-black text-green-700 mt-0.5">
                    ${calcResultCost} <span className="text-xs font-medium text-slate-500">USD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Surface preparation notes */}
            <div className="bg-slate-50 p-6 rounded-xl border border-gray-100 space-y-2 text-xs">
              <h5 className="font-bold text-slate-800 uppercase tracking-wider">Surface Preparation Advice</h5>
              <p className="text-slate-600 leading-relaxed">{activeProduct.surfacePrep}</p>
              <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5 font-bold text-slate-700">
                <span>Recommended Primer: <span className="text-[#0A3D91]">{activeProduct.recommendedPrimer}</span></span>
                <span>Sizes Available: <span className="text-[#FF7A00]">{activeProduct.sizes.join(', ')}</span></span>
              </div>
            </div>

          </div>

        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // RENDER DIRECTORY LIST
  // ----------------------------------------------------
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-12 animate-in fade-in duration-200">
      
      {/* Search and Category Filter Banner */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-blue-950/40 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#42A5F5]">Sparco Coatings Catalog</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-none">
            Architectural, Waterproofing &amp; Heavy Industrial Finishes
          </h1>
          <p className="text-slate-300 text-sm max-w-lg leading-relaxed">
            Specify professional grade formulations with proven solid content profiles. Use the quick filter tabs below to navigate our interior, exterior, and heavy industrial catalogs.
          </p>

          {/* Search bar */}
          <div className="flex bg-white/10 backdrop-blur-md rounded-xl p-1 border border-white/20 max-w-md shadow-lg">
            <div className="flex items-center justify-center pl-3 text-slate-400">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products by features, taglines, or technology..."
              className="w-full bg-transparent border-none text-xs text-white focus:outline-none px-3 py-2.5"
            />
          </div>
        </div>
      </section>

      {/* Category selector */}
      <div className="flex flex-wrap gap-2 pb-2 border-b border-gray-100">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`cat-btn-${cat.toLowerCase().replace(' ', '-')}`}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#0A3D91] text-white shadow-sm shadow-[#0A3D91]/10'
                : 'bg-gray-50 text-slate-600 hover:bg-gray-100 border border-gray-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredProducts.map((prod) => {
          const isFav = isInWishlist(prod.id);
          return (
            <div 
              key={prod.id} 
              className="bg-white border border-gray-150 hover:border-blue-150 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between cursor-pointer group"
              onClick={() => onSelectProduct(prod.id)}
            >
              <div className="relative h-48 bg-gray-50 overflow-hidden">
                <img 
                  src={prod.imageUrl} 
                  alt={prod.name} 
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform"
                  referrerPolicy="no-referrer"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToWishlist(prod.id);
                  }}
                  className={`absolute top-3 right-3 p-2.5 rounded-full shadow-md backdrop-blur-sm transition-colors border cursor-pointer ${
                    isFav ? 'bg-red-50 border-red-100 text-red-600' : 'bg-white/85 border-gray-150 text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-red-600' : ''}`} />
                </button>
                <span className="absolute bottom-3 left-3 bg-slate-900/80 text-white text-[9px] font-bold uppercase px-2.5 py-1 rounded-md tracking-wider">
                  {prod.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-gray-900 text-base mb-1 group-hover:text-[#0A3D91] transition-colors">
                    {prod.name}
                  </h3>
                  <span className="text-[11px] italic font-medium text-slate-400 block mb-2">{prod.tagline}</span>
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-3 mb-4">
                    {prod.description}
                  </p>
                </div>

                <div className="border-t border-gray-50 pt-4 mt-4 flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-900">
                    ${prod.pricePerLiter} <span className="text-[10px] font-medium text-slate-400">/ Liter</span>
                  </span>
                  <div className="flex items-center space-x-1 font-bold text-[#0A3D91]">
                    <span>View Specifications</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {filteredProducts.length === 0 && (
          <div className="col-span-full py-16 text-center space-y-2">
            <span className="text-3xl">🔍</span>
            <h4 className="text-base font-bold text-slate-700">No matching coatings found</h4>
            <p className="text-xs text-slate-400">Try loosening your keyword filters or switching category tabs.</p>
          </div>
        )}
      </div>

    </div>
  );
}
