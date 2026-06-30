/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Award, Eye, Compass, Heart, Settings, Factory, ShieldCheck, Microscope, ArrowRight, History } from 'lucide-react';

export default function AboutView() {
  const milestones = [
    { year: '1988', title: 'Sika Paint Industries Established', desc: 'Inauguration of our first premium decorative paint factory in Pakistan under Sika Paint Industries (Pvt.) Ltd., introducing advanced paint chemistry to the local market.' },
    { year: '1998', title: 'Sparco Brand Launch', desc: 'Introduced the Sparco Paints premium brand, focusing on high-definition interior luxury emulsions and heavy-duty protective polymer finishes.' },
    { year: '2008', title: 'Automation Milestone', desc: 'Constructed our major automated plant on 28-Km Main Ferozepur Road, Lahore, integrating state-of-the-art computerized batch processing.' },
    { year: '2016', title: 'Eco-Friendly Zero-VOC Launch', desc: 'Became pioneers in the region by engineering fully eco-friendly, zero-VOC, lead-free architectural coating formulas for interior health safety.' },
    { year: '2026', title: 'Advanced Elastomeric Nanotech', desc: 'Launched specialized solar-reflective AquaShield Hydro-Stop membranes (SRI > 105) and self-cleaning exterior facade systems.' },
  ];

  const coreValues = [
    { icon: <ShieldCheck className="w-5 h-5 text-[#0A3D91]" />, title: 'Absolute Integrity', desc: 'We deliver exactly what we promise, providing guaranteed technical specifications and rigorous long-term performance warranties.' },
    { icon: <Microscope className="w-5 h-5 text-[#FF7A00]" />, title: 'Continuous Innovation', desc: 'Our chemistry team dedicates 8% of annual revenue directly into sustainable material R&D, seeking bio-based raw resins.' },
    { icon: <Factory className="w-5 h-5 text-[#42A5F5]" />, title: 'Ecological Responsibility', desc: 'Our plants prioritize closed-loop water treatment systems and offset carbon emissions, keeping nature safe.' },
  ];

  return (
    <div className="space-y-20 pb-20">
      
      {/* Hero Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/50 to-[#0A3D91]/30 z-0" />
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#42A5F5]">Sparco Corporate Profile</span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">Our Journey of Innovation</h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
            Discover the legacy of premium chemical craftsmanship, engineering-first coatings, and the leadership team driving sustainability forward.
          </p>
        </div>
      </section>

      {/* Overview & Messages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-[#0A3D91] text-xs font-bold uppercase tracking-widest block">
              Message from Executive leadership
            </span>
            <blockquote className="border-l-4 border-[#FF7A00] pl-6 py-2">
              <p className="text-lg italic font-medium text-gray-900 leading-relaxed">
                "We do not merely sell paint; we engineer highly resilient, breathable shields that protect our global communities, family homes, and critical national infrastructure. Tomorrow demands sustainable chemistry, and Sparco is delivering it today."
              </p>
              <cite className="block text-sm font-bold text-[#0A3D91] mt-3 not-italic">
                — Board of Directors, Sika Paint Industries (Pvt.) Ltd.
              </cite>
            </blockquote>

            <p className="text-gray-650 text-sm leading-relaxed">
              At Sparco Paints, we combine premium chemical science with clean architectural trends. From our certified zero-VOC interior emulsions to our rugged, heavy-duty epoxy coatings that withstand massive manufacturing forklift stresses, we provide materials that architects trust.
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=700&q=80" 
              alt="Chemical engineering lab" 
              className="w-full h-80 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-[#FF7A00] font-bold">R&amp;D Excellence</span>
                <span className="block text-xs font-extrabold text-slate-900">Lahore Central Chemistry &amp; QC Lab</span>
              </div>
              <span className="text-[10px] bg-[#0A3D91] text-white px-2.5 py-1 rounded-md font-bold">ISO 9001</span>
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
            <h3 className="text-xl font-bold text-gray-900">Our Shared Vision</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To be the global authority in high-performance polymer coatings, setting the absolute gold standard for structural longevity, indoor safety, and non-hazardous ecological formulations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-150 shadow-sm space-y-4">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-[#FF7A00]">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Our Global Mission</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To coat the world with durable, beautiful barrier technologies. We optimize energy budgets through solar reflectivity, enhance public wellness with antibacterial shields, and satisfy trade partners with reliable logistics.
            </p>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <span className="text-[#0A3D91] text-xs font-bold uppercase tracking-widest block">Principles We Stand By</span>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">The Sparco Pillars of Trust</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coreValues.map((val, idx) => (
            <div key={idx} className="bg-white border border-gray-100 p-6 rounded-xl hover:shadow-md transition-shadow">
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
            <span className="text-xs font-bold uppercase tracking-widest block">Milestones Track</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">An Evolution of Color Chemistry</h2>
        </div>

        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-32 space-y-8 max-w-3xl">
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
            <span className="block text-4xl font-extrabold text-[#42A5F5]">45 Million</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Liters Annual Output</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-extrabold text-[#FF7A00]">Plant #12</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Fully Automated Facility</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-extrabold text-white">12+ Years</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Active Lab Formulation Life</span>
          </div>
          <div className="space-y-1">
            <span className="block text-4xl font-extrabold text-[#42A5F5]">Zero</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Industrial Wastewater Runoff</span>
          </div>
        </div>
      </section>

    </div>
  );
}
