/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

// Core views
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ProductsView from './components/ProductsView';
import ColorStudioView from './components/ColorStudioView';
import SolutionsView from './components/SolutionsView';
import ProjectsView from './components/ProjectsView';
import CareersView from './components/CareersView';
import NewsView from './components/NewsView';
import DownloadsView from './components/DownloadsView';
import ContactView from './components/ContactView';
import PortalsView from './components/PortalsView';

import { X, Send, CheckCircle2, ShieldCheck, Mail, Info } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Global Wishlist & Saved Colors state
  const [wishlist, setWishlist] = useState<string[]>(['sparktich-royale-luxury', 'sparktich-all-rounder']);
  const [savedColors, setSavedColors] = useState<string[]>(['#0A3D91', '#FF7A00']);

  // Quote Modal state
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteName, setQuoteName] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quoteProduct, setQuoteProduct] = useState('Sparktich Royale Silk Plastic Emulsion');
  const [quoteSqft, setQuoteSqft] = useState('1000');
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Sync scroll to top on navigation
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView, selectedProductId]);

  const handleNavigate = (view: string) => {
    if (view === 'products') {
      setSelectedProductId(null); // clear detail state when going back to directory list
    }
    setCurrentView(view);
  };

  const handleSelectProductFromExterior = (productId: string | null) => {
    setSelectedProductId(productId);
    setCurrentView('products');
  };

  // Curated lists toggle
  const handleToggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist(prev => prev.filter(id => id !== productId));
  };

  const handleSaveColor = (hex: string) => {
    setSavedColors(prev => 
      prev.includes(hex) 
        ? prev.filter(h => h !== hex) 
        : [...prev, hex]
    );
  };

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSubmitted(true);
    setTimeout(() => {
      // auto close in 5 seconds
      setTimeout(() => {
        setIsQuoteModalOpen(false);
        setQuoteSubmitted(false);
        setQuoteName('');
        setQuoteEmail('');
        setQuoteSqft('1000');
      }, 4000);
    }, 50);
  };

  // Render correct body based on active view routing
  const renderBodyContent = () => {
    // Portals routing checks
    if (currentView === 'portal-customer') {
      return (
        <PortalsView 
          initialMode="customer" 
          savedColors={savedColors}
          wishlist={wishlist}
          onRemoveFromWishlist={handleRemoveFromWishlist}
        />
      );
    }
    if (currentView === 'portal-dealer') {
      return (
        <PortalsView 
          initialMode="dealer" 
          savedColors={savedColors}
          wishlist={wishlist}
          onRemoveFromWishlist={handleRemoveFromWishlist}
        />
      );
    }
    if (currentView === 'portal-admin') {
      return (
        <PortalsView 
          initialMode="admin" 
          savedColors={savedColors}
          wishlist={wishlist}
          onRemoveFromWishlist={handleRemoveFromWishlist}
        />
      );
    }

    switch (currentView) {
      case 'home':
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onSelectProduct={handleSelectProductFromExterior}
            onRequestQuote={() => setIsQuoteModalOpen(true)}
          />
        );
      case 'about':
        return <AboutView />;
      case 'products':
        return (
          <ProductsView 
            selectedProductId={selectedProductId}
            onSelectProduct={setSelectedProductId}
            onAddToWishlist={handleToggleWishlist}
            isInWishlist={(id) => wishlist.includes(id)}
          />
        );
      case 'color-studio':
        return (
          <ColorStudioView 
            onSaveColor={handleSaveColor}
            isSavedColor={(hex) => savedColors.includes(hex)}
          />
        );
      case 'solutions':
        return <SolutionsView />;
      case 'projects':
        return <ProjectsView />;
      case 'careers':
        return <CareersView />;
      case 'news':
        return <NewsView />;
      case 'downloads':
        return <DownloadsView />;
      case 'contact':
        return <ContactView />;
      default:
        return (
          <HomeView 
            onNavigate={handleNavigate} 
            onSelectProduct={handleSelectProductFromExterior} 
            onRequestQuote={() => setIsQuoteModalOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-[#0A3D91] selection:text-white" id="main-app-container">
      
      {/* 1. Header Sticky bar */}
      <Header 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        onRequestQuote={() => setIsQuoteModalOpen(true)} 
      />

      {/* 2. Main Page Dynamic Canvas */}
      <main className="flex-grow pt-10 pb-16">
        {renderBodyContent()}
      </main>

      {/* 3. Corporate Legal Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* 4. GLOBAL REQUEST QUOTE MODAL */}
      {isQuoteModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-gray-150 shadow-2xl relative space-y-6 animate-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setIsQuoteModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 p-1.5 hover:bg-slate-50 rounded-xl cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {quoteSubmitted ? (
              <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-lg font-black text-slate-900">Quote Estimate Generated!</h4>
                  <p className="text-xs text-slate-500 leading-normal max-w-sm mx-auto">
                    Thank you <strong>{quoteName}</strong>. Our custom paint volume matrix estimated a need for roughly <strong>{Math.ceil(parseFloat(quoteSqft || '1000') / 120)} Liters</strong> of coating formulation.
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-gray-150 text-xs text-left max-w-xs mx-auto">
                  <span className="font-extrabold uppercase text-[10px] text-slate-400 block mb-1">Specification Receipt</span>
                  <div className="space-y-1 text-slate-700">
                    <div>Product: <strong className="text-slate-900">{quoteProduct}</strong></div>
                    <div>Target Area: <strong>{quoteSqft} Sq.Ft</strong></div>
                    <div>Corporate Dispatch Ref: <span className="font-mono font-bold text-[#0A3D91]">QT-{Math.floor(Math.random() * 90000) + 10000}</span></div>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400">
                  A regional representative was automatically dispatched to email your firm a commercial invoice in under 4 operating hours.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#FF7A00] block">Corporate bidding channel</span>
                  <h3 className="text-xl font-black text-slate-900 mt-1">Request Enterprise Formulation Estimate</h3>
                  <p className="text-xs text-slate-400">Specify your structural area sizes to get immediate paint yield calculations.</p>
                </div>

                <div className="h-px bg-gray-100" />

                <form onSubmit={handleQuoteSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Contact Name</label>
                      <input 
                        type="text" 
                        required 
                        value={quoteName}
                        onChange={(e) => setQuoteName(e.target.value)}
                        placeholder="e.g. Liam Sterling"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Corporate Email</label>
                      <input 
                        type="email" 
                        required 
                        value={quoteEmail}
                        onChange={(e) => setQuoteEmail(e.target.value)}
                        placeholder="lsterling@sterlingbuild.com"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Selected Coating System</label>
                      <select 
                        value={quoteProduct}
                        onChange={(e) => setQuoteProduct(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-2.5 py-2.5 text-xs focus:bg-white focus:outline-none"
                      >
                        <option value="Sparktich All Rounder Matt Emulsion">All Rounder Matt Emulsion</option>
                        <option value="Sparktich Weather Shield Protection">Weather Shield Protection</option>
                        <option value="Sparktich Royale Silk Plastic Emulsion">Royale Silk Plastic Emulsion</option>
                        <option value="Sparktich Super Gloss Synthetic Enamel">Super Gloss Synthetic Enamel</option>
                        <option value="Sparktich AquaShield Elastomeric Waterproofing">AquaShield Elastomeric Waterproofing</option>
                        <option value="Sparktich PolyShield Industrial Floor Epoxy">PolyShield Industrial Floor Epoxy</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Surface Area Target (Sq.Ft)</label>
                      <input 
                        type="number" 
                        required 
                        value={quoteSqft}
                        onChange={(e) => setQuoteSqft(e.target.value)}
                        placeholder="e.g. 2000"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/15"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#0A3D91] hover:bg-[#0A3D91]/95 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 cursor-pointer shadow-md shadow-[#0A3D91]/10"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Specification Request</span>
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
