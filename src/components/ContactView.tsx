/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, Clock, Send, MessageSquare, MapPin, CheckCircle2 } from 'lucide-react';

export default function ContactView() {
  const [inquiryType, setInquiryType] = useState('General');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [activeLocation, setActiveLocation] = useState('hq');

  const locations = {
    hq: {
      name: 'Sparco Corporate Showroom & Depot',
      address: '28-Km Main Ferozepur Road, Kahna Nau, Lahore, Pakistan',
      phone: '+92 (42) 35271811',
      email: 'lahore.sales@sparcopaints.com',
      hours: 'Mon - Sat: 9:00 AM - 6:00 PM PST',
      lat: '31.3689° N',
      lng: '74.3643° E'
    },
    factory: {
      name: 'Sika Paint Industries (Pvt.) Ltd. Factory',
      address: 'Main Manufacturing Complex, 28-Km Ferozepur Road, Lahore, Pakistan',
      phone: '+92 (42) 35271811',
      email: 'factory.ops@sparcopaints.com',
      hours: '24/7 Production Operations (Dispatches 8AM-8PM)',
      lat: '31.3650° N',
      lng: '74.3620° E'
    },
    karachi: {
      name: 'Karachi Defence Paint Emporium',
      address: 'Plot 42-C, 24th Commercial Street, DHA Phase 2, Karachi, Pakistan',
      phone: '+92 (21) 35882414',
      email: 'karachi.sales@sparcopaints.com',
      hours: 'Mon - Sat: 9:00 AM - 6:00 PM PST',
      lat: '24.8322° N',
      lng: '67.0753° E'
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
      setFullName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#0A3D91] text-xs font-extrabold uppercase tracking-widest bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full inline-flex items-center space-x-1">
          <MessageSquare className="w-3.5 h-3.5 text-[#FF7A00]" />
          <span>Connect with Sparco</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Enterprise Contact &amp; Inquiry Matrix
        </h1>
        <p className="text-slate-655 text-sm leading-relaxed">
          File an official specification inquiry, locate our regional distribution plants, or call our emergency chemical support line.
        </p>
      </section>

      {/* Main split: contact details + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Contact details & Map (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white p-6 rounded-2xl border border-gray-150 shadow-sm space-y-5">
            <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider border-b border-gray-100 pb-2">
              Select Corporate Center
            </h3>

            {/* Selector tabs */}
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setActiveLocation('hq')}
                className={`py-2 rounded-xl text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                  activeLocation === 'hq' ? 'bg-[#0A3D91] text-white' : 'bg-gray-50 text-slate-600 border border-gray-100'
                }`}
              >
                Lahore HQ
              </button>
              <button
                onClick={() => setActiveLocation('factory')}
                className={`py-2 rounded-xl text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                  activeLocation === 'factory' ? 'bg-[#0A3D91] text-white' : 'bg-gray-50 text-slate-600 border border-gray-100'
                }`}
              >
                Sika Factory
              </button>
              <button
                onClick={() => setActiveLocation('karachi')}
                className={`py-2 rounded-xl text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                  activeLocation === 'karachi' ? 'bg-[#0A3D91] text-white' : 'bg-gray-50 text-slate-600 border border-gray-100'
                }`}
              >
                Karachi DHA
              </button>
            </div>

            {/* Display active location info */}
            <div className="space-y-4 pt-2">
              <h4 className="text-sm font-extrabold text-slate-900">{locations[activeLocation as keyof typeof locations].name}</h4>
              
              <div className="space-y-3 text-xs text-slate-600">
                <div className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-[#FF7A00] shrink-0 mt-0.5" />
                  <span>{locations[activeLocation as keyof typeof locations].address}</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{locations[activeLocation as keyof typeof locations].phone}</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>{locations[activeLocation as keyof typeof locations].email}</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{locations[activeLocation as keyof typeof locations].hours}</span>
                </div>
              </div>

              {/* Custom SVG stylized Map widget */}
              <div className="relative aspect-[16/10] bg-blue-50 border border-blue-100 rounded-xl overflow-hidden shadow-inner flex items-center justify-center">
                
                {/* Abstract visual background representing USA map with marked pins */}
                <svg viewBox="0 0 400 250" className="w-full h-full opacity-35">
                  {/* USA outline shape representation */}
                  <path 
                    d="M 50,70 Q 70,50 150,45 T 250,55 T 320,60 T 360,90 Q 380,120 370,170 T 310,210 T 250,200 T 150,220 T 70,180 Z" 
                    fill="#90a4ae" 
                  />
                  
                  {/* Lahore Pin */}
                  <circle cx="280" cy="80" r="12" fill={activeLocation === 'hq' || activeLocation === 'factory' ? '#FF7A00' : '#0A3D91'} opacity="0.8" />
                  {/* Karachi Pin */}
                  <circle cx="120" cy="210" r="12" fill={activeLocation === 'karachi' ? '#FF7A00' : '#0A3D91'} opacity="0.8" />
                </svg>

                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm p-2 rounded border border-gray-150 shadow-sm text-[10px] space-y-0.5">
                  <span className="block font-bold">Coordinates</span>
                  <span className="font-mono text-[#0A3D91]">{locations[activeLocation as keyof typeof locations].lat}, {locations[activeLocation as keyof typeof locations].lng}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Hotline info */}
          <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 space-y-1 text-center sm:text-left">
            <span className="block text-[10px] uppercase font-extrabold text-[#FF7A00]">Corporate Central Helpline</span>
            <span className="block text-sm font-bold text-slate-200">Industrial Support &amp; Dealerships</span>
            <span className="block text-lg font-black text-[#42A5F5] font-mono mt-1">+92 (42) 35271811</span>
          </div>

        </div>

        {/* Inquiry Form (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-gray-150 shadow-sm">
          <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block">Inquiry Engine</span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">Submit Specification Request</h2>
          <p className="text-xs text-slate-400 mt-0.5">Expect an authoritative, technical response under 4 operating hours.</p>

          <div className="h-px bg-gray-100 my-6" />

          {success ? (
            <div className="bg-green-50 border border-green-150 text-green-800 p-6 rounded-2xl space-y-4 text-center sm:text-left">
              <div className="flex items-center space-x-2 text-green-700 font-bold">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span>Inquiry Logged successfully!</span>
              </div>
              <p className="text-xs leading-relaxed">
                Thank you for connecting with Sparco Coatings. Your custom sheet has been logged into our central CRM database. An application engineer will reach out directly.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="bg-[#0A3D91] hover:bg-[#0A3D91]/95 text-white font-bold py-2 px-4 rounded-xl text-xs uppercase cursor-pointer"
              >
                File Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alexis Thorne"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/15"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                    Professional Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alexis@architecturefirm.com"
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                  Classification of Request
                </label>
                <div className="flex flex-wrap gap-2">
                  {['General', 'Architectural Specification', 'Dealer Distribution', 'TDS/SDS Request'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                        inquiryType === type ? 'bg-[#0A3D91] text-white' : 'bg-gray-50 text-slate-600 border border-gray-150'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                  Your Detailed Message
                </label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your structural dimensions, substrate condition (concrete/steel), or franchise goals..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:bg-white focus:outline-none min-h-[120px]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-[#0A3D91] hover:bg-[#0A3D91]/95 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Transmitting Data...' : 'Transmit Inquiry'}</span>
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
