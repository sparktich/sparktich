/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, Palette, Check, RefreshCw, Copy, Heart, Share2, 
  Paintbrush, Layers, Info, HelpCircle, ArrowRight 
} from 'lucide-react';
import { colorFamiliesList } from '../data/paintsData';

interface ColorStudioViewProps {
  onSaveColor: (hex: string) => void;
  isSavedColor: (hex: string) => boolean;
}

interface AICoResult {
  themeName: string;
  vibeDescription: string;
  primaryColor: { hex: string; name: string; rationale: string };
  secondaryColor: { hex: string; name: string; rationale: string };
  accentColor: { hex: string; name: string; rationale: string };
  supportingNeutrals: { hex: string; name: string; rationale: string }[];
  isLocalFallback?: boolean;
}

export default function ColorStudioView({ onSaveColor, isSavedColor }: ColorStudioViewProps) {
  // AI Recommendation Engine State
  const [prompt, setPrompt] = useState('A bright and airy scandinavian living room with warm wooden details');
  const [selectedFamily, setSelectedFamily] = useState('');
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiResult, setAiResult] = useState<AICoResult | null>({
    themeName: 'Nordic Sunbeam',
    vibeDescription: 'Brings clean minimalist natural light inside with pale wood-reflective neutrals and a vibrant botanical contrast.',
    primaryColor: { hex: '#F9F6F0', name: 'Alabaster Ice', rationale: 'Fosters maximum space expansion as the core wall tone.' },
    secondaryColor: { hex: '#C8E6C9', name: 'Pale Sage Leaf', rationale: 'Applies gentle nature-inspired breathing room for window arches.' },
    accentColor: { hex: '#FF7A00', name: 'Sparktich Copper', rationale: 'A pop of bright timber glow for a statement console or shelf.' },
    supportingNeutrals: [
      { hex: '#CFD8DC', name: 'Slate Dust', rationale: 'Binds flooring trims and window sashes together.' },
      { hex: '#ECEFF1', name: 'Cotton Mist', rationale: 'Clean horizontal ceiling wash.' }
    ]
  });

  // active swatch / brush state
  const [activeBrushColor, setActiveBrushColor] = useState('#F9F6F0');
  const [activeBrushName, setActiveBrushName] = useState('Alabaster Ice');

  // Interactive Room Visualizer Wall Colors State
  const [mainWallColor, setMainWallColor] = useState('#F9F6F0');
  const [sideWallColor, setSideWallColor] = useState('#C8E6C9');
  const [ceilingColor, setCeilingColor] = useState('#ECEFF1');
  const [trimColor, setTrimColor] = useState('#CFD8DC');

  // Shade Family catalog state
  const [selectedCatalogFamily, setSelectedCatalogFamily] = useState<'Red' | 'Yellow' | 'Blue' | 'Green' | 'Orange' | 'Neutral' | 'Pastel'>('Blue');
  const [copiedHex, setCopiedHex] = useState('');

  // Advanced Paint Calculator & Packages Estimator State
  const [calcWidth, setCalcWidth] = useState(20);
  const [calcLength, setCalcLength] = useState(15);
  const [calcHeight, setCalcHeight] = useState(10);
  const [calcDoors, setCalcDoors] = useState(1);
  const [calcWindows, setCalcWindows] = useState(2);
  const [calcCoats, setCalcCoats] = useState(2);
  const [calcProduct, setCalcProduct] = useState('interior'); // 'interior' | 'exterior' | 'epoxy' | 'waterproof'
  const [includeCeiling, setIncludeCeiling] = useState(true);

  const fetchAIRecommendations = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsLoadingAI(true);
    try {
      const response = await fetch('/api/color-recommendation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, family: selectedFamily }),
      });
      const data = await response.json();
      if (data && !data.error) {
        setAiResult(data);
        // Automatically set the new primary color as the active brush
        setActiveBrushColor(data.primaryColor.hex);
        setActiveBrushName(data.primaryColor.name);
        
        // Auto-paint the walls with the new theme
        setMainWallColor(data.primaryColor.hex);
        setSideWallColor(data.secondaryColor.hex);
        setCeilingColor(data.supportingNeutrals[1]?.hex || '#FFFFFF');
        setTrimColor(data.supportingNeutrals[0]?.hex || '#CCCCCC');
      }
    } catch (err) {
      console.error('Failed to query Color AI Recommendation API:', err);
    } finally {
      setIsLoadingAI(false);
    }
  };

  const handleCopyColor = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(''), 2000);
  };

  const selectBrush = (hex: string, name: string) => {
    setActiveBrushColor(hex);
    setActiveBrushName(name);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16 animate-in fade-in duration-200">
      
      {/* 1. HEADER HERO */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#0A3D91] text-xs font-extrabold uppercase tracking-widest bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full inline-flex items-center space-x-1">
          <Palette className="w-3.5 h-3.5 text-[#FF7A00]" />
          <span>Interactive Paint Lab</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          AI Color Studio &amp; Room Visualizer
        </h1>
        <p className="text-slate-650 text-sm leading-relaxed">
          Ask our AI model for color direction, browse our authorized paint catalog book, and click to coat our interactive living room model with your favorite shade.
        </p>
      </section>

      {/* 2. DYNAMIC WORKSPACE (AI input + Visualizer block) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: AI Palette Generator & Results */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-900 text-sm flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#FF7A00]" />
              <span>Query Sparktich Color AI</span>
            </h3>
            
            <form onSubmit={fetchAIRecommendations} className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Describe your ideal room mood or architectural vibe
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:bg-white focus:ring-2 focus:ring-[#0A3D91]/20 focus:outline-none min-h-[80px]"
                  placeholder="e.g. cozy library with warm lighting and brick accents..."
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Favor Color Family
                  </label>
                  <select
                    value={selectedFamily}
                    onChange={(e) => setSelectedFamily(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-2.5 py-2 text-xs focus:bg-white focus:outline-none"
                  >
                    <option value="">Any Shade</option>
                    <option value="Red">Red Family</option>
                    <option value="Yellow">Yellow Family</option>
                    <option value="Blue">Blue Family</option>
                    <option value="Green">Green Family</option>
                    <option value="Orange">Orange Family</option>
                    <option value="Neutral">Neutrals</option>
                  </select>
                </div>
                
                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={isLoadingAI}
                    id="btn-ai-generate-colors"
                    className="w-full bg-[#0A3D91] hover:opacity-95 text-white py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
                  >
                    {isLoadingAI ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Analysing...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Create Palette</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* AI Color Results Palette */}
          {aiResult && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-6 shadow-sm">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-extrabold uppercase text-[#FF7A00] tracking-wider block">
                    Dynamic AI Palette
                  </span>
                  <h4 className="text-lg font-black text-slate-900 leading-tight">
                    Theme: {aiResult.themeName}
                  </h4>
                </div>
                {aiResult.isLocalFallback && (
                  <span className="text-[9px] bg-gray-150 text-gray-600 px-2.5 py-1 rounded-md font-bold uppercase">
                    Local Core
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-500 leading-relaxed italic">
                "{aiResult.vibeDescription}"
              </p>

              {/* Grid of the generated palette swatches */}
              <div className="space-y-3 pt-2">
                <span className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                  Select a Swatch as Your Active Brush:
                </span>
                
                {/* Primary Swatch */}
                <div 
                  onClick={() => selectBrush(aiResult.primaryColor.hex, aiResult.primaryColor.name)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                    activeBrushColor === aiResult.primaryColor.hex 
                      ? 'border-[#0A3D91] bg-[#0A3D91]/5 shadow-sm' 
                      : 'border-gray-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg shadow-inner border border-gray-100" style={{ backgroundColor: aiResult.primaryColor.hex }} />
                    <div>
                      <span className="block text-xs font-bold text-slate-900">{aiResult.primaryColor.name}</span>
                      <span className="text-[10px] text-slate-500">Primary Wall • {aiResult.primaryColor.hex}</span>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleCopyColor(aiResult.primaryColor.hex); }}
                    className="text-gray-400 hover:text-slate-900"
                  >
                    {copiedHex === aiResult.primaryColor.hex ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Secondary Swatch */}
                <div 
                  onClick={() => selectBrush(aiResult.secondaryColor.hex, aiResult.secondaryColor.name)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                    activeBrushColor === aiResult.secondaryColor.hex 
                      ? 'border-[#0A3D91] bg-[#0A3D91]/5 shadow-sm' 
                      : 'border-gray-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg shadow-inner border border-gray-100" style={{ backgroundColor: aiResult.secondaryColor.hex }} />
                    <div>
                      <span className="block text-xs font-bold text-slate-900">{aiResult.secondaryColor.name}</span>
                      <span className="text-[10px] text-slate-500">Accent Wall • {aiResult.secondaryColor.hex}</span>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleCopyColor(aiResult.secondaryColor.hex); }}
                    className="text-gray-400 hover:text-slate-900"
                  >
                    {copiedHex === aiResult.secondaryColor.hex ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Accent Swatch */}
                <div 
                  onClick={() => selectBrush(aiResult.accentColor.hex, aiResult.accentColor.name)}
                  className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                    activeBrushColor === aiResult.accentColor.hex 
                      ? 'border-[#0A3D91] bg-[#0A3D91]/5 shadow-sm' 
                      : 'border-gray-100 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-lg shadow-inner border border-gray-100" style={{ backgroundColor: aiResult.accentColor.hex }} />
                    <div>
                      <span className="block text-xs font-bold text-slate-900">{aiResult.accentColor.name}</span>
                      <span className="text-[10px] text-slate-500">Trim Highlight • {aiResult.accentColor.hex}</span>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleCopyColor(aiResult.accentColor.hex); }}
                    className="text-gray-400 hover:text-slate-900"
                  >
                    {copiedHex === aiResult.accentColor.hex ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                {/* Supporting Swatches */}
                {aiResult.supportingNeutrals.map((neut, idx) => (
                  <div 
                    key={idx}
                    onClick={() => selectBrush(neut.hex, neut.name)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${
                      activeBrushColor === neut.hex 
                        ? 'border-[#0A3D91] bg-[#0A3D91]/5 shadow-sm' 
                        : 'border-gray-100 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg shadow-inner border border-gray-100" style={{ backgroundColor: neut.hex }} />
                      <div>
                        <span className="block text-xs font-bold text-slate-900">{neut.name}</span>
                        <span className="text-[10px] text-slate-500">Neutral {idx+1} • {neut.hex}</span>
                      </div>
                    </div>
                    <button 
                      onClick={(e) => { e.stopPropagation(); handleCopyColor(neut.hex); }}
                      className="text-gray-400 hover:text-slate-900"
                    >
                      {copiedHex === neut.hex ? 'Copied' : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Interactive Room Visualizer Canvas */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-100 rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-inner relative space-y-6">
            
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div>
                <h3 className="font-extrabold text-slate-900 text-sm flex items-center space-x-1.5">
                  <Paintbrush className="w-4 h-4 text-[#0A3D91]" />
                  <span>Real-Time Room Architect Visualizer</span>
                </h3>
                <span className="text-[10px] text-slate-500 block mt-0.5">
                  Active Brush: <strong className="text-[#0A3D91]">{activeBrushName}</strong> ({activeBrushColor})
                </span>
              </div>
              
              <button 
                onClick={() => {
                  setMainWallColor('#F9F6F0');
                  setSideWallColor('#C8E6C9');
                  setCeilingColor('#ECEFF1');
                  setTrimColor('#CFD8DC');
                }}
                className="text-xs bg-white hover:bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg font-bold text-slate-600 flex items-center space-x-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset Visualizer</span>
              </button>
            </div>

            {/* INTERACTIVE HOUSE VECTOR (Living Room SVG) */}
            <div className="relative aspect-[4/3] bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-md flex items-center justify-center p-4">
              
              <svg viewBox="0 0 800 600" className="w-full h-full">
                
                {/* 1. Ceiling Area */}
                <polygon 
                  points="100,50 700,50 550,150 250,150" 
                  fill={ceilingColor} 
                  stroke="#cfd8dc" 
                  strokeWidth="2" 
                  className="cursor-pointer hover:brightness-95 transition-all"
                  onClick={() => setCeilingColor(activeBrushColor)}
                  id="ceiling-polygon"
                />
                
                {/* 2. Left Side Accent Wall */}
                <polygon 
                  points="100,50 250,150 250,450 100,500" 
                  fill={sideWallColor} 
                  stroke="#cfd8dc" 
                  strokeWidth="2" 
                  className="cursor-pointer hover:brightness-95 transition-all"
                  onClick={() => setSideWallColor(activeBrushColor)}
                  id="sidewall-polygon"
                />

                {/* 3. Main Center Focus Wall */}
                <polygon 
                  points="250,150 550,150 550,450 250,450" 
                  fill={mainWallColor} 
                  stroke="#cfd8dc" 
                  strokeWidth="2" 
                  className="cursor-pointer hover:brightness-95 transition-all"
                  onClick={() => setMainWallColor(activeBrushColor)}
                  id="mainwall-polygon"
                />

                {/* 4. Right Side Wall */}
                <polygon 
                  points="700,50 550,150 550,450 700,500" 
                  fill={trimColor} 
                  stroke="#cfd8dc" 
                  strokeWidth="2" 
                  className="cursor-pointer hover:brightness-95 transition-all"
                  onClick={() => setTrimColor(activeBrushColor)}
                  id="rightwall-polygon"
                />

                {/* 5. Baseboards Trims */}
                <polygon 
                  points="250,450 550,450 550,465 250,465" 
                  fill={trimColor} 
                  stroke="#90a4ae" 
                  strokeWidth="1.5" 
                  className="cursor-pointer hover:brightness-90"
                  onClick={() => setTrimColor(activeBrushColor)}
                />

                {/* 6. Concrete Floor Layer (Neutral Gray Wood Texture effect) */}
                <polygon 
                  points="100,500 250,465 550,465 700,500 700,550 100,550" 
                  fill="#ECEFF1" 
                  stroke="#b0bec5" 
                  strokeWidth="2"
                />

                {/* 7. Furniture silhouettes to make the room look authentic */}
                {/* Sleek Sofa */}
                <rect x="300" y="380" width="200" height="70" rx="15" fill="#37474F" opacity="0.9" />
                <rect x="280" y="410" width="240" height="35" rx="8" fill="#263238" opacity="0.95" />
                
                {/* Modern Rug */}
                <ellipse cx="400" cy="495" rx="160" ry="25" fill="#B0BEC5" opacity="0.6" />

                {/* Designer Lamp */}
                <line x1="610" y1="200" x2="610" y2="480" stroke="#37474F" strokeWidth="4" />
                <line x1="570" y1="480" x2="650" y2="480" stroke="#37474F" strokeWidth="6" />
                <circle cx="610" cy="180" r="25" fill="#FFB300" />

                {/* Text Guide */}
                <text x="400" y="100" fill="#37474F" fontSize="12" fontWeight="bold" textAnchor="middle" opacity="0.6">CEILING</text>
                <text x="175" y="300" fill="#37474F" fontSize="12" fontWeight="bold" textAnchor="middle" opacity="0.6" transform="rotate(-60 175 300)">LEFT WALL</text>
                <text x="400" y="250" fill="#37474F" fontSize="14" fontWeight="bold" textAnchor="middle" opacity="0.7">MAIN FOCUS WALL</text>
                <text x="625" y="300" fill="#37474F" fontSize="12" fontWeight="bold" textAnchor="middle" opacity="0.6" transform="rotate(60 625 300)">RIGHT WALL</text>

              </svg>

              <div className="absolute top-4 left-4 bg-slate-900/80 text-white text-[10px] p-2 rounded-lg backdrop-blur-sm pointer-events-none">
                💡 Click any surface above to coat it with the <strong>Active Swatch</strong>.
              </div>
            </div>

            {/* Quick Surface Assignment buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button 
                onClick={() => setMainWallColor(activeBrushColor)}
                className="bg-white hover:bg-slate-50 border border-gray-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 flex flex-col items-center justify-center cursor-pointer"
              >
                <span>Main Wall</span>
                <span className="text-[10px] text-slate-400 mt-0.5">{mainWallColor}</span>
              </button>
              <button 
                onClick={() => setSideWallColor(activeBrushColor)}
                className="bg-white hover:bg-slate-50 border border-gray-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 flex flex-col items-center justify-center cursor-pointer"
              >
                <span>Left Wall</span>
                <span className="text-[10px] text-slate-400 mt-0.5">{sideWallColor}</span>
              </button>
              <button 
                onClick={() => setCeilingColor(activeBrushColor)}
                className="bg-white hover:bg-slate-50 border border-gray-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 flex flex-col items-center justify-center cursor-pointer"
              >
                <span>Ceiling</span>
                <span className="text-[10px] text-slate-400 mt-0.5">{ceilingColor}</span>
              </button>
              <button 
                onClick={() => setTrimColor(activeBrushColor)}
                className="bg-white hover:bg-slate-50 border border-gray-200 py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 flex flex-col items-center justify-center cursor-pointer"
              >
                <span>Right Wall &amp; Trims</span>
                <span className="text-[10px] text-slate-400 mt-0.5">{trimColor}</span>
              </button>
            </div>

          </div>
        </div>

      </div>

      {/* 3. ADVANCED PAINT CALCULATOR & PACKAGE OPTIMIZER */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-8 shadow-xl border border-slate-800 relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF7A00]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#0A3D91]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl space-y-2 relative z-10">
          <span className="text-[#FF7A00] text-xs font-extrabold uppercase tracking-widest block">
            Physics-Based Coverage Matrix
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            AI Paint Estimator &amp; Package Optimizer
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-2xl">
            Input your room structural dimensions below. Our engine uses standard Sika Paint Industries (Pvt.) Ltd. physical constants to calculate coverage while recommending a precise mix of retail container sizes to minimize paint wastage and cost.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
          
          {/* Inputs Section: Left Panel (7 Columns) */}
          <div className="lg:col-span-7 bg-slate-950/50 rounded-2xl p-6 sm:p-8 border border-slate-800/80 space-y-6">
            
            {/* Product Type Selector */}
            <div className="space-y-3">
              <label className="block text-[10px] font-extrabold text-[#42A5F5] uppercase tracking-widest">
                1. Select Coating formulation
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'interior', label: 'Interior Emulsion' },
                  { id: 'exterior', label: 'WeatherGuard' },
                  { id: 'epoxy', label: 'Epoxy Floor' },
                  { id: 'waterproof', label: 'Waterproofing' },
                ].map((prod) => (
                  <button
                    key={prod.id}
                    onClick={() => setCalcProduct(prod.id)}
                    className={`p-2.5 rounded-xl text-[11px] font-bold uppercase tracking-wider border transition-all text-center cursor-pointer ${
                      calcProduct === prod.id
                        ? 'bg-[#0A3D91] border-[#42A5F5] text-white shadow-md'
                        : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    {prod.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-px bg-slate-800" />

            {/* Dimensional Sliders */}
            <div className="space-y-5">
              <span className="block text-[10px] font-extrabold text-[#42A5F5] uppercase tracking-widest">
                2. Specify Room Dimensions
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Width */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-300">
                    <span>Room Width</span>
                    <span className="text-white font-mono">{calcWidth} ft</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="1"
                    value={calcWidth}
                    onChange={(e) => setCalcWidth(parseInt(e.target.value))}
                    className="w-full accent-[#FF7A00] bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Length */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-300">
                    <span>Room Length</span>
                    <span className="text-white font-mono">{calcLength} ft</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="1"
                    value={calcLength}
                    onChange={(e) => setCalcLength(parseInt(e.target.value))}
                    className="w-full accent-[#FF7A00] bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                {/* Height */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-slate-300">
                    <span>Ceiling Height</span>
                    <span className="text-white font-mono">{calcHeight} ft</span>
                  </div>
                  <input
                    type="range"
                    min="7"
                    max="20"
                    step="1"
                    value={calcHeight}
                    onChange={(e) => setCalcHeight(parseInt(e.target.value))}
                    className="w-full accent-[#FF7A00] bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="h-px bg-slate-800" />

            {/* Deductions & Coats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              {/* Doors Count */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-extrabold text-[#42A5F5] uppercase tracking-widest">
                  Doors (Deduct 20 sq.ft)
                </label>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setCalcDoors(Math.max(0, calcDoors - 1))}
                    className="bg-slate-800 hover:bg-slate-700 text-white w-8 h-8 rounded-lg font-bold text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-mono text-sm font-bold bg-slate-900 border border-slate-800 py-1.5 rounded-lg">
                    {calcDoors}
                  </span>
                  <button 
                    onClick={() => setCalcDoors(calcDoors + 1)}
                    className="bg-slate-800 hover:bg-slate-700 text-white w-8 h-8 rounded-lg font-bold text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Windows Count */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-extrabold text-[#42A5F5] uppercase tracking-widest">
                  Windows (Deduct 15 sq.ft)
                </label>
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => setCalcWindows(Math.max(0, calcWindows - 1))}
                    className="bg-slate-800 hover:bg-slate-700 text-white w-8 h-8 rounded-lg font-bold text-sm cursor-pointer"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-mono text-sm font-bold bg-slate-900 border border-slate-800 py-1.5 rounded-lg">
                    {calcWindows}
                  </span>
                  <button 
                    onClick={() => setCalcWindows(calcWindows + 1)}
                    className="bg-slate-800 hover:bg-slate-700 text-white w-8 h-8 rounded-lg font-bold text-sm cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Coating Layer count */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-extrabold text-[#42A5F5] uppercase tracking-widest">
                  Target Coats Count
                </label>
                <div className="grid grid-cols-3 gap-1 bg-slate-900 border border-slate-800 p-1 rounded-xl">
                  {[1, 2, 3].map((coat) => (
                    <button
                      key={coat}
                      onClick={() => setCalcCoats(coat)}
                      className={`py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                        calcCoats === coat
                          ? 'bg-[#FF7A00] text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {coat}x
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Ceiling Option Toggle */}
            <div className="flex items-center justify-between bg-slate-900/60 p-4 rounded-xl border border-slate-800/60">
              <div className="space-y-0.5">
                <span className="block text-xs font-bold text-white">Include Ceiling Coverage?</span>
                <span className="text-[10px] text-slate-400 block">Includes an extra {calcWidth * calcLength} sq.ft of surface area.</span>
              </div>
              <button
                onClick={() => setIncludeCeiling(!includeCeiling)}
                className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                  includeCeiling ? 'bg-[#FF7A00]' : 'bg-slate-700'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform duration-200 ${
                    includeCeiling ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

          </div>

          {/* Outputs Section: Right Panel (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Compute variables live */}
            {(() => {
              const selectedProductInfo = {
                interior: { name: 'Sparktich Royale Luxury Emulsion', coverage: 150, price: 18.50, desc: 'Velvety interior high-sheen paint with Teflon shield.' },
                exterior: { name: 'Sparktich WeatherGuard Max', coverage: 60, price: 22.00, desc: 'Weather-proof elastomeric facade barrier.' },
                epoxy: { name: 'Sparktich PolyShield Epoxy Floor System', coverage: 90, price: 29.50, desc: 'Seamless high-impact industrial resin coating.' },
                waterproof: { name: 'Sparktich AquaShield Hydro-Stop Membrane', coverage: 11, price: 19.80, desc: 'Impervious elastomeric liquid rubber roof membrane.' }
              }[calcProduct as 'interior' | 'exterior' | 'epoxy' | 'waterproof'] || { name: 'Sparktich Paint', coverage: 120, price: 18.0, desc: 'Premium Sparktich architectural coating.' };

              const perimeter = (calcWidth + calcLength) * 2;
              const wallsArea = perimeter * calcHeight;
              const ceilingArea = includeCeiling ? (calcWidth * calcLength) : 0;
              const deductions = (calcDoors * 20) + (calcWindows * 15);
              const paintableSqft = Math.max(10, (wallsArea + ceilingArea) - deductions);
              const totalCoveredSqft = paintableSqft * calcCoats;
              const litersNeeded = Math.ceil((totalCoveredSqft / selectedProductInfo.coverage) * 10) / 10;

              // Packages Optimizer math
              let remainingLiters = litersNeeded;
              const drumSize = 20;
              const bucketSize = 10;
              const gallonSize = 4;
              const quartSize = 1;

              const drumsCount = Math.floor(remainingLiters / drumSize);
              remainingLiters %= drumSize;

              const bucketsCount = Math.floor(remainingLiters / bucketSize);
              remainingLiters %= bucketSize;

              const gallonsCount = Math.floor(remainingLiters / gallonSize);
              remainingLiters %= gallonSize;

              const quartsCount = Math.ceil(remainingLiters / quartSize);

              const totalCost = (drumsCount * drumSize * selectedProductInfo.price * 0.95) + 
                                (bucketsCount * bucketSize * selectedProductInfo.price) + 
                                (gallonsCount * gallonSize * selectedProductInfo.price) + 
                                (quartsCount * quartSize * selectedProductInfo.price);

              return (
                <div className="space-y-6 bg-[#0A3D91]/10 rounded-2xl p-6 border border-[#0A3D91]/20 animate-in zoom-in-95 duration-150">
                  
                  {/* Results Heading */}
                  <div className="space-y-1">
                    <span className="text-[9px] uppercase font-bold tracking-wider text-[#42A5F5] block">Optimized calculation output</span>
                    <h4 className="text-sm font-extrabold text-white uppercase">{selectedProductInfo.name}</h4>
                    <span className="text-[10px] text-slate-400 block italic">{selectedProductInfo.desc}</span>
                  </div>

                  <div className="h-px bg-[#0A3D91]/20" />

                  {/* Liters Requirement big display */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-950/40 p-4 rounded-xl border border-slate-800 text-center">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">Coated Area</span>
                      <div className="text-xl font-black text-white">{totalCoveredSqft.toLocaleString()} <span className="text-[10px] text-slate-400">Sq.Ft</span></div>
                    </div>
                    <div className="bg-[#0A3D91]/40 p-4 rounded-xl border border-[#42A5F5]/20 text-center">
                      <span className="text-[9px] uppercase font-bold text-[#42A5F5] block mb-1">Required Volume</span>
                      <div className="text-xl font-black text-[#FF7A00]">{litersNeeded} <span className="text-[10px] text-slate-200">Liters</span></div>
                    </div>
                  </div>

                  {/* Recommended packages mix panel */}
                  <div className="space-y-2.5">
                    <span className="block text-[10px] font-extrabold text-[#42A5F5] uppercase tracking-widest">
                      3. Recommended Container Purchases
                    </span>
                    
                    <div className="space-y-2 bg-slate-950/30 p-3.5 rounded-xl border border-slate-800">
                      
                      {/* Drums */}
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-300 flex items-center space-x-2">
                          <span className="w-5 h-5 bg-[#0A3D91]/30 border border-[#0A3D91]/50 text-[#42A5F5] flex items-center justify-center rounded text-[10px] font-bold">20L</span>
                          <span>Large Drums</span>
                        </span>
                        <span className={`font-mono font-bold ${drumsCount > 0 ? 'text-[#FF7A00]' : 'text-slate-600'}`}>{drumsCount} Cans</span>
                      </div>

                      {/* Buckets */}
                      <div className="flex justify-between items-center text-xs border-t border-slate-800/60 pt-2">
                        <span className="text-slate-300 flex items-center space-x-2">
                          <span className="w-5 h-5 bg-[#0A3D91]/30 border border-[#0A3D91]/50 text-[#42A5F5] flex items-center justify-center rounded text-[10px] font-bold">10L</span>
                          <span>Medium Buckets</span>
                        </span>
                        <span className={`font-mono font-bold ${bucketsCount > 0 ? 'text-[#FF7A00]' : 'text-slate-600'}`}>{bucketsCount} Cans</span>
                      </div>

                      {/* Gallons */}
                      <div className="flex justify-between items-center text-xs border-t border-slate-800/60 pt-2">
                        <span className="text-slate-300 flex items-center space-x-2">
                          <span className="w-5 h-5 bg-[#0A3D91]/30 border border-[#0A3D91]/50 text-[#42A5F5] flex items-center justify-center rounded text-[10px] font-bold">4L</span>
                          <span>Standard Gallons</span>
                        </span>
                        <span className={`font-mono font-bold ${gallonsCount > 0 ? 'text-[#FF7A00]' : 'text-slate-600'}`}>{gallonsCount} Cans</span>
                      </div>

                      {/* Quarts */}
                      <div className="flex justify-between items-center text-xs border-t border-slate-800/60 pt-2">
                        <span className="text-slate-300 flex items-center space-x-2">
                          <span className="w-5 h-5 bg-[#0A3D91]/30 border border-[#0A3D91]/50 text-[#42A5F5] flex items-center justify-center rounded text-[10px] font-bold">1L</span>
                          <span>Retail Quarts</span>
                        </span>
                        <span className={`font-mono font-bold ${quartsCount > 0 ? 'text-[#FF7A00]' : 'text-slate-600'}`}>{quartsCount} Cans</span>
                      </div>

                    </div>
                  </div>

                  {/* Pricing and dispatch notes */}
                  <div className="bg-[#FF7A00]/10 p-4 rounded-xl border border-[#FF7A00]/20 space-y-1 text-center">
                    <span className="text-[9px] uppercase font-bold text-[#FF7A00] block">Estimated trade partner cost</span>
                    <div className="text-2xl font-black text-[#FF7A00]">${totalCost.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</div>
                    <span className="text-[9px] text-slate-400 block leading-normal">
                      Includes a 5% bulk discount on full 20L Drum modules. Excludes local sales tax.
                    </span>
                  </div>

                  <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 space-y-1.5 text-[11px] text-slate-300 leading-normal">
                    <span className="font-extrabold text-white block uppercase text-[9px] tracking-wider">🔬 Technical Lab Recommendation:</span>
                    {calcProduct === 'interior' && <p>Apply 1 light coat of Sparktich Interior Primer prior to painting. Dilute Royale Luxury Emulsion max 10% with clean water for primary coat application.</p>}
                    {calcProduct === 'exterior' && <p>Scrub moss and structural dust thoroughly. WeatherGuard Max must be applied over dry brickwork with 24 hours cure periods.</p>}
                    {calcProduct === 'epoxy' && <p>Epoxy systems are strictly self-priming on clean concrete profiles of CSP 2-3. Do not apply on moist concrete substrates (&gt;4%).</p>}
                    {calcProduct === 'waterproof' && <p>Apply 1st coat diluted 30% with water to saturate concrete capillaries. Apply subsequent coats full strength to build the continuous rubber membrane barrier.</p>}
                  </div>

                </div>
              );
            })()}

          </div>

        </div>
      </section>

      {/* 3. HARDWARE SHADE BOOK CATALOG */}
      <section className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-gray-100 pb-6">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase text-[#FF7A00] tracking-widest block">Authorized shade matrix</span>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">The Sparktich Classic Shade Book</h2>
          </div>

          {/* Color shade families tabs */}
          <div className="flex flex-wrap gap-2">
            {(Object.keys(colorFamiliesList) as Array<keyof typeof colorFamiliesList>).map((fam) => (
              <button
                key={fam}
                onClick={() => setSelectedCatalogFamily(fam)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-colors cursor-pointer ${
                  selectedCatalogFamily === fam
                    ? 'bg-[#0A3D91] text-white'
                    : 'bg-gray-50 text-slate-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {fam}
              </button>
            ))}
          </div>
        </div>

        {/* Shade cards grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
          {colorFamiliesList[selectedCatalogFamily].map((shade) => (
            <div 
              key={shade.code} 
              className="group border border-gray-100 hover:border-[#0A3D91]/30 bg-slate-50 p-3 rounded-xl hover:shadow-md transition-all cursor-pointer relative"
              onClick={() => selectBrush(shade.hex, shade.name)}
            >
              <div 
                className="w-full h-24 rounded-lg shadow-inner mb-3 relative group-hover:scale-[1.01] transition-transform"
                style={{ backgroundColor: shade.hex }}
              >
                {/* Active check overlay if current brush matches */}
                {activeBrushColor === shade.hex && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center rounded-lg">
                    <div className="w-8 h-8 rounded-full bg-white text-[#0A3D91] flex items-center justify-center shadow">
                      <Check className="w-5 h-5 stroke-[3]" />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="space-y-1 text-center sm:text-left">
                <span className="block text-xs font-bold text-slate-800 truncate">{shade.name}</span>
                <div className="flex justify-between items-center text-[10px] text-slate-400">
                  <span>{shade.code}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onSaveColor(shade.hex); }}
                    className="p-1 hover:text-red-500 rounded-md hover:bg-white"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSavedColor(shade.hex) ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
