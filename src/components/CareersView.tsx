/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Briefcase, MapPin, Calendar, CheckCircle2, User, Mail, Sparkles, Send, FileText } from 'lucide-react';
import { jobOpeningsList } from '../data/paintsData';
import { JobOpening } from '../types';

export default function CareersView() {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  
  // Application Form State
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantSummary, setApplicantSummary] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail || !selectedJob) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: applicantName,
          email: applicantEmail,
          jobId: selectedJob.id,
          jobTitle: selectedJob.title,
          summary: applicantSummary,
          resumeName: 'Resume_2026.pdf'
        })
      });
      const data = await response.json();
      if (data && data.success) {
        setApplicationId(data.applicationId);
        // Clear inputs
        setApplicantName('');
        setApplicantEmail('');
        setApplicantSummary('');
      }
    } catch (err) {
      console.error('Careers Submission Error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const perks = [
    { title: 'Global Medical Care', desc: 'Comprehensive health, vision, and dental plans covering you and your primary dependants fully.' },
    { title: 'Lab Innovation Grants', desc: 'Our polymer chemists and IT engineers get dedicated weekly research credits to prototype eco-centric concepts.' },
    { title: 'Remote-First Flexibility', desc: 'Hybrid and remote options with full home office setup allowances for corporate, sales, and IT divisions.' },
    { title: 'Retirement Matched 401k', desc: 'Secure your long term financial goals with Sparktich match contributions up to 6% of your base wage.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16 animate-in fade-in duration-200">
      
      {/* Page Header */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden text-center max-w-5xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 to-[#0A3D91]/25 pointer-events-none" />
        <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#42A5F5]">Join the Sparktich Family</span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-none">
            Coloring Tomorrow with Your Career
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Specify your next professional leap. From advanced chemical formulation research to global ERP distribution logistics, explore open roles and submit your CV.
          </p>
        </div>
      </section>

      {/* Benefits grid */}
      <section className="space-y-6">
        <div className="text-center space-y-1 max-w-xl mx-auto">
          <span className="text-xs font-bold text-[#0A3D91] uppercase tracking-widest block">Employee Wellness Matrix</span>
          <h3 className="text-xl font-black text-slate-900 tracking-tight">The Perks of Working at Sparktich</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {perks.map((p, i) => (
            <div key={i} className="bg-white border border-gray-150 p-5 rounded-xl hover:shadow-md transition-shadow">
              <h4 className="text-sm font-bold text-[#0A3D91] mb-1.5">{p.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JOBS BOARD SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Open Roles list (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <span className="block text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
            Available Roles ({jobOpeningsList.length})
          </span>
          {jobOpeningsList.map((job) => (
            <div 
              key={job.id}
              onClick={() => {
                setSelectedJob(job);
                setApplicationId(null);
              }}
              className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-2.5 ${
                selectedJob?.id === job.id
                  ? 'border-[#0A3D91] bg-[#0A3D91]/5'
                  : 'bg-white border-gray-150 hover:bg-slate-50'
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <h4 className="font-bold text-slate-900 text-sm group-hover:text-[#0A3D91]">{job.title}</h4>
                <span className="text-[9px] bg-blue-100 text-[#0A3D91] font-bold px-2 py-0.5 rounded-md uppercase shrink-0">
                  {job.category}
                </span>
              </div>
              <div className="flex items-center space-x-3 text-xs text-slate-400">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{job.location}</span>
                </span>
                <span>•</span>
                <span>{job.type}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Job application form (7 cols) */}
        <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-gray-150 shadow-sm min-h-[450px]">
          {selectedJob ? (
            <div className="space-y-6 animate-in slide-in-from-right-4 duration-200">
              
              {/* Job Specification Summary */}
              <div>
                <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block">
                  Role Specifications
                </span>
                <h3 className="text-xl font-black text-slate-900 mt-1">{selectedJob.title}</h3>
                <span className="text-xs text-slate-400 mt-0.5 block">{selectedJob.location} • {selectedJob.type}</span>
                <p className="text-slate-600 text-xs leading-relaxed mt-3">{selectedJob.description}</p>
              </div>

              {/* Requirements */}
              <div className="space-y-2">
                <h4 className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Candidate Prerequisites</h4>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {selectedJob.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <span className="text-green-600 font-bold shrink-0">✓</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recruitment application form */}
              <div className="border-t border-gray-100 pt-6 space-y-4">
                <h4 className="text-xs font-extrabold uppercase text-slate-900 tracking-wider flex items-center space-x-1.5">
                  <FileText className="w-4 h-4 text-[#0A3D91]" />
                  <span>Submit Secure Application</span>
                </h4>

                {applicationId ? (
                  <div className="bg-green-50 border border-green-150 text-green-800 p-5 rounded-2xl space-y-3">
                    <div className="flex items-center space-x-2 text-green-700 font-bold">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Application Successfully Logged!</span>
                    </div>
                    <p className="text-xs leading-relaxed">
                      Dear <strong>{applicantName || 'Applicant'}</strong>, your file for <strong>{selectedJob.title}</strong> has been logged inside our HR portal. 
                    </p>
                    <div className="bg-white px-3 py-2 rounded-xl text-xs font-bold text-slate-700 border border-green-200 inline-block">
                      Recruitment Case ID: {applicationId}
                    </div>
                    <p className="text-[10px] text-slate-400">
                      Our corporate human resources board reviews files hourly. Expect an assessment email in under 2 working days.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleApplySubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={applicantName}
                          onChange={(e) => setApplicantName(e.target.value)}
                          placeholder="e.g. John Doe"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/15"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                          Work Email
                        </label>
                        <input
                          type="email"
                          required
                          value={applicantEmail}
                          onChange={(e) => setApplicantEmail(e.target.value)}
                          placeholder="johndoe@gmail.com"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A3D91]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">
                        Brief Cover Statement (optional)
                      </label>
                      <textarea
                        value={applicantSummary}
                        onChange={(e) => setApplicantSummary(e.target.value)}
                        placeholder="Detail paint sector credentials or IT experience..."
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:bg-white focus:outline-none min-h-[70px]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#0A3D91] hover:bg-[#0A3D91]/95 text-white font-bold py-2.5 px-5 rounded-xl text-xs uppercase tracking-wider flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{isSubmitting ? 'Sending file...' : 'Submit Credentials'}</span>
                    </button>
                  </form>
                )}
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-16 text-slate-400">
              <Briefcase className="w-12 h-12 stroke-[1.2] text-slate-300" />
              <h4 className="text-slate-700 font-bold text-sm">No Role Selected</h4>
              <p className="text-xs max-w-xs leading-normal">
                Select one of our open IT, R&amp;D or Sales positions from the left sidebar to view salary targets, prerequisites, and file an online application.
              </p>
            </div>
          )}
        </div>

      </section>

    </div>
  );
}
