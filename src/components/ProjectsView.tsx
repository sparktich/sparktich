/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Image, Check, ChevronRight, MapPin, Calendar, Sliders } from 'lucide-react';
import { projectCasesList } from '../data/paintsData';

export default function ProjectsView() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 percentage
  const [activeProjectCaseId, setActiveProjectCaseId] = useState('p-case-1');

  const categories = ['All', 'Commercial', 'Residential'];

  const filteredCases = selectedCategory === 'All'
    ? projectCasesList
    : projectCasesList.filter(c => c.category === selectedCategory);

  const activeCase = projectCasesList.find(c => c.id === activeProjectCaseId) || projectCasesList[0];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(parseFloat(e.target.value));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16 animate-in fade-in duration-200">
      
      {/* Page Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#0A3D91] text-xs font-extrabold uppercase tracking-widest bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full inline-flex items-center space-x-1">
          <Image className="w-3.5 h-3.5 text-[#FF7A00]" />
          <span>Case Studies Portfolio</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Sparktich Completed Projects Showcase
        </h1>
        <p className="text-slate-650 text-sm leading-relaxed">
          See the tangible difference. Adjust the interactive slider below on our landmark projects to compare the weathered pre-coated surface with our finished state.
        </p>
      </section>

      {/* BEFORE / AFTER INTERACTIVE SLIDER CONTAINER */}
      {activeCase && (
        <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-850 shadow-xl space-y-8">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-xs font-extrabold text-[#FF7A00] uppercase tracking-widest block">
                Project Showcase ({activeCase.category})
              </span>
              <h2 className="text-2xl font-black text-white mt-1">
                {activeCase.title}
              </h2>
              <div className="flex items-center space-x-4 text-xs text-slate-400 mt-2">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{activeCase.location}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Completed in {activeCase.year}</span>
                </span>
              </div>
            </div>

            <div className="text-xs text-slate-400 max-w-sm leading-relaxed bg-slate-850 p-4 rounded-xl border border-slate-800">
              {activeCase.description}
            </div>
          </div>

          {/* Interactive Split Screen View */}
          <div className="relative aspect-[16/9] w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border border-slate-800 select-none">
            
            {/* "After" Image (Underlay - Full width) */}
            <img 
              src={activeCase.afterImage} 
              alt="Sparktich Finished After Paint" 
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute right-4 bottom-4 bg-slate-950/80 text-white text-[10px] font-bold px-3 py-1.5 rounded-md border border-slate-800 z-10 uppercase tracking-widest">
              After: Sparktich Shield System
            </div>

            {/* "Before" Image (Overlay - Clipped width) */}
            <div 
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img 
                src={activeCase.beforeImage} 
                alt="Weathered Before Paint" 
                className="absolute inset-0 w-full h-[100%] max-w-none object-cover pointer-events-none"
                style={{ width: '100%', height: '100%' }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute left-4 bottom-4 bg-red-950/80 text-red-300 text-[10px] font-bold px-3 py-1.5 rounded-md border border-red-900/40 z-10 uppercase tracking-widest">
                Before: Weathered Plaster
              </div>
            </div>

            {/* Visual Split Line & Slider Handle */}
            <div 
              className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-20 flex items-center justify-center shadow-xl"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute w-8 h-8 rounded-full bg-white text-slate-900 border-2 border-slate-900 shadow-lg flex items-center justify-center font-black text-xs select-none">
                ↔
              </div>
            </div>

            {/* Transparent input slider laid over the image for perfect mouse/touch manipulation */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              step="0.1"
              value={sliderPosition} 
              onChange={handleSliderChange}
              className="absolute inset-0 opacity-0 w-full h-full cursor-ew-resize z-30"
              id="slider-range-input"
            />

          </div>

          <div className="text-center text-xs text-slate-400">
            💡 Drag the screen divider above from left to right to compare weather resistance performance.
          </div>

        </section>
      )}

      {/* PROJECT SELECTION GRID */}
      <section className="space-y-6">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 border-b border-gray-150 pb-4">
          <div>
            <span className="text-[#0A3D91] text-xs font-bold uppercase tracking-widest block">Project Database</span>
            <h3 className="text-lg font-black text-slate-900">Explore Completed Case Files</h3>
          </div>

          {/* Filters */}
          <div className="flex space-x-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0A3D91] text-white'
                    : 'bg-gray-50 text-slate-600 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Small selector grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCases.map((cs) => (
            <div 
              key={cs.id}
              onClick={() => {
                setActiveProjectCaseId(cs.id);
                // scroll to visualizer or scroll smoothly
                const el = document.getElementById('slider-range-input');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 items-center ${
                activeProjectCaseId === cs.id
                  ? 'bg-blue-50/70 border-[#0A3D91]'
                  : 'bg-white border-gray-200 hover:bg-slate-50'
              }`}
            >
              <img 
                src={cs.afterImage} 
                alt={cs.title} 
                className="w-16 h-16 rounded-lg object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-[10px] font-extrabold text-[#FF7A00] uppercase tracking-widest block">
                  {cs.category} • Completed
                </span>
                <h4 className="text-sm font-bold text-slate-900 leading-tight">
                  {cs.title}
                </h4>
                <p className="text-xs text-slate-400 mt-1 truncate max-w-xs sm:max-w-md">
                  {cs.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </section>

    </div>
  );
}
