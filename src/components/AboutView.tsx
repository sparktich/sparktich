/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, Eye, Compass, Heart, Settings, Factory, ShieldCheck, Microscope, ArrowRight, History } from 'lucide-react';

export default function AboutView() {
  const milestones = [
    { year: '1988', title: 'Sika Paint Industries Established', desc: 'Inauguration of our first premium decorative paint factory in Pakistan under Sika Paint Industries (Pvt) Ltd, introducing advanced paint chemistry and high-durability solutions to the local market under the Sparktich brand.' },
    { year: '1998', title: 'National Expansion & Brand Leadership', desc: 'Sparktich Paints expanded its presence nationwide, introducing advanced plastic emulsions and synthetic gloss enamels that set new benchmarks for coverage and durability.' },
    { year: '2008', title: 'Modern 28-KM Ferozepur Road Facility', desc: 'Constructed our flagship state-of-the-art computerized manufacturing plant in Lahore, drastically increasing production capacity and integrating advanced quality control laboratories.' },
    { year: '2016', title: 'ISO 9001:2015 & ISO 14001:2015 Certified', desc: 'Achieved international ISO standards for Quality Management and Environmental Systems, reinforcing our commitment to eco-safe raw materials and green, non-toxic formulations.' },
    { year: '2026', title: 'Next-Generation Protective & Polymer Tech', desc: 'Pioneered advanced solar-reflective Cool Roof elastomeric membranes (AquaShield) and highly washable, self-cleaning silicone exterior paints (Weather Shield) for extreme climates.' },
  ];

  const coreValues = [
    { icon: <ShieldCheck className="w-5 h-5 text-[#0A3D91]" />, title: 'International Quality Standards', desc: 'We utilize only premium raw materials and rigorous QC inspections, ensuring every batch meets rigorous ISO 9001 and ISO 14001 guidelines.' },
    { icon: <Microscope className="w-5 h-5 text-[#FF7A00]" />, title: 'R&D Innovation Lab', desc: 'Our in-house chemical engineers continuously formulate low-VOC, lead-free, and anti-bacterial coatings that protect both structural surfaces and indoor health.' },
    { icon: <Factory className="w-5 h-5 text-[#42A5F5]" />, title: 'Environmental Stewardship', desc: 'We minimize our carbon footprint through eco-conscious manufacturing, zero-waste initiatives, and highly durable protective coatings with long service lives.' },
  ];

  return (
    <div className="space-y-20 pb-20">
      
      {/* Hero Banner */}
      <section className="bg-slate-900 text-white py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/50 to-[#0A3D91]/45 z-0" />
        <div className="relative z-10 max-w-4xl mx-auto space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#42A5F5] bg-[#0A3D91]/50 border border-blue-500/20 px-3.5 py-1.5 rounded-full">
            Sika Paint Industries (Pvt) Ltd
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            About Sparktich Paints
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Serving Pakistan with premium decorative, industrial, protective, and special architectural coatings since 1988. Discover our legacy of unmatched chemistry, quality, and leadership.
          </p>
        </div>
      </section>

      {/* Overview & Messages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-[#0A3D91] text-xs font-bold uppercase tracking-widest block">
              Message from the Executive Desk
            </span>
            <blockquote className="border-l-4 border-[#FF7A00] pl-6 py-2">
              <p className="text-lg italic font-medium text-gray-900 leading-relaxed">
                "Since 1988, our mission has been clear: to manufacture and deliver premium paint products that combine lasting surface protection with high aesthetic appeal. Through state-of-the-art chemical engineering and absolute dedication to quality, Sparktich continues to color the future."
              </p>
              <cite className="block text-sm font-bold text-[#0A3D91] mt-3 not-italic">
                — Management Board, Sika Paint Industries (Pvt) Ltd.
              </cite>
            </blockquote>

            <p className="text-gray-600 text-sm leading-relaxed">
              Under the dynamic leadership of its management, Sika Paint Industries (Pvt) Ltd has grown to become one of the leading paint manufacturing companies in Pakistan. From our highly automated plant in Lahore, we manufacture a comprehensive selection of interior plastic emulsions, synthetic enamels, extreme weather exterior shields, protective industrial coatings, and waterproofing solutions.
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80" 
              alt="Sika Paint Quality Assurance Lab" 
              className="w-full h-80 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#FF7A00] font-bold">QA/QC Excellence</span>
                <span className="block text-xs font-extrabold text-slate-900">Lahore Central Laboratory</span>
              </div>
              <span className="text-[10px] bg-[#0A3D91] text-white px-2.5 py-1 rounded-md font-bold">ISO 9001 &amp; 14001</span>
            </div>
          </div>

        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-slate-50 border-y border-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          
          <div className="bg-white p-8 rounded-2xl border border-gray-150 shadow-sm space-y-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-[#0A3D91]">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Our Vision</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To remain at the absolute forefront of Pakistan\'s paint industry by introducing eco-safe, non-hazardous paints, maintaining world-class production processes, and delivering flawless surface protection to millions of structures.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-150 shadow-sm space-y-4">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-[#FF7A00]">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Our Mission</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We strive to deliver exceptional value to our homeowners, builders, and corporate clients through innovative, high-performance paints and waterproofing compounds that protect environments, withstand hostile climates, and minimize ecological impact.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <span className="text-[#0A3D91] text-xs font-bold uppercase tracking-widest block">Core Principles</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">The Sparktich Pillars of Trust</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val, idx) => (
            <div key={idx} className="bg-white border border-gray-150 p-6 rounded-xl hover:shadow-md transition-shadow">
              <div className="mb-4">{val.icon}</div>
              <h4 className="text-sm font-bold text-gray-900 mb-1.5">{val.title}</h4>
              <p className="text-xs text-gray-600 leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1 text-[#FF7A00]">
            <History className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest block">Company History</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">An Evolution of Color Chemistry</h2>
        </div>

        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-32 space-y-8 max-w-3xl mx-auto">
          {milestones.map((mil, idx) => (
            <div key={idx} className="relative pl-8 group">
              {/* Bullet */}
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-[#0A3D91] group-hover:bg-[#FF7A00] group-hover:scale-110 transition-all duration-300" />
              
              <div className="md:absolute md:-left-32 md:w-24 md:text-right font-black text-lg text-[#0A3D91] group-hover:text-[#FF7A00] transition-colors">
                {mil.year}
              </div>

              <div className="space-y-1.5">
                <h4 className="text-base font-bold text-gray-900 group-hover:text-[#0A3D91] transition-colors">{mil.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed max-w-xl">{mil.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Manufacturing capacity */}
      <section className="bg-slate-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <span className="block text-4xl font-extrabold text-[#42A5F5]">38+ Years</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Of Trusted Experience</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-extrabold text-[#FF7A00]">1</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">State-of-the-Art Factory</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-extrabold text-white">100%</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Lead-Free Decorative Paints</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-extrabold text-[#42A5F5]">ISO</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Certified QC Laboratories</span>
          </div>
        </div>
      </section>

    </div>
  );
}
