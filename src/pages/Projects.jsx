import React from 'react';
import ProjectShowcase from '../components/ProjectShowcase';

export default function Projects() {
  const highlights = [
    {
      title: "Rwanda Standards Board Approved",
      body: "All precast materials, compaction standards, and testing procedures match certified specifications under RSB regulations."
    },
    {
      title: "FIDIC Compliant Operations",
      body: "Our logistics, supply contracts, and installation work align smoothly with international FIDIC construction contracts."
    },
    {
      title: "Nyabugogo Automated Facility",
      body: "Utilizing modern vibration tables, curing bays, and automatic loaders to deliver high-capacity batches under short notices."
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      
      {/* Header Banner */}
      <section className="bg-[#0F1D3A] py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight animate-fade-in">
            Completed Infrastructure Projects
          </h1>
          <p className="text-gray-300 mt-4 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Delivering robust concrete and paving solutions supporting urbanization, residential grids, and industrial complexes in Rwanda.
          </p>
        </div>
      </section>

      {/* Core Project Showcase Component */}
      <ProjectShowcase />

      {/* Standards & Methodologies Section */}
      <section className="bg-white py-20 border-t border-gray-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {highlights.map((h, idx) => (
              <div key={idx} className="p-6 bg-gray-50 border border-gray-150 rounded-sm">
                <div className="w-10 h-10 bg-[#AA8B49]/10 text-[#AA8B49] rounded-sm flex items-center justify-center font-bold mb-4">
                  ✓
                </div>
                <h3 className="text-lg font-bold text-[#0F1D3A] mb-2">{h.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{h.body}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Corporate Partner Logos / Agencies list */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#AA8B49] text-xs font-bold uppercase tracking-widest">Our Partners</span>
          <h2 className="text-xl font-bold text-[#0F1D3A] mt-2 mb-8">
            Contracted by Leading Developers and Agencies
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-10 opacity-60">
            <span className="font-semibold text-gray-400 text-sm md:text-base uppercase tracking-wider font-mono">Rwanda Housing Authority (RHA)</span>
            <span className="font-semibold text-gray-400 text-sm md:text-base uppercase tracking-wider font-mono">Kigali City District Councils</span>
            <span className="font-semibold text-gray-400 text-sm md:text-base uppercase tracking-wider font-mono">Bugesera Economic Zone Dev</span>
            <span className="font-semibold text-gray-400 text-sm md:text-base uppercase tracking-wider font-mono">Private Civil Contractors</span>
          </div>
        </div>
      </section>

    </div>
  );
}
