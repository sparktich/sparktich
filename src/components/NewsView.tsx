/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Newspaper, Calendar, User, ArrowLeft, ChevronRight, Share2, Award, Heart } from 'lucide-react';
import { blogPostsList } from '../data/paintsData';
import { BlogPost } from '../types';

export default function NewsView() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const activePost = blogPostsList.find(p => p.id === selectedPostId) || null;

  if (activePost) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-6 animate-in fade-in duration-200">
        
        {/* Back Button */}
        <button 
          onClick={() => setSelectedPostId(null)}
          className="inline-flex items-center space-x-2 text-xs font-bold text-[#0A3D91] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to News Directory</span>
        </button>

        {/* Article Banner */}
        <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-gray-100 shadow-md">
          <img 
            src={activePost.imageUrl} 
            alt={activePost.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8">
            <span className="text-[#FF7A00] text-xs font-bold uppercase tracking-widest bg-[#FF7A00]/10 border border-[#FF7A00]/25 px-2.5 py-1 rounded-md inline-block w-max mb-3">
              {activePost.category}
            </span>
            <h1 className="text-xl sm:text-3xl font-black text-white tracking-tight leading-tight">
              {activePost.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-350 mt-3 border-t border-white/10 pt-3">
              <span className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{activePost.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5" />
                <span>By {activePost.author}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Body Text */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-150 shadow-sm space-y-6 text-slate-700 leading-relaxed text-sm">
          <p className="font-semibold text-slate-900 text-base leading-relaxed">
            {activePost.summary}
          </p>
          <div className="h-px bg-gray-100" />
          <p className="whitespace-pre-wrap">{activePost.content}</p>
          
          <div className="pt-6 border-t border-gray-50 flex justify-between items-center text-xs text-slate-400">
            <span>Author Signature: <strong>{activePost.author}</strong>, Sparktich Technical Relations</span>
            <div className="relative">
              {copied && (
                <span className="absolute -top-8 right-0 bg-slate-900 text-white text-[10px] py-1 px-2.5 rounded-md animate-in fade-in slide-in-from-bottom-2 duration-200">
                  Link Copied!
                </span>
              )}
              <button 
                onClick={() => {
                  try {
                    navigator.clipboard.writeText(window.location.href);
                  } catch (e) {
                    // Fallback
                  }
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="flex items-center space-x-1.5 text-[#0A3D91] hover:underline font-bold cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Article</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-16 animate-in fade-in duration-200">
      
      {/* Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[#0A3D91] text-xs font-extrabold uppercase tracking-widest bg-blue-50 border border-blue-100 px-3.5 py-1.5 rounded-full inline-flex items-center space-x-1">
          <Newspaper className="w-3.5 h-3.5 text-[#FF7A00]" />
          <span>Press &amp; Publications</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          News, CSR Initiatives &amp; Product Launches
        </h1>
        <p className="text-slate-655 text-sm leading-relaxed">
          Stay appraised of our polymer research milestones, community school repaintings, ecological reports, and technical guides.
        </p>
      </section>

      {/* Main Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {blogPostsList.map((post) => (
          <div 
            key={post.id}
            onClick={() => setSelectedPostId(post.id)}
            className="bg-white border border-gray-150 hover:border-blue-150 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col cursor-pointer group"
          >
            <div className="relative h-48 bg-gray-100 overflow-hidden">
              <img 
                src={post.imageUrl} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                {post.category}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center space-x-1 text-[10px] text-slate-400 font-bold mb-1">
                  <Calendar className="w-3 h-3" />
                  <span>{post.date}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm sm:text-base group-hover:text-[#0A3D91] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-xs mt-2 line-clamp-2 leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="border-t border-gray-50 pt-3 flex justify-between items-center text-xs font-bold text-[#0A3D91]">
                <span>By {post.author.split(',')[0]}</span>
                <div className="flex items-center space-x-0.5">
                  <span>Read Article</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
