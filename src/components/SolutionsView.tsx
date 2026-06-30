/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Shield, Sparkles, Building, Waves, Tractor, Hammer, ChevronRight, HardHat, HeartHandshake } from 'lucide-react';

interface SolutionItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  tagline: string;
  benefits: string[];
  recommendedProduct: string;
  description: string;
}

export default function SolutionsView() {
  const [activeSol, setActiveSol] = useState('residential');

  const solutions: SolutionItem[] = [
    {
      id: 'residential',
      title: 'Residential & Housing Communities',
      icon: <Building className="w-5 h-5" />,
      tagline: 'Safe, premium family living spaces',
      description: 'Custom formulations designed for premium homes, condos, and large residential high-rises. Focuses on low VOC, stain-repellent, high-washability interior finishes, and moisture/crack-bridging exterior coatings.',
      benefits: ['99.9% anti-microbial hygiene protection', 'Active stain release technology', 'Stretches with building temperature expansions', 'Backed by 10-12 year home warranties'],
      recommendedProduct: 'Sparktich Royale Luxury Emulsion'
    },
    {
      id: 'commercial',
      title: 'Commercial Facilities & Retail Parks',
      icon: <Sparkles className="w-5 h-5" />,
      tagline: 'High-traffic retail and office excellence',
      description: 'Engineered to withstand heavy crowd traffic, continuous mechanical scrubbing, and demanding retail corporate design styles. Offers beautiful scuff-resistant finishes that retain saturation over decades.',
      benefits: ['High scrub resistance rating (Class 1)', 'Low maintenance satin glazes', 'Fast-drying formulas for overnight paint schedules', 'Flame-retardant formulation properties'],
      recommendedProduct: 'Sparktich Acrylic Commercial Satin'
    },
    {
      id: 'industrial',
      title: 'Heavy Industry & Warehousing',
      icon: <Hammer className="w-5 h-5" />,
      tagline: 'Aggressive impact and chemical armor',
      description: 'Two-component solvent-free epoxy systems, polyurethane coats, and chemical protection linings designed for forklift transit floors, clean pharmaceutical labs, and petrochemical plants.',
      benefits: ['Excellent forklift abrasion resistance', 'Seamless easy-clean antibacterial surfaces', 'HACCP food grade compliant', 'Resists solvent spills, oils, and strong acids'],
      recommendedProduct: 'Sparktich PolyShield Epoxy Floor System'
    },
    {
      id: 'marine',
      title: 'Marine & Offshore Infrastructures',
      icon: <Waves className="w-5 h-5" />,
      tagline: 'Resisting extreme salinity and moisture',
      description: 'Advanced anti-fouling coatings and corrosion-resistant protective primers. Delivers vital moisture barrier protection for marine vessels, steel docks, offshore drilling rigs, and heavy coastal structures.',
      benefits: ['Anti-fouling properties block organic growth', 'Outstanding saltwater splash endurance', 'Cathodic protection characteristics', 'High build formulation builds extreme mil barrier thickness'],
      recommendedProduct: 'Sparktich Marine Epoxy Guard'
    },
    {
      id: 'agriculture',
      title: 'Agricultural Silos & Equipment',
      icon: <Tractor className="w-5 h-5" />,
      tagline: 'Securing grain storage and heavy machinery',
      description: 'Non-toxic protective linings and UV-locked tractor finishes. Safe for direct food/grain storage contact, while protecting raw metallic steel sheets from rust, moisture condensations, and organic acid corrosion.',
      benefits: ['Food contact certified liners', 'High UV-block prevents metal panel heat build-up', 'Tough high-flex coat resists mechanical dents', 'Simple farm spray or roller application options'],
      recommendedProduct: 'Sparktich AgroShield Polyurethane'
    }
  ];

  const currentSol = solutions.find(s => s.id === activeSol) || solutions[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#0A3D91] text-xs font-extrabold uppercase tracking-widest bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full inline-flex items-center space-x-1">
          <Shield className="w-3.5 h-3.5 text-[#FF7A00]" />
          <span>Architectural Specifications</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Paints &amp; Barrier Solutions by Industry
        </h1>
        <p className="text-slate-655 text-sm leading-relaxed">
          Select your market sector to explore custom-specified coating solutions, performance data, and chemistry models optimized for specific environmental demands.
        </p>
      </section>

      {/* Tabs Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Sidebar Tabs (3 Cols) */}
        <div className="lg:col-span-4 space-y-3">
          <span className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wider mb-2">
            Select Your Market Sector
          </span>
          {solutions.map((sol) => (
            <button
              key={sol.id}
              onClick={() => setActiveSol(sol.id)}
              className={`w-full text-left p-4 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                activeSol === sol.id
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                  : 'bg-white border-gray-200 text-slate-650 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${activeSol === sol.id ? 'bg-[#FF7A00]' : 'bg-gray-100 text-[#0A3D91]'}`}>
                  {sol.icon}
                </div>
                <div>
                  <span className="block text-xs font-bold tracking-tight">{sol.title}</span>
                  <span className={`block text-[10px] ${activeSol === sol.id ? 'text-slate-300' : 'text-slate-400'}`}>
                    {sol.tagline}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
          ))}
        </div>

        {/* Details Display (8 Cols) */}
        <div className="lg:col-span-8 bg-white p-8 rounded-2xl border border-gray-150 shadow-sm space-y-8 animate-in slide-in-from-right-4 duration-300">
          <div>
            <span className="text-[#0A3D91] text-xs font-extrabold uppercase tracking-widest block mb-2">
              Sparktich Certified Specifications
            </span>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {currentSol.title}
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed mt-3">
              {currentSol.description}
            </p>
          </div>

          {/* Benefits Bullet Grid */}
          <div className="space-y-4 border-t border-gray-100 pt-6">
            <h4 className="text-xs font-extrabold uppercase text-slate-400 tracking-widest">
              Performance Characteristics
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentSol.benefits.map((ben, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700">
                  <div className="w-5 h-5 rounded-full bg-blue-50 text-[#0A3D91] flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <span>{ben}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core recommended paint system */}
          <div className="bg-slate-50 p-5 rounded-xl border border-gray-150 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <span className="text-[10px] uppercase font-extrabold text-slate-400 block">
                Primary Paint System Specified
              </span>
              <span className="text-sm font-extrabold text-slate-900 block">
                {currentSol.recommendedProduct}
              </span>
            </div>
            <span className="text-xs font-bold text-[#0A3D91] bg-white border border-gray-200 py-2 px-4 rounded-xl flex items-center space-x-1 shadow-sm">
              <HardHat className="w-3.5 h-3.5 text-[#FF7A00]" />
              <span>Full system details in directory</span>
            </span>
          </div>

        </div>

      </div>

    </div>
  );
}
