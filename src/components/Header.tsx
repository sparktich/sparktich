/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Paintbrush, Search, Globe, User, ShieldAlert, Sliders, Menu, X, ArrowRight, FileText } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onRequestQuote: () => void;
}

export default function Header({ currentView, onNavigate, onRequestQuote }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [language, setLanguage] = useState('EN');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products' },
    { id: 'color-studio', label: 'Color Studio' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'projects', label: 'Projects' },
    { id: 'careers', label: 'Careers' },
    { id: 'news', label: 'News' },
    { id: 'downloads', label: 'Downloads' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (view: string) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => handleNavClick('home')} id="header-logo">
            <div className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-tr from-[#0A3D91] to-[#42A5F5] rounded-xl text-white shadow-md shadow-[#0A3D91]/20 group-hover:scale-105 transition-transform">
              <Paintbrush className="w-6 h-6 animate-pulse" />
              <div className="absolute -bottom-1 -right-1 w-4.5 h-4.5 bg-[#FF7A00] rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold">
                ST
              </div>
            </div>
            <div className="ml-3">
              <span className="text-xl font-extrabold tracking-tight text-[#0A3D91]">
                SPARKTICH <span className="text-[#FF7A00]">PAINTS</span>
              </span>
              <span className="block text-[9px] font-medium uppercase tracking-widest text-gray-400">
                Coloring Tomorrow
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition-all duration-200 ${
                  currentView === item.id
                    ? 'text-[#0A3D91] bg-blue-50/70 border-b-2 border-[#0A3D91]'
                    : 'text-gray-600 hover:text-[#0A3D91] hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Header Controls */}
          <div className="hidden lg:flex items-center space-x-4">
            
            {/* Language Selector */}
            <div className="flex items-center space-x-1 text-gray-500 hover:text-gray-900 cursor-pointer text-xs font-semibold">
              <Globe className="w-4 h-4" />
              <select 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-transparent border-none outline-none text-xs cursor-pointer focus:ring-0 py-0.5"
                id="language-select"
              >
                <option value="EN">EN</option>
                <option value="ES">ES</option>
                <option value="FR">FR</option>
                <option value="DE">DE</option>
              </select>
            </div>

            {/* Portals Button Group */}
            <div className="flex items-center space-x-1 bg-gray-50 p-1 rounded-xl border border-gray-100">
              <button
                id="btn-customer-portal"
                onClick={() => handleNavClick('portal-customer')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  currentView.startsWith('portal-customer')
                    ? 'bg-[#0A3D91] text-white'
                    : 'text-gray-600 hover:text-[#0A3D91]'
                }`}
                title="Customer Portal"
              >
                <User className="w-3.5 h-3.5" />
                <span>Customer</span>
              </button>
              <button
                id="btn-dealer-portal"
                onClick={() => handleNavClick('portal-dealer')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  currentView.startsWith('portal-dealer')
                    ? 'bg-[#FF7A00] text-white'
                    : 'text-gray-600 hover:text-[#FF7A00]'
                }`}
                title="Dealer Portal"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Dealer</span>
              </button>
              <button
                id="btn-admin-portal"
                onClick={() => handleNavClick('portal-admin')}
                className={`flex items-center justify-center p-1.5 rounded-lg text-xs transition-colors ${
                  currentView.startsWith('portal-admin')
                    ? 'bg-red-600 text-white'
                    : 'text-gray-400 hover:text-red-600'
                }`}
                title="CMS Admin Panel"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Request Quote Button */}
            <button
              id="header-btn-quote"
              onClick={onRequestQuote}
              className="bg-gradient-to-r from-[#0A3D91] to-[#42A5F5] hover:opacity-95 text-white px-4 py-2.5 rounded-xl text-xs font-bold tracking-wide uppercase transition-all shadow-md shadow-[#0A3D91]/15 flex items-center space-x-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Request Quote</span>
            </button>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              onClick={() => handleNavClick('portal-customer')}
              className="p-2 text-gray-500 hover:text-[#0A3D91] hover:bg-gray-50 rounded-lg"
              title="Customer Login"
            >
              <User className="w-5 h-5" />
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-gray-900 focus:outline-none"
              id="mobile-menu-toggle"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 animate-in slide-in-from-top-4 duration-200">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold tracking-wide uppercase ${
                  currentView === item.id
                    ? 'bg-blue-50 text-[#0A3D91] font-bold border-l-4 border-[#0A3D91]'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-[#0A3D91]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="border-t border-gray-100 pt-4 mt-2 space-y-2">
              <div className="flex space-x-2">
                <button
                  onClick={() => handleNavClick('portal-customer')}
                  className="flex-1 flex items-center justify-center space-x-1.5 bg-gray-50 py-2.5 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700"
                >
                  <User className="w-4 h-4" />
                  <span>Customer Log</span>
                </button>
                <button
                  onClick={() => handleNavClick('portal-dealer')}
                  className="flex-1 flex items-center justify-center space-x-1.5 bg-gray-50 py-2.5 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700"
                >
                  <Sliders className="w-4 h-4" />
                  <span>Dealer Log</span>
                </button>
                <button
                  onClick={() => handleNavClick('portal-admin')}
                  className="flex items-center justify-center px-3 bg-red-50 text-red-600 border border-red-100 rounded-xl"
                  title="Admin CMS"
                >
                  <ShieldAlert className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={onRequestQuote}
                className="w-full bg-gradient-to-r from-[#0A3D91] to-[#42A5F5] text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-sm flex items-center justify-center space-x-1.5"
              >
                <FileText className="w-4 h-4" />
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
