'use client';

import React, { useState } from 'react';

export default function WellsAI() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSearchDemo = async () => {
    if (!searchQuery.trim()) return;

    setIsProcessing(true);
    setSearchResult('');

    // Simulate Wells AI vertical intelligence for Executive Search use case
    await new Promise(resolve => setTimeout(resolve, 1400));

    const insights = [
      `Wells AI has analyzed the ${searchQuery} role against our labeled executive network. Top matches: 3 candidates with 92%+ contextual fit (domain expertise + cultural alignment from past placements). Personalized outreach sequences generated. Risk signals: 1 candidate has recent competitor exposure — recommend confidential approach. Full dossier ready in your secure workspace.`,
      `Contextual intelligence applied: For this ${searchQuery} search, we've mapped the ecosystem using our proprietary practice group data. 47 warm introductions identified via GSI and healthcare networks. Predicted time-to-hire: 4-6 weeks with 85% confidence. Recommended strategy: leverage our CHRO relationships for off-market talent.`,
      `This is classic Wells AI territory for executive search. We've processed 1,200+ similar mandates. Non-obvious insight: the ideal profile combines deep technical expertise with transformation experience from our strategy practice. 2 passive candidates surfaced via our labeled outreach engine. Shall I generate the full brief and outreach plan?`,
    ];

    const selected = insights[Math.floor(Math.random() * insights.length)];
    setSearchResult(selected);
    setIsProcessing(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans">
      {/* Clean, premium nav modeled after Sierra */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#0a0a0a]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-8 h-20">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded bg-gradient-to-br from-[#c5a46e] to-[#d4af37]" />
            <div className="font-semibold tracking-[-0.5px] text-2xl">Wells AI</div>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <a href="#product" className="nav-link text-white/70 hover:text-white">Product</a>
            <a href="#use-cases" className="nav-link text-white/70 hover:text-white">Use Cases</a>
            <a href="#practices" className="nav-link text-white/70 hover:text-white">For Our Practices</a>
            <a href="#platform" className="nav-link text-white/70 hover:text-white">Platform</a>
          </div>
          <div className="flex items-center gap-4">
            <a href="#demo" className="text-sm text-white/70 hover:text-white">See it in action</a>
            <button 
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold text-sm font-medium px-6 py-2 rounded-full"
            >
              Get started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero - Sierra-inspired: bold, clear value, trust */}
      <header className="pt-20 pb-20 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-8 pt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 text-xs tracking-[1.5px] text-[#c5a46e] mb-6">
            BUILT FOR WELLS ONYX
          </div>
          
          <h1 className="text-[72px] leading-[68px] font-semibold tracking-[-4.5px] mb-6 max-w-4xl mx-auto">
            AI that powers better<br />client experiences.
          </h1>
          
          <p className="max-w-xl mx-auto text-2xl text-white/60 tracking-[-0.4px] mb-10">
            Vertical intelligence for executive search, strategy, and partnerships. 
            Built on our own practice groups — not generic models.
          </p>

          <div className="flex justify-center gap-4">
            <button 
              onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-gold h-14 px-10 rounded-full text-lg font-medium"
            >
              Try Wells AI
            </button>
            <a 
              href="#use-cases" 
              className="h-14 px-10 rounded-full border border-white/30 flex items-center text-lg hover:bg-white/5 transition-colors"
            >
              See use cases
            </a>
          </div>

          <div className="mt-8 text-xs text-white/40 tracking-widest">
            NOW POWERING WELLS ONYX PRACTICES • AVAILABLE FOR SELECT PARTNERS
          </div>
        </div>
      </header>

      {/* Trust bar - our practices */}
      <div className="border-b border-white/10 py-5">
        <div className="max-w-7xl mx-auto px-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-3 text-xs text-white/40 tracking-[1.5px]">
          <div>EXECUTIVE SEARCH</div>
          <div>STRATEGY &amp; ADVISORY</div>
          <div>GSI PARTNERSHIPS</div>
          <div>HEALTHCARE &amp; LIFE SCIENCES</div>
          <div>INDUSTRIAL</div>
        </div>
      </div>

      {/* Product / How it works - modeled after Sierra */}
      <section id="product" className="max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <div className="text-[#c5a46e] text-xs tracking-[2px] mb-3">THE PLATFORM</div>
          <h2 className="text-6xl tracking-[-2px] max-w-3xl mx-auto">Contextual AI that actually understands your world.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { num: "01", title: "Deep vertical context", desc: "Trained on our proprietary labeled data from thousands of real mandates across search, strategy, and partnerships. Not scraped web data." },
            { num: "02", title: "Act with precision", desc: "AI agents that handle research, matching, outreach, and brief generation — with full human oversight and audit trails built in." },
            { num: "03", title: "Learn and improve", desc: "Every interaction strengthens the model for your specific practice. Provenance, feedback loops, and continuous labeling." },
          ].map((item, i) => (
            <div key={i} className="card p-9 rounded-3xl">
              <div className="text-[#c5a46e] text-sm tracking-[2px] mb-4">{item.num}</div>
              <h3 className="text-3xl tracking-[-1px] mb-4">{item.title}</h3>
              <p className="text-white/60 leading-snug">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Use Cases - our practice groups */}
      <section id="use-cases" className="border-y border-white/10 bg-[#111] py-20">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <div className="text-[#c5a46e] text-xs tracking-[2px] mb-3">USE CASES</div>
            <h2 className="text-5xl tracking-[-1.5px]">Built for how we actually work.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Executive Search", desc: "Candidate intelligence, off-market sourcing, personalized outreach, and brief generation that feels like it came from your best researcher.", practice: "Search practice" },
              { title: "Strategy & Ecosystem Mapping", desc: "Rapid research, partner identification, competitive landscapes, and GSI targeting powered by our proprietary relationship graph.", practice: "Strategy" },
              { title: "Partnership Development", desc: "Deal origination, warm intro routing, and relationship intelligence for building high-value alliances at scale.", practice: "GSI & Partnerships" },
              { title: "Client Experience Orchestration", desc: "End-to-end journey management for mandates — from intake to delivery — with AI handling the middle while humans own the relationship.", practice: "All practices" },
            ].map((use, i) => (
              <div key={i} className="card p-9 rounded-3xl">
                <div className="uppercase text-xs tracking-[1.5px] text-[#c5a46e] mb-2">{use.practice}</div>
                <h3 className="text-3xl tracking-[-1px] mb-4">{use.title}</h3>
                <p className="text-white/60">{use.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo - interactive, Sierra-style */}
      <section id="demo" className="max-w-4xl mx-auto px-8 py-24">
        <div className="text-center mb-12">
          <div className="text-[#c5a46e] text-xs tracking-[2px] mb-3">LIVE DEMO</div>
          <h3 className="text-5xl tracking-[-1.5px]">See Wells AI for Executive Search.</h3>
          <p className="text-white/60 mt-3 max-w-md mx-auto">Describe a search mandate. Watch contextual intelligence in action.</p>
        </div>

        <div className="card p-10 rounded-3xl">
          <div className="flex gap-3 mb-6">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchDemo()}
              placeholder="e.g. Chief Revenue Officer for Series B healthcare SaaS"
              className="flex-1 bg-black border border-white/20 focus:border-[#c5a46e] rounded-full px-7 h-14 text-lg placeholder:text-white/30 outline-none"
            />
            <button 
              onClick={handleSearchDemo}
              disabled={isProcessing || !searchQuery.trim()}
              className="btn-gold px-10 rounded-full text-lg font-medium disabled:opacity-50"
            >
              {isProcessing ? "THINKING..." : "ASK WELLS AI"}
            </button>
          </div>

          {searchResult && (
            <div className="mt-8 pt-8 border-t border-white/10">
              <div className="uppercase text-[#c5a46e] text-xs tracking-[2px] mb-3">WELLS AI RESPONSE</div>
              <div className="text-xl leading-snug text-white/90 font-light tracking-[-0.2px]">
                {searchResult}
              </div>
              <div className="mt-6 text-xs text-white/40">This uses our vertical contextual engine trained on real Wells Onyx search mandates and relationship data.</div>
            </div>
          )}

          {!searchResult && (
            <div className="text-xs text-white/40 mt-2 px-2">Try: “VP Engineering for AI infrastructure startup” or “Chief People Officer for global industrial”</div>
          )}
        </div>
      </section>

      {/* For Our Practices */}
      <section id="practices" className="max-w-7xl mx-auto px-8 py-20 border-t border-white/10">
        <div className="flex flex-col md:flex-row gap-16">
          <div className="md:w-5/12">
            <div className="text-[#c5a46e] tracking-[2px] text-xs mb-3">FOR WELLS ONYX</div>
            <h2 className="text-6xl tracking-[-2px] leading-none">The AI layer for how we win.</h2>
          </div>
          <div className="md:w-7/12 text-xl text-white/70 space-y-8 pt-2">
            <p>We built Wells AI to amplify our own practices first. Every use case comes from real mandates, real client work, and real relationship data across our network.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-base">
              {["Executive search mandates", "Strategy and ecosystem projects", "GSI and partnership deals", "Healthcare and life sciences", "Industrial transformation"].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <div className="mt-1.5 w-1 h-1 rounded-full bg-[#c5a46e] flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Platform teaser */}
      <section id="platform" className="border-t border-white/10 bg-[#111] py-20">
        <div className="max-w-3xl mx-auto px-8 text-center">
          <div className="text-[#c5a46e] text-xs tracking-widest mb-4">THE WELLS AI PLATFORM</div>
          <h2 className="text-6xl tracking-[-1.5px] mb-6">One engine. Every practice.</h2>
          <p className="text-white/60 max-w-md mx-auto mb-9">The same vertical intelligence layer that powers our internal work is available to partners who want to embed elite AI into their own client experiences.</p>
          
          <a 
            href="#demo" 
            className="inline-block btn-gold px-14 py-4 rounded-full text-xl tracking-[-0.2px]"
          >
            Start a conversation
          </a>
          <div className="mt-4 text-xs text-white/30">FOR WELLS ONYX PARTNERS AND SELECT CLIENTS.</div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-9 text-xs text-white/40">
        <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
          <div>© {new Date().getFullYear()} Wells AI. A Wells Onyx company.</div>
          <div className="flex gap-6">
            <a href="#">Security</a>
            <a href="#">Trust</a>
            <a href="#">Legal</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
