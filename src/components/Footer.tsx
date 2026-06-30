/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Paintbrush, Mail, Phone, MapPin, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="relative flex items-center justify-center w-10 h-10 bg-[#0A3D91] rounded-lg text-white">
                <Paintbrush className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white">
                  SPARKTICH <span className="text-[#FF7A00]">PAINTS</span>
                </span>
                <span className="block text-[8px] uppercase tracking-widest text-slate-400">
                  Innovation in Every Coat
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Global leaders in smart architectural coatings, high-build industrial resins, and ecological waterproofing solutions. Coloring tomorrow with cutting-edge sustainable polymers.
            </p>
            
            {/* Newsletter */}
            <div className="pt-2">
              <span className="block text-xs font-bold text-slate-200 uppercase tracking-wider mb-2">
                Join our Technical Bulletin
              </span>
              {subscribed ? (
                <div className="bg-green-950/50 border border-green-800 text-green-300 rounded-lg p-2.5 text-xs font-medium">
                  ✓ Successfully subscribed! Check your inbox soon.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex max-w-sm rounded-xl overflow-hidden bg-slate-800 border border-slate-700 p-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter architectural email"
                    className="flex-1 bg-transparent border-none text-xs text-white focus:outline-none px-3 py-2"
                    required
                  />
                  <button
                    type="submit"
                    className="bg-[#0A3D91] hover:bg-[#0A3D91]/90 text-white px-3 rounded-lg text-xs font-semibold flex items-center justify-center"
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Column 2: Core Offerings */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">Products &amp; Solutions</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors text-left flex items-center space-x-1">
                  <span>• Interior Luxury Emulsions</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors text-left flex items-center space-x-1">
                  <span>• Exterior Weather Armor</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('products')} className="hover:text-white transition-colors text-left flex items-center space-x-1">
                  <span>• AquaShield Waterproofing</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-white transition-colors text-left flex items-center space-x-1">
                  <span>• Commercial &amp; Retail Solutions</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('solutions')} className="hover:text-white transition-colors text-left flex items-center space-x-1">
                  <span>• Marine &amp; Protective Resins</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Portals & Support */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">Enterprise Quick Links</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">Our R&amp;D Centers</button>
              </li>
              <li>
                <button onClick={() => onNavigate('projects')} className="hover:text-white transition-colors">Case Studies Portfolio</button>
              </li>
              <li>
                <button onClick={() => onNavigate('careers')} className="hover:text-white transition-colors">Careers &amp; Openings</button>
              </li>
              <li>
                <button onClick={() => onNavigate('downloads')} className="hover:text-white transition-colors">Download TDS / SDS Sheets</button>
              </li>
              <li>
                <button onClick={() => onNavigate('portal-dealer')} className="hover:text-white transition-colors text-orange-400 font-semibold flex items-center space-x-1">
                  <span>Become a Sparktich Dealer</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Emergency Matrix */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">Corporate Locations</h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#FF7A00] shrink-0 mt-0.5" />
                <span>
                  <strong>HQ:</strong> 28-KM Main Ferozepur Road, Kahna Nau, Lahore, Pakistan
                </span>
              </div>
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#42A5F5] shrink-0 mt-0.5" />
                <span>
                  <strong>Factory:</strong> Main Manufacturing Complex, 28-KM Ferozepur Road, Lahore, Pakistan
                </span>
              </div>
              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-green-400 shrink-0" />
                <span>
                  <strong>Helpline:</strong> +92 (42) 35950151-5
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Separator */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          
          {/* Legal Claims */}
          <div className="flex flex-wrap gap-4 mb-4 md:mb-0">
            <span>&copy; 2026 Sparktich Paints Inc. All rights reserved.</span>
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms &amp; Conditions</span>
            <span className="hover:text-slate-400 cursor-pointer">Cookie Settings</span>
            <span className="text-slate-600 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> ISO 9001, ISO 14001 Certified
            </span>
          </div>

          {/* Slogan */}
          <div className="text-slate-400 font-medium">
            Coloring Tomorrow with Innovation
          </div>

        </div>
      </div>
    </footer>
  );
}
