/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { DownloadCloud, Search, FileText, CheckCircle, FileDown, ShieldCheck } from 'lucide-react';
import { productsList } from '../data/paintsData';

interface DownloadItem {
  name: string;
  category: 'TDS' | 'SDS' | 'Brochure' | 'Annual Report';
  productName?: string;
  size: string;
}

export default function DownloadsView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const staticDownloads: DownloadItem[] = [
    { name: 'Sparktich Paints Corporate Brochure 2026', category: 'Brochure', size: '12.4 MB' },
    { name: 'Authorized Architectural Shade Selector Card', category: 'Brochure', size: '24.8 MB' },
    { name: 'Sparktich Eco-Impact &amp; VOC Compliance Certificate', category: 'Brochure', size: '1.2 MB' },
    { name: 'Sparktich Paints Annual Financial Report 2025', category: 'Annual Report', size: '4.7 MB' },
  ];

  // Dynamic sheets from product lists
  const productTdsSds: DownloadItem[] = productsList.flatMap(p => [
    { name: `Technical Data Sheet (TDS) - ${p.name}`, category: 'TDS', productName: p.name, size: '2.4 MB' },
    { name: `Safety Data Sheet (SDS) - ${p.name}`, category: 'SDS', productName: p.name, size: '1.8 MB' }
  ]);

  const allDownloads = [...staticDownloads, ...productTdsSds];

  const filteredDownloads = allDownloads.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDownloadAction = (name: string) => {
    setSuccessMsg(`✓ Download started for "${name}". File is transfering securely.`);
    setTimeout(() => setSuccessMsg(''), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#0A3D91] text-xs font-extrabold uppercase tracking-widest bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full inline-flex items-center space-x-1">
          <DownloadCloud className="w-3.5 h-3.5 text-[#FF7A00]" />
          <span>Specifications Matrix</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Sparktich Secure Downloads Center
        </h1>
        <p className="text-slate-655 text-sm leading-relaxed">
          Access high-fidelity Technical Data Sheets (TDS), Safety Data Sheets (SDS), environmental VOC clearances, and physical paint swatch catalog books.
        </p>
      </section>

      {/* Control Banner */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="space-y-1">
          <span className="text-[#FF7A00] text-xs font-bold uppercase tracking-widest block">Instant Document Lookup</span>
          <h4 className="text-lg font-bold text-white">Find Datasheets by Name or Class</h4>
          <p className="text-xs text-slate-400">Search for products like 'epoxy' or 'waterproof' to pull corresponding SDS logs.</p>
        </div>

        {/* Search */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-1 border border-white/20 w-full max-w-sm flex">
          <div className="flex items-center pl-3 text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type 'TDS', 'SDS', or product title..."
            className="w-full bg-transparent border-none text-xs text-white focus:outline-none px-3 py-2"
          />
        </div>
      </div>

      {/* Success Banner */}
      {successMsg && (
        <div className="bg-green-50 border border-green-150 text-green-800 p-4 rounded-xl text-xs font-semibold text-center animate-in fade-in duration-150 max-w-xl mx-auto">
          {successMsg}
        </div>
      )}

      {/* Grid displays grouped by classification */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Core Technical Specifications List */}
        <div className="bg-white rounded-2xl border border-gray-150 p-6 sm:p-8 space-y-4">
          <h3 className="text-sm font-extrabold uppercase text-[#0A3D91] tracking-widest border-b border-gray-100 pb-3 flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span>Product TDS &amp; SDS Log Sheets</span>
          </h3>

          <div className="space-y-3.5 max-h-[400px] overflow-y-auto pr-2">
            {filteredDownloads.filter(d => d.category === 'TDS' || d.category === 'SDS').map((doc, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-xl border border-gray-100 hover:bg-slate-50 text-xs gap-4">
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-850 block leading-snug">{doc.name}</span>
                  <span className="text-[10px] text-slate-400 font-medium">{doc.category} Document • {doc.size}</span>
                </div>
                <button
                  onClick={() => handleDownloadAction(doc.name)}
                  className="bg-blue-50 hover:bg-blue-100 text-[#0A3D91] p-2 rounded-lg transition-colors cursor-pointer"
                  title="Download File"
                >
                  <FileDown className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Corporate Literature List */}
        <div className="bg-white rounded-2xl border border-gray-150 p-6 sm:p-8 space-y-4">
          <h3 className="text-sm font-extrabold uppercase text-[#FF7A00] tracking-widest border-b border-gray-100 pb-3 flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#FF7A00]" />
            <span>Corporate Literature &amp; Brochures</span>
          </h3>

          <div className="space-y-3.5 max-h-[400px] overflow-y-auto pr-2">
            {filteredDownloads.filter(d => d.category === 'Brochure' || d.category === 'Annual Report').map((doc, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-xl border border-gray-100 hover:bg-slate-50 text-xs gap-4">
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-850 block leading-snug">{doc.name}</span>
                  <span className="text-[10px] text-[#FF7A00] font-bold uppercase">{doc.category} • {doc.size}</span>
                </div>
                <button
                  onClick={() => handleDownloadAction(doc.name)}
                  className="bg-orange-50 hover:bg-orange-100 text-[#FF7A00] p-2 rounded-lg transition-colors cursor-pointer"
                  title="Download Literature"
                >
                  <FileDown className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

      </section>

    </div>
  );
}
